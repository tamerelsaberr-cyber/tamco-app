"use client";

import { useState, useMemo } from "react";
import { Store, X, FileText, Coins, Banknote, CheckCircle2, Percent } from "lucide-react";
import type { PaidAd } from "./showrooms-data";

interface AdBookingModalProps {
  onClose: () => void;
  onSuccess: (newAd: PaidAd) => void;
}

function detectCurrency() {
  if (typeof Intl === "undefined") return { symbol: "$", rate: 1, code: "USD" };
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (tz.includes("Cairo")) return { symbol: "ج.م", rate: 35, code: "EGP" };
  if (tz.includes("Riyadh")) return { symbol: "ر.س", rate: 3.75, code: "SAR" };
  if (tz.includes("Dubai")) return { symbol: "د.إ", rate: 3.67, code: "AED" };
  return { symbol: "$", rate: 1, code: "USD" };
}

const AD_PLANS = [
  { id: "monthly", label: "باقة شهرية (30 يوماً)", pi: 25, usd: 25, discountNote: "استرداد 25% مع كل تعاقد مباشر" },
  { id: "semi", label: "باقة نصف سنوية (6 أشهر)", pi: 120, usd: 120, discountNote: "استرداد 25% لكل تعاقد + أولوية عرض" },
  { id: "annual", label: "باقة سنوية (12 شهراً)", pi: 200, usd: 200, discountNote: "استرداد 25% لكل تعاقد حتى 50% كاش سنوياً" },
];

export function AdBookingModal({ onClose, onSuccess }: AdBookingModalProps) {
  const currency = useMemo(() => detectCurrency(), []);
  const [selectedPlan, setSelectedPlan] = useState(AD_PLANS[2]);
  const [payMethod, setPayMethod] = useState<"pi" | "cash">("pi");
  const [showroomName, setShowroomName] = useState("");
  const [city, setCity] = useState("دمياط");
  const [country, setCountry] = useState("مصر");
  const [specialty, setSpecialty] = useState("");
  const [agreed, setAgreed] = useState(true);

  const localTotal = Math.round(selectedPlan.usd * currency.rate);
  const priceLabel = payMethod === "pi" ? `${selectedPlan.pi} Pi` : `${localTotal} ${currency.symbol}`;
  const maxCashback = payMethod === "pi" ? `${selectedPlan.pi * 0.5} Pi` : `${Math.round(localTotal * 0.5)} ${currency.symbol}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showroomName.trim() || !agreed) return;

    const newAd = {
      id: `showroom-${Date.now()}`,
      showroomName: showroomName.trim(),
      city: city.trim() || "دمياط",
      country: country.trim() || "مصر",
      region: country.includes("مصر") ? "egypt" : "gulf",
      tagline: specialty.trim() || "معرض أثاث معتمد بتصميمات فاخرة وتصنيع متقن",
      coverImage: "/logo.png",
      liveFeePi: 1.5,
      zones: [],
    } as unknown as PaidAd;

    onSuccess(newAd);
  };

  return (
    <div dir="rtl" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-xs">
      <div className="bg-[#FAF7F4] text-[#2C1810] rounded-2xl max-w-xl w-full overflow-hidden border-2 border-[#D4AF37]/60 shadow-2xl flex flex-col max-h-[92vh]">
        <div className="bg-gradient-to-l from-[#2C1810] to-[#4A2B18] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h3 className="font-extrabold text-base">عقد إعلان معرض معتمد</h3>
              <p className="text-[11px] text-[#F5D77F]">باقات مرنة بالـ Pi أو النقدي ({currency.code}) مع استرداد كاش</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full bg-white/10 hover:bg-white/20">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
          {/* بند الحافز والاسترداد الذكي */}
          <div className="rounded-xl bg-amber-50 border border-[#D4AF37] p-3 flex items-start gap-2.5 text-[#2C1810]">
            <Percent size={18} className="text-[#B8860B] shrink-0 mt-0.5" />
            <div className="text-xs space-y-1 leading-relaxed">
              <p className="font-extrabold">بند الاسترداد الذكي لصاحب المعرض:</p>
              <p>
                يُخصم <strong>25% من قيمة الإعلان</strong> لصالح معرضك مع كل تعاقد مباشر يتم عبر التطبيق، ليصل إجمالي الاسترداد خلال العام إلى <strong>50% كاش ({maxCashback})</strong> من قيمة الباقة السنوية.
              </p>
            </div>
          </div>

          {/* بيانات المعرض */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">اسم المعرض التجاري *</label>
              <input
                type="text"
                required
                value={showroomName}
                onChange={(e) => setShowroomName(e.target.value)}
                placeholder="مثال: قصر دمياط للأثاث الفاخر"
                className="w-full rounded-xl border border-[#E6DCD3] bg-white px-3 py-2 text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">المدينة</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-[#E6DCD3] bg-white px-3 py-2 text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">الدولة</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-[#E6DCD3] bg-white px-3 py-2 text-xs sm:text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">تخصص المعرض ونبذة العرض</label>
              <input
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="غرف نوم مودرن وكلاسيك • صالونات زان طبيعي"
                className="w-full rounded-xl border border-[#E6DCD3] bg-white px-3 py-2 text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* اختيار باقة الإعلان */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-[#5C3A21]">اختر مدة باقة الإعلان:</label>
            <div className="grid grid-cols-1 gap-2">
              {AD_PLANS.map((plan) => {
                const planLocal = Math.round(plan.usd * currency.rate);
                const active = selectedPlan.id === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan)}
                    className={`p-3 rounded-xl border text-right flex items-center justify-between ${
                      active
                        ? "bg-[#FDF6EE] border-[#D4AF37] ring-2 ring-[#D4AF37]/40"
                        : "bg-white border-[#E6DCD3]"
                    }`}
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold">{plan.label}</p>
                      <p className="text-[11px] text-emerald-700 font-semibold">{plan.discountNote}</p>
                    </div>
                    <span className="text-sm font-extrabold text-[#8B5A2B]">
                      {payMethod === "pi" ? `${plan.pi} Pi` : `${planLocal} ${currency.symbol}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* وسيلة السداد */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setPayMethod("pi")}
              className={`py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 ${
                payMethod === "pi" ? "bg-[#2C1810] text-[#F5D77F] border-[#D4AF37]" : "bg-white border-[#E6DCD3]"
              }`}
            >
              <Coins size={15} />
              <span>سداد بعملة Pi</span>
            </button>
            <button
              type="button"
              onClick={() => setPayMethod("cash")}
              className={`py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 ${
                payMethod === "cash" ? "bg-[#2C1810] text-[#F5D77F] border-[#D4AF37]" : "bg-white border-[#E6DCD3]"
              }`}
            >
              <Banknote size={15} />
              <span>سداد نقدي ({currency.symbol})</span>
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="accent-[#D4AF37]" />
            <span>أوافق على شروط عقد الإعلان واسترداد 25% عن كل تعاقد مباشر (بحد أقصى 50% سنوياً).</span>
          </label>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C5A028] text-[#2C1810] font-extrabold text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <CheckCircle2 size={18} />
            <span>تأكيد العقد ونشر إعلان المعرض ({priceLabel})</span>
          </button>
        </form>
      </div>
    </div>
  );
}