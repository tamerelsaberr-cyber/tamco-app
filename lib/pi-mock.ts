export interface PiPaymentData {
  amount: number;
  memo: string;
  metadata?: Record<string, any>;
}

export interface PiPaymentCallbacks {
  onReadyForServerApproval: (paymentId: string) => void | Promise<void>;
  onReadyForServerCompletion: (paymentId: string, txid: string) => void | Promise<void>;
  onCancel?: (paymentId: string) => void;
  onError?: (error: Error, payment?: any) => void;
}

export function getPiClient() {
  if (typeof window !== "undefined" && (window as any).Pi) {
    return (window as any).Pi;
  }

  return {
    init: () => {},
    authenticate: async (_scopes: string[], _onIncomplete?: (p: any) => void) => {
      return {
        accessToken: "mock_access_token_tamco",
        user: { uid: "tamco_local_tester", username: "TamcoAdmin" },
      };
    },
    createPayment: async (data: PiPaymentData, callbacks: PiPaymentCallbacks) => {
      const mockPaymentId = `MOCK-PAY-${Date.now().toString().slice(-6)}`;
      const mockTxid = `0xMOCKTX${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

      const confirmed =
        typeof window !== "undefined"
          ? window.confirm(
              `[Pi Local Simulator]\nAmount: ${data.amount} Pi\nMemo: ${data.memo}\n\nApprove simulated transaction?`
            )
          : true;

      if (!confirmed) {
        callbacks.onCancel?.(mockPaymentId);
        return;
      }

      await callbacks.onReadyForServerApproval(mockPaymentId);
      setTimeout(async () => {
        await callbacks.onReadyForServerCompletion(mockPaymentId, mockTxid);
      }, 500);
    },
  };
}
