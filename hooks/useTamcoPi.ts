import { useState, useEffect } from "react";
import { OrderTrackingItem, TRACKING_STAGES, INITIAL_ORDERS } from "../app/tamcoData";
import { getPiClient } from "../lib/pi-mock";

export function useTamcoPi() {
  const [orders, setOrders] = useState<OrderTrackingItem[]>(INITIAL_ORDERS);
  const [isPro, setIsPro] = useState<boolean>(false);
  const [piStatus, setPiStatus] = useState<string>("");

  useEffect(() => {
    if (localStorage.getItem("tamco_pro") === "true") {
      setIsPro(true);
    }
    const savedOrders = localStorage.getItem("tamco_orders");
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch {}
    }
  }, []);

  const addNewOrder = (productName: string, prefix = "ORD") => {
    const newOrder: any = {
      id: `${prefix}-${Date.now().toString().slice(-4)}`,
      productName,
      stageIndex: 0,
      status: TRACKING_STAGES.at ? TRACKING_STAGES.at(0) : "Design Review",
      updatedAt: new Date().toISOString().split("T").at(0),
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("tamco_orders", JSON.stringify(updatedOrders));
  };

  const executePiPayment = async (
    amount: number,
    memo: string,
    metadata: Record<string, any>,
    onSuccess: () => void
  ) => {
    const piClient = getPiClient();
    try {
      piClient.init({ version: "2.0", sandbox: true });
      setPiStatus("Connecting to Pi Wallet...");

      await piClient.authenticate(["payments"], async (incompletePayment: any) => {
        await fetch("/api/pi/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentId: incompletePayment.identifier,
            txid: incompletePayment.transaction?.txid || "",
          }),
        });
      });

      piClient.createPayment(
        { amount, memo, metadata },
        {
          onReadyForServerApproval: async (paymentId: string) => {
            setPiStatus("Approving transaction...");
            await fetch("/api/pi/approve", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId }),
            });
          },
          onReadyForServerCompletion: async (paymentId: string, txid: string) => {
            setPiStatus("Completing transaction...");
            await fetch("/api/pi/complete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId, txid }),
            });
            setPiStatus("Transaction completed successfully!");
            onSuccess();
          },
          onCancel: () => setPiStatus("Transaction cancelled."),
          onError: (error: Error) => setPiStatus(`Transaction error: ${error.message}`),
        }
      );
    } catch (err: any) {
      setPiStatus(`Authentication error: ${err?.message || "Unknown error"}`);
    }
  };

  const activatePro = () => {
    setIsPro(true);
    localStorage.setItem("tamco_pro", "true");
  };

  return { orders, isPro, piStatus, addNewOrder, executePiPayment, activatePro };
}