"use client";

import { useState } from "react";
import { Trash2, Plus, Minus, ShoppingBag, Coins, Banknote, ShieldCheck, ArrowRight } from "lucide-react";
import { createSafePiPayment, isPiBrowser } from "../../lib/pi-sdk";

export interface CartItem {
  id: string | number;
  name: string;
  pricePer: number;
  priceUsd?: number;
  quantity: number;
  image?: string;
  wood?: string;
}

interface CartViewProps {
  items: CartItem[];
  onUpdateQty: (id: string | number, delta: number) => void;
  onRemove: (id: string | number) => void;
  onClear?: () => void;
  onBackToShop?: () => void;
}

export function CartView({ items, onUpdateQty, onRemove, onClear, onBackToShop }: CartViewProps) {
  const [payMethod, setPayMethod] = useState<"pi" | "cash">("pi");
  const [cashProvider, setCashProvider] = useState("انستاباي (InstaPay) / تحويل بنكي محلي");
  const [paymentPlan, setPaymentPlan] = useState<"split" | "full">("split");
  const [city, setCity] = useState("دمياط / القاهرة");
  const [clientPhone, setClientPhone] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const totalPrice = items.reduce((sum, item) => sum + item.pricePer * item.quantity, 0);
  const dueNowPi = paymentPlan === "split" ? Number((totalPrice * 0.5).toFixed(4)) : Number(totalPrice.toFixed(4));
  const totalEgp = Math.round(totalPrice * 15000);
  const dueNowEgp = paymentPlan === "split" ? Math.round(totalEgp * 0.5) : totalEgp;

  const handleCheckout = async () => {
    if (items.length === 0) return;

    if (payMethod === "pi") {
      setStatusMsg("جاري توثيق العقد الذكي عبر Pi Network...");
      const res: any = await createSafePiPayment(
        {
          amount: dueNowPi,
          memo: `طلب أثاث تامكو (${items.length} قطع) - ${paymentPlan === "split" ? "دفعة مقدمة 50%" : "دفع كامل"}`,
          metadata: { itemsCount: items.length, city, paymentPlan },
        },
        (msg) => setStatusMsg(msg)
      );

      if (res?.ok) {
        setStatusMsg("تم توثيق العقد والدفع بنجاح! يمكنك متابعة التصنيع من تبويب حسابي ✓");
        onClear?.();
      } else if (!isPiBrowser()) {
        setStatusMsg("للدفع بعملة Pi افتح التطبيق داخل Pi Browser، أو اختر (عملة ورقية / بطاقة دولية) لإتمام الطلب فوراً.");
      }
      return;
    }

    if (!clientPhone.trim()) {
      setStatusMsg("يرجى إدخال رقم الهاتف أو الواتساب لتأكيد الطلب.");
      return;
    }

    setStatusMsg(`تم تسجيل طلبك عبر (${cashProvider}) بنجاح! سيتواصل معك مهندس المبيعات من دمياط فوراً ✓`);
  };

  if (items.length === 0) {
    return (
      <div translate="no" className="max-w-xl mx-auto my-8 bg-white border border-[#E6DCD3] rounded-2xl p-8 text-center shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-[#FAF7F4] border border-[#E6DCD3] flex items-center justify-center mx-auto mb-3">
          <ShoppingBag className="w-7 h-7 text-[#C88A4B]" />
        </div>
        <h2 className="text-lg font-extrabold text-[#3D2414] mb-1">سلة التسوق فارغة حالياً</h2>
        <p className="text-xs text-[#8C6D59] mb-4">تصفح تشكيلة الأثاث الدمياطي الفاخر وأضف القطع المناسبة لمنزلك.</p>
        {onBackToShop && (
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 bg-[#3D2414] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#2C1810] transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للمتجر</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div translate="no" className="max-w-3xl mx-auto my-4 space-y-4">
      <div className="flex items-center justify-between bg-white border border-[#E6DCD3] rounded-2xl px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-[#C88A4B]" />
          <h2 className="text-base font-extrabold text-[#3D2414]">سلة التسوق والعقد الذكي</h2>
        </div>
        <span className="text-xs font-bold bg-[#FAF7F4] text-[#3D2414] border border-[#E6DCD3] px-3 py-1 rounded-full">
          {items.length} {items.length === 1 ? "قطعة" : "قطع"}
        </span>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => {
          const refCode = `TM-2026-${String(item.id).padStart(4, "0")}`;
          return (
            <div
              key={item.id}
              className="bg-white border border-[#E6DCD3] rounded-2xl p-3 flex items-center justify-between gap-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image || "/images/dining-table.jpg"}
                  alt={item.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/images/classic-sofa.jpg";
                  }}
                  className="w-16 h-16 rounded-xl object-cover border border-[#E6DCD3] bg-[#FAF7F4] shrink-0"
                />
                <div>
                  <span className="text-[10px] font-bold text-[#C88A4B]" dir="ltr">{refCode}</span>
                  <h3 className="text-sm font-extrabold text-[#3D2414]">{item.name}</h3>
                  <p className="text-[11px] text-[#8C6D59]">{item.wood || "خشب زان طبيعي • صناعة دمياط"}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-extrabold text-[#05C3A2]">{item.pricePer} Pi</span>
                    <span className="text-[11px] text-[#6B5344]">({Math.round(item.pricePer * 15000).toLocaleString()} ج.م)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, -1)}
                  className="p-1.5 rounded-lg bg-[#FAF7F4] hover:bg-[#EFE6DD] border border-[#E6DCD3] text-[#3D2414]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center text-xs font-extrabold text-[#3D2414]">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, 1)}
                  className="p-1.5 rounded-lg bg-[#FAF7F4] hover:bg-[#EFE6DD] border border-[#E6DCD3] text-[#3D2414]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label="حذف المنتج"
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 mr-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-[#E6DCD3] rounded-2xl p-4 space-y-3 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-bold text-[#3D2414] mb-1">نظام سداد العقد:</label>
            <select
              value={paymentPlan}
              onChange={(e) => setPaymentPlan(e.target.value as "split" | "full")}
              className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs font-bold text-[#3D2414]"
            >
              <option value="split">50% مقدم + 40% مراحل + 10% ضمان استلام</option>
              <option value="full">دفع كامل 100% (أولوية تصنيع وشحن)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#3D2414] mb-1">مدينة الشحن والتسليم:</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setPayMethod("pi")}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              payMethod === "pi"
                ? "bg-[#3D2414] text-white border-[#3D2414]"
                : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <Coins className="w-4 h-4 text-[#C88A4B]" />
            <span>عملة Pi الرقمية</span>
          </button>

          <button
            type="button"
            onClick={() => setPayMethod("cash")}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              payMethod === "cash"
                ? "bg-[#05C3A2] text-white border-[#05C3A2]"
                : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
            }`}
          >
            <Banknote className="w-4 h-4" />
            <span>عملة ورقية / محلي ودولي</span>
          </button>
        </div>

        {payMethod === "cash" && (
          <div className="space-y-2 bg-[#FAF7F4] p-2.5 rounded-xl border border-[#E6DCD3]">
            <select
              value={cashProvider}
              onChange={(e) => setCashProvider(e.target.value)}
              className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
            >
              <option value="انستاباي (InstaPay) / تحويل بنكي محلي">انستاباي (InstaPay) / تحويل بنكي محلي</option>
              <option value="فودافون كاش / محافظ إلكترونية">فودافون كاش / محافظ إلكترونية</option>
              <option value="بطاقة دولية (Visa / Mastercard)">بطاقة دولية (Visa / Mastercard)</option>
              <option value="تحويل بنكي دولي (SWIFT / IBAN)">تحويل بنكي دولي (SWIFT / IBAN)</option>
              <option value="دفع نقدي بمقر الشركة في دمياط">دفع نقدي (كاش) بمقر تامكو - دمياط</option>
            </select>

            <input
              type="tel"
              placeholder="أدخل رقم هاتفك / واتساب لتأكيد الطلب والفاتورة"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
            />
          </div>
        )}

        <div className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-3 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-[#3D2414]">
              {paymentPlan === "split" ? "المستحق الآن (دفعة مقدمة 50%):" : "الإجمالي المستحق (100%):"}
            </div>
            <div className="text-[11px] text-[#8C6D59]">إجمالي العقد الكلي: {totalPrice.toFixed(4)} Pi</div>
          </div>

          <div className="text-left">
            <div className="text-base font-extrabold text-[#05C3A2]">
              {payMethod === "pi" ? `${dueNowPi} Pi` : `${dueNowEgp.toLocaleString()} ج.م`}
            </div>
          </div>
        </div>

        {statusMsg && (
          <p className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
            {statusMsg}
          </p>
        )}

        <button
          type="button"
          onClick={handleCheckout}
          className="w-full py-3 rounded-xl bg-[#3D2414] hover:bg-[#2C1810] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition shadow"
        >
          <ShieldCheck className="w-4 h-4 text-[#05C3A2]" />
          <span>
            {payMethod === "pi"
              ? `توثيق العقد والدفع (${dueNowPi} Pi)`
              : `تأكيد الطلب والفاتورة (${dueNowEgp.toLocaleString()} ج.م)`}
          </span>
        </button>
      </div>
    </div>
  );
}
