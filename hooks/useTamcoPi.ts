import { useEffect, useState } from "react";
import {
  INITIAL_ORDERS,
  TRACKING_STAGES,
  type OrderTrackingItem,
} from "../app/tamcoData";

interface PiSdk {
  init(options: { version: string; sandbox: boolean }): void;
  authenticate(
    scopes: string[],
    onIncompletePaymentFound: (payment: IncompletePayment) => void | Promise<void>
  ): Promise<unknown>;
  createPayment(
    payment: { amount: number; memo: string; metadata: Record<string, unknown> },
    callbacks: {
      onReadyForServerApproval: (paymentId: string) => void | Promise<void>;
      onReadyForServerCompletion: (
        paymentId: string,
        txid: string
      ) => void | Promise<void>;
      onCancel: (paymentId?: string) => void;
      onError: (error: Error, payment?: unknown) => void;
    }
  ): Promise<unknown> | void;
}

interface IncompletePayment {
  identifier?: string;
  transaction?: { txid?: string };
}

export interface PiPaymentResult {
  ok: boolean;
  reason?: "NOT_PI_BROWSER" | "AUTH_FAILED" | "CANCELLED" | "ERROR";
}

function getPiSdk(): PiSdk | null {
  if (typeof window === "undefined") return null;

const sdk = (window as unknown as Window & { Pi?: PiSdk }).Pi;
  return sdk && typeof sdk.authenticate === "function" &&
    typeof sdk.createPayment === "function"
    ? sdk
    : null;
}

async function getResponseError(response: Response): Promise<string> {
  const body = await response.text().catch(() => "");
  if (!body) return `Server returned HTTP ${response.status}.`;

  try {
    const parsed: unknown = JSON.parse(body);
    if (typeof parsed === "object" && parsed !== null) {
      const record = parsed as Record<string, unknown>;
      if (typeof record.error === "string") return record.error;
      if (typeof record.message === "string") return record.message;
    }
  } catch {
    // The response body is plain text.
  }

  return body;
}

export function useTamcoPi() {
  const [orders, setOrders] = useState<OrderTrackingItem[]>(INITIAL_ORDERS);
  const [isPro, setIsPro] = useState(false);
  const [piStatus, setPiStatus] = useState("");

  useEffect(() => {
    try {
      if (window.localStorage.getItem("tamco_pro") === "true") {
        setIsPro(true);
      }

      const savedOrders = window.localStorage.getItem("tamco_orders");
      if (savedOrders) {
        const parsed: unknown = JSON.parse(savedOrders);
        if (Array.isArray(parsed)) {
          setOrders(parsed as OrderTrackingItem[]);
        }
      }
    } catch {
      // Ignore unavailable or malformed browser storage.
    }
  }, []);

  const addNewOrder = (title: string, prefix = "ORD"): void => {
    const id = `${prefix}-${Date.now().toString().slice(-8)}`;
    const newOrder: OrderTrackingItem = {
      id,
      title,
      woodType: "",
      dimensions: "",
      finishing: "",
      paymentPlan: "",
      currentStage: 0,
      trackingNumber: id,
    };

    setOrders((previous) => {
      const updated = [newOrder, ...previous];
      try {
        window.localStorage.setItem("tamco_orders", JSON.stringify(updated));
      } catch {
        // The current session still has the order if storage is unavailable.
      }
      return updated;
    });
  };

  const executePiPayment = async (
    amount: number,
    memo: string,
    metadata: Record<string, unknown>,
    onSuccess: () => void
  ): Promise<PiPaymentResult> => {
    if (!Number.isFinite(amount) || amount <= 0) {
      setPiStatus("Payment amount must be greater than zero.");
      return { ok: false, reason: "ERROR" };
    }

    const piClient = getPiSdk();
    if (!piClient) {
      setPiStatus("Open this app in Pi Browser to make a Pi payment.");
      return { ok: false, reason: "NOT_PI_BROWSER" };
    }

    setPiStatus("Connecting to Pi Wallet…");

    try {
      // Production payments must not use the Pi SDK sandbox.
      piClient.init({ version: "2.0", sandbox: false });

      await piClient.authenticate(["payments"], (incompletePayment) => {
        // Do not automatically complete an old payment without verifying that
        // it belongs to a known, pending server-side order.
        if (incompletePayment.identifier) {
          setPiStatus(
            "An incomplete Pi payment was found. Contact support before starting another payment."
          );
        }
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Pi authentication failed.";
      setPiStatus(`Pi authentication failed: ${message}`);
      return { ok: false, reason: "AUTH_FAILED" };
    }

    return new Promise<PiPaymentResult>((resolve) => {
      let settled = false;

      const finish = (result: PiPaymentResult): void => {
        if (settled) return;
        settled = true;
        resolve(result);
      };

      try {
        const paymentPromise = piClient.createPayment(
          { amount, memo, metadata },
          {
            onReadyForServerApproval: async (paymentId) => {
              setPiStatus("Verifying and approving the payment on the server…");

              try {
                const response = await fetch("/api/pi/approve", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ paymentId }),
                });

                if (!response.ok) {
                  const error = await getResponseError(response);
                  setPiStatus(`Payment approval failed: ${error}`);
                  finish({ ok: false, reason: "ERROR" });
                  throw new Error(error);
                }
              } catch (error: unknown) {
                if (!settled) {
                  const message =
                    error instanceof Error
                      ? error.message
                      : "Could not reach the payment server.";
                  setPiStatus(`Payment approval failed: ${message}`);
                  finish({ ok: false, reason: "ERROR" });
                }
                throw error;
              }
            },

            onReadyForServerCompletion: async (paymentId, txid) => {
              setPiStatus("Confirming the payment with Pi Network…");

              try {
                const response = await fetch("/api/pi/complete", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ paymentId, txid }),
                });

                if (!response.ok) {
                  const error = await getResponseError(response);
                  setPiStatus(`Payment confirmation failed: ${error}`);
                  finish({ ok: false, reason: "ERROR" });
                  return;
                }

                // Only a successful server response may trigger application
                // success handling, such as creating an order or contract.
                try {
                  onSuccess();
                } catch {
                  setPiStatus(
                    "Pi confirmed the payment, but the local order update failed. Contact support with your payment details."
                  );
                  finish({ ok: true });
                  return;
                }

                setPiStatus("Payment confirmed by Pi Network.");
                finish({ ok: true });
              } catch (error: unknown) {
                const message =
                  error instanceof Error
                    ? error.message
                    : "Could not reach the payment server.";
                setPiStatus(`Payment confirmation failed: ${message}`);
                finish({ ok: false, reason: "ERROR" });
              }
            },

            onCancel: () => {
              setPiStatus("Payment cancelled. No order was created.");
              finish({ ok: false, reason: "CANCELLED" });
            },

            onError: (error) => {
              const message =
                error instanceof Error ? error.message : "Unknown Pi SDK error.";
              setPiStatus(`Pi payment failed: ${message}. No order was created.`);
              finish({ ok: false, reason: "ERROR" });
            },
          }
        );

        if (paymentPromise && typeof paymentPromise.then === "function") {
          void paymentPromise.catch((error: unknown) => {
            const message =
              error instanceof Error ? error.message : "Unknown Pi SDK error.";
            setPiStatus(`Pi payment failed: ${message}. No order was created.`);
            finish({ ok: false, reason: "ERROR" });
          });
        }
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Could not start Pi payment.";
        setPiStatus(`Pi payment failed: ${message}. No order was created.`);
        finish({ ok: false, reason: "ERROR" });
      }
    });
  };

  const activatePro = (): void => {
    setIsPro(true);
    try {
      window.localStorage.setItem("tamco_pro", "true");
    } catch {
      // Pro status remains active for this session.
    }
  };

  return {
    orders,
    isPro,
    piStatus,
    addNewOrder,
    executePiPayment,
    activatePro,
  };
}