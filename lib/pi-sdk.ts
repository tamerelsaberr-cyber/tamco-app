"use client";

export interface PiPaymentData {
  amount: number;
  memo: string;
  metadata: Record<string, any>;
}

/**
 * فحص آمن لوجود متصفح Pi Browser دون إظهار أخطاء في المتصفح العادي
 */
export function isPiBrowser(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean((window as any).Pi);
}

/**
 * تهيئة Pi SDK بأمان (مضبوط حالياً على Testnet / Sandbox للاختبار)
 */
export function initPiSdk(sandbox = true): boolean {
  if (!isPiBrowser()) return false;
  try {
    (window as any).Pi.init({ version: "2.0", sandbox });
    return true;
  } catch {
    return false;
  }
}

/**
 * تنفيذ عملية دفع موثقة عبر السيرفر وفق معايير Pi Network
 */
export async function createSafePiPayment(
  paymentData: PiPaymentData,
  onStatus?: (msg: string) => void
) {
  if (!isPiBrowser()) {
    onStatus?.("لإتمام الدفع بعملة Pi، يرجى فتح تطبيق تامكو داخل متصفح Pi Browser.");
    return { ok: false, reason: "NOT_PI_BROWSER" };
  }

  const Pi = (window as any).Pi;

  try {
    onStatus?.("جاري التحقق من محفظة Pi...");
    await Pi.authenticate(["payments"], async (incompletePayment: any) => {
      await fetch("/api/payments/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId: incompletePayment.identifier }),
      }).catch(() => {});
    });

    return await new Promise((resolve) => {
      Pi.createPayment(
        {
          amount: paymentData.amount,
          memo: paymentData.memo,
          metadata: paymentData.metadata,
        },
        {
          onReadyForServerApproval: async (paymentId: string) => {
            onStatus?.("جاري اعتماد العملية على خادم تامكو...");
            await fetch("/api/payments/approve", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId }),
            }).catch(() => {});
          },
          onReadyForServerCompletion: async (paymentId: string, txid: string) => {
            onStatus?.("تم توثيق المعاملة بنجاح على شبكة Pi ✓");
            await fetch("/api/payments/complete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId, txid }),
            }).catch(() => {});
            resolve({ ok: true, paymentId, txid });
          },
          onCancel: () => {
            onStatus?.("تم إلغاء عملية الدفع.");
            resolve({ ok: false, reason: "CANCELLED" });
          },
          onError: () => {
            onStatus?.("حدث خطأ أثناء الاتصال بشبكة Pi، حاول مرة أخرى.");
            resolve({ ok: false, reason: "ERROR" });
          },
        }
      );
    });
  } catch {
    onStatus?.("تعذر بدء جلسة الدفع عبر Pi Browser.");
    return { ok: false, reason: "AUTH_FAILED" };
  }
}
