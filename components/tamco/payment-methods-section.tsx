"use client";

import { useState } from "react";

interface PaymentMethodsProps {
  amount?: number;
  memo?: string;
  metadata?: Record<string, any>;
  onPaymentSuccess?: (txid: string) => void;
}

export function PaymentMethodsSection({
  amount = 5,
  memo = "Tamco Smart Contract Payment",
  metadata = {},
  onPaymentSuccess,
}: PaymentMethodsProps) {
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePiPayment = async () => {
    setLoading(true);
    setStatusMsg("Connecting to Pi Wallet...");

    try {
      const piSDK = (window as any).Pi;
      if (!piSDK) {
        setStatusMsg("Please open this app inside Pi Browser.");
        setLoading(false);
        return;
      }

      piSDK.init({ version: "2.0", sandbox: true });

      await piSDK.authenticate(["username", "payments"], async (incomplete: any) => {
        if (incomplete?.identifier) {
          await fetch("/api/pi/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              paymentId: incomplete.identifier,
              txid: incomplete.transaction?.txid || "",
            }),
          });
        }
      });

      piSDK.createPayment(
        { amount, memo, metadata },
        {
          onReadyForServerApproval: async (paymentId: string) => {
            setStatusMsg("Approving transaction...");
            await fetch("/api/pi/approve", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId }),
            });
          },
          onReadyForServerCompletion: async (paymentId: string, txid: string) => {
            await fetch("/api/pi/complete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId, txid }),
            });
            setLoading(false);
            setStatusMsg("Payment verified on Pi Blockchain!");
            if (onPaymentSuccess) onPaymentSuccess(txid);
          },
          onCancel: () => {
            setLoading(false);
            setStatusMsg("Payment cancelled.");
          },
          onError: (err: any) => {
            setLoading(false);
            setStatusMsg("Payment error: " + (err?.message || "Failed"));
          },
        }
      );
    } catch (err: any) {
      setLoading(false);
      setStatusMsg("Connection failed: " + (err?.message || "Check permissions"));
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={loading}
        onClick={handlePiPayment}
        className="w-full py-3.5 px-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-sm hover:opacity-90 disabled:opacity-50 transition"
      >
        {loading ? "Processing Pi Payment..." : `Pay ${amount} Pi & Confirm Contract`}
      </button>
      {statusMsg && (
        <p className="text-xs text-center text-muted-foreground">{statusMsg}</p>
      )}
    </div>
  );
}

export default PaymentMethodsSection;
