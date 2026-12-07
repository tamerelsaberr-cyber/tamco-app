"use client";

import { Sparkles, CheckCircle2 } from "lucide-react";
import { SupportedCurrency, DEFAULT_RATES } from "../../lib/exchange-engine";

export interface StudioPlan {
  id: string;
  label: string;
  pricePer: number;
  type: "hourly" | "subscription";
}

export const STUDIO_PLANS: StudioPlan[] = [
  { id: "daily", label: "اشتراك يومي (24 ساعة)", pricePer: 0.08, type: "subscription" },
  { id: "monthly", label: "اشتراك شهري مفتوح", pricePer: 0.5, type: "subscription" },
  { id: "semi_annual", label: "اشتراك نصف سنوي (6 أشهر)", pricePer: 2.4, type: "subscription" },
  { id: "yearly", label: "اشتراك سنوي (للمصممين)", pricePer: 4.5, type: "subscription" },
];

interface Props {
  selected: number;
  onSelect: (idx: number) => void;
  localCurrency: SupportedCurrency;
  isPiMember?: boolean;
  onOpenContract?: (plan: StudioPlan) => void;
}

export function StudioPlansGrid({
  selected,
  onSelect,
  localCurrency,
  isPiMember,
  onOpenContract,
}: Props) {
  const isPi = isPiMember ?? localCurrency === "PI";
  const displayCurrency: SupportedCurrency = localCurrency === "PI" ? "EGP" : localCurrency;

  const formatLocal = (pi: number) => {
    const rate = DEFAULT_RATES.piToUsd * (DEFAULT_RATES.usdToCurrency[displayCurrency] || 1);
    const val = pi * rate;
    return val < 0.01 ? val.toFixed(4) : val.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  return (
    <div>
      <p className="text-center text-xs font-bold text-[#3D2414] mb-2.5">
        {isPi
          ? "اختر الباقة المناسبة (الدفع بعملة Pi المعتمدة)"
          : `اختر الباقة المناسبة (الأسعار بعملة ${displayCurrency})`}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        {STUDIO_PLANS.map((plan, idx) => {
          const isSelected = selected === idx;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => {
                onSelect(idx);
                onOpenContract?.(plan);
              }}
              className={`relative rounded-xl p-2.5 text-center border-2 cursor-pointer transition-all ${
                isSelected
                  ? "bg-[#EFE6DD] border-[#C88A4B] shadow-sm scale-[1.01]"
                  : "bg-[#FAF7F4] border-[#E6DCD3] hover:border-[#C88A4B]/60"
              }`}
            >
              {isSelected && (
                <CheckCircle2 className="w-4 h-4 text-[#05C3A2] absolute top-2 left-2" />
              )}
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#05C3A2] mb-0.5">
                <Sparkles className="w-2.5 h-2.5" /> عقد ذكي
              </span>
              <div className="text-xs font-bold text-[#3D2414] leading-snug">{plan.label}</div>

              {isPi ? (
                <div className="text-sm font-extrabold text-[#C88A4B] mt-1">
                  {plan.pricePer} Pi
                </div>
              ) : (
                <div className="text-sm font-extrabold text-[#065439] mt-1">
                  {formatLocal(plan.pricePer)} {displayCurrency}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}