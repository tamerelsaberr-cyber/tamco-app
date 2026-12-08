"use client";

import { SupportedCurrency } from "../../lib/exchange-engine";
import { StudioPlansGrid, STUDIO_PLANS } from "./studio-plans-grid";

interface StudioLeftPlansProps {
  selected: number;
  onSelect: (index: number) => void;
  localCurrency: SupportedCurrency;
  isProcessing: boolean;
  onLaunch: () => void;
}

export function StudioLeftPlans({
  selected,
  onSelect,
  localCurrency,
  isProcessing,
  onLaunch,
}: StudioLeftPlansProps) {
  const activePlan = STUDIO_PLANS[selected] || STUDIO_PLANS[0];

  return (
    <aside className="lg:col-span-3 bg-white rounded-xl p-3 border border-[#E6DCD3] flex flex-col justify-between overflow-y-auto max-h-[750px]">
      <div>
        <h3 className="text-xs font-bold text-[#3D2414] border-b border-[#E6DCD3] pb-2 mb-3">
          خطط الاستوديو والتصدير
        </h3>
        <StudioPlansGrid
          selected={selected}
          onSelect={onSelect}
          localCurrency={localCurrency}
        />
      </div>

      <button
        type="button"
        onClick={onLaunch}
        disabled={isProcessing}
        className="mt-3 w-full py-3 rounded-xl bg-[#05C3A2] hover:bg-[#049E8A] disabled:opacity-50 text-white font-bold text-xs transition shadow-sm"
      >
        {isProcessing
          ? "جاري الاتصال بشبكة Pi..."
          : `تفعيل: ${activePlan.label} (${activePlan.pricePer} Pi)`}
      </button>
    </aside>
  );
}