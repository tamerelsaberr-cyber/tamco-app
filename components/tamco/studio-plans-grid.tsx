"use client";

import { Sparkles } from "lucide-react";
import { SupportedCurrency, DEFAULT_RATES } from "../../lib/exchange-engine";

export interface StudioPlan {
  id: string;
  label: string;
  pricePer: number;
  type: "hourly" | "subscription";
}

export const STUDIO_PLANS: StudioPlan[] = [
  { id: "daily", label: "اشتراك يومي (24 ساعة)", pricePer: 0.08, type: "hourly" },
  { id: "monthly", label: "اشتراك شهري مفتوح", pricePer: 0.5, type: "subscription" },
  { id: "yearly", label: "اشتراك سنوي (للمصممين)", pricePer: 4.5, type: "subscription" },
];

interface Props {
  selected: number;
  onSelect: (idx: number) => void;
  localCurrency: SupportedCurrency;
}

export function StudioPlansGrid({ selected, onSelect, localCurrency }: Props) {
  const formatUsdPrice = (piAmount: number) => {
    const val = piAmount * DEFAULT_RATES.piToUsd;
    return val < 0.01 ? val.toFixed(4) : val.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const formatLocalPrice = (piAmount: number) => {
    const rate = DEFAULT_RATES.piToUsd * (DEFAULT_RATES.usdToCurrency[localCurrency] || 1);
    const val = piAmount * rate;
    return val < 0.01 ? val.toFixed(4) : val.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  return (
    <div>
      <p className="text-center text-xs font-bold text-[#3D2414] mb-3">
        اختر مدة الاستخدام أو الباقة (Pi • USD • {localCurrency})
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {STUDIO_PLANS.map((plan, idx) => {
          const isSelected = selected === idx;
          const isSub = plan.type === "subscription";
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => onSelect(idx)}
              className={`relative rounded-xl p-2.5 text-center border transition-all ${
                isSelected
                  ? "bg-[#EFE6DD] border-[#C88A4B] ring-1 ring-[#C88A4B]"
                  : "bg-[#FAF7F4] border-[#E6DCD3] hover:border-[#C88A4B]/50"
              }`}
            >
              {isSub && (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#05C3A2] mb-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  عقد ذكي
                </span>
              )}
              <div className="text-xs font-bold text-[#3D2414] leading-snug">{plan.label}</div>
              <div className="text-sm font-extrabold text-[#C88A4B] mt-1">{plan.pricePer} Pi</div>
              <div className="text-[10px] font-bold text-[#05C3A2]">
                ${formatUsdPrice(plan.pricePer)} USD
              </div>
              {localCurrency !== "USD" && (
                <div className="text-[10px] font-semibold text-[#8C6D59]">
                  ≈ {formatLocalPrice(plan.pricePer)} {localCurrency}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
