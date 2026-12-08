"use client";

import { Banknote, Coins } from "lucide-react";

interface AdBookingPaymentProps {
  plan: "standard" | "vip";
  onPlanChange: (p: "standard" | "vip") => void;
  paymentMethod: "pi" | "cash";
  onPaymentMethodChange: (m: "pi" | "cash") => void;
  cashSubMethod: string;
  onCashSubMethodChange: (v: string) => void;
  receiptRef: string;
  onReceiptRefChange: (v: string) => void;
}

export function AdBookingPayment({
  plan,
  onPlanChange,
  paymentMethod,
  onPaymentMethodChange,
  cashSubMethod,
  onCashSubMethodChange,
  receiptRef,
  onReceiptRefChange,
}: AdBookingPaymentProps) {
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onPlanChange("standard")}
          className={`p-2 rounded-xl border text-center transition ${
            plan === "standard"
              ? "bg-amber-50 border-[#C88A4B] text-[#3D2414]"
              : "bg-[#FAF7F4] border-[#E6DCD3] text-[#6B5344]"
          }`}
        >
          <div className="text-xs font-bold">لوحة قياسية</div>
          <div className="text-[11px] font-extrabold text-[#05C3A2] mt-0.5">
            {paymentMethod === "pi" ? "0.001 Pi" : "200 ج.م"}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onPlanChange("vip")}
          className={`p-2 rounded-xl border text-center transition ${
            plan === "vip"
              ? "bg-amber-50 border-[#C88A4B] text-[#3D2414]"
              : "bg-[#FAF7F4] border-[#E6DCD3] text-[#6B5344]"
          }`}
        >
          <div className="text-xs font-bold">لوحة مثبتة VIP</div>
          <div className="text-[11px] font-extrabold text-[#05C3A2] mt-0.5">
            {paymentMethod === "pi" ? "0.003 Pi" : "500 ج.م"}
          </div>
        </button>
      </div>

      <div className="border-t border-[#E6DCD3] pt-2.5">
        <label className="block text-[11px] font-bold text-[#3D2414] mb-1.5">
          اختر وسيلة الدفع:
        </label>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button
            type="button"
            onClick={() => onPaymentMethodChange("pi")}
            className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              paymentMethod === "pi"
                ? "bg-[#3D2414] text-white border-[#3D2414]"
                : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <Coins className="w-3.5 h-3.5 text-[#C88A4B]" />
            <span>عملة Pi الرقمية</span>
          </button>

          <button
            type="button"
            onClick={() => onPaymentMethodChange("cash")}
            className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              paymentMethod === "cash"
                ? "bg-[#05C3A2] text-white border-[#05C3A2]"
                : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>عملة ورقية / كاش</span>
          </button>
        </div>

        {paymentMethod === "cash" && (
          <div className="space-y-2 bg-[#FAF7F4] p-2.5 rounded-xl border border-[#E6DCD3]">
            <select
              value={cashSubMethod}
              onChange={(e) => onCashSubMethodChange(e.target.value)}
              className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
            >
              <option value="انستاباي / تحويل بنكي">انستاباي (InstaPay) / تحويل بنكي</option>
              <option value="فودافون كاش / محافظ إلكترونية">فودافون كاش / محفظة إلكترونية</option>
              <option value="دفع نقدي بمقر الشركة في دمياط">دفع نقدي (كاش) بمقر تامكو - دمياط</option>
            </select>

            <input
              type="text"
              placeholder="رقم هاتفك أو رقم مرجع التحويل للتأكيد"
              value={receiptRef}
              onChange={(e) => onReceiptRefChange(e.target.value)}
              className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
            />
          </div>
        )}
      </div>
    </>
  );
}
