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
      <p className="text-center text-xs font-extrabold text-[#F4C96B] mb-2.5">
        {isPi
          ? "✨ اختر الباقة المناسبة (الدفع بعملة Pi المعتمدة)"
          : `✨ اختر الباقة المناسبة (الأسعار بعملة ${displayCurrency})`}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
              className={`relative rounded-xl p-2.5 text-center border cursor-pointer transition-all ${
                isSelected
                  ? "bg-[#4A2E1E]/95 border-[#05C3A2] ring-1 ring-[#05C3A2] shadow-md scale-[1.01]"
                  : "bg-[#1E120B]/85 border-[#F4C96B]/30 hover:bg-[#4A2E1E]/70 hover:border-[#F4C96B]/70"
              }`}
            >
              {isSelected && (
                <CheckCircle2 className="w-4 h-4 text-[#05C3A2] absolute top-2 left-2" />
              )}
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#05C3A2] mb-0.5">
                <Sparkles className="w-2.5 h-2.5" /> عقد ذكي
              </span>
              <div className="text-xs font-bold text-white leading-snug">{plan.label}</div>

              {isPi ? (
                <div className="text-sm font-black text-[#F4C96B] mt-1">
                  {plan.pricePer} Pi
                </div>
              ) : (
                <div className="text-sm font-black text-[#F4C96B] mt-1">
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