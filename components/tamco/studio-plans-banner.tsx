"use client";

import React from "react";
import { StudioPlansGrid, STUDIO_PLANS } from "./studio-plans-grid";

interface StudioPlansBannerProps {
  selectedPlan: number;
  onSelectPlan: (idx: number) => void;
  isAuthenticated: boolean;
}

export function StudioPlansBanner({
  selectedPlan,
  onSelectPlan,
  isAuthenticated,
}: StudioPlansBannerProps) {
  const activePlanObj = STUDIO_PLANS[selectedPlan] || STUDIO_PLANS[0];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#2B1B12] via-[#3A2418] to-[#1E120B] border border-[#C89D54]/40 p-4 sm:p-5 shadow-lg flex flex-col justify-between gap-3">
      <StudioPlansGrid
        selected={selectedPlan}
        onSelect={onSelectPlan}
        localCurrency={isAuthenticated ? "PI" : "EGP"}
      />
      <button
        type="button"
        onClick={() => onSelectPlan(selectedPlan)}
        className="w-full py-2.5 px-4 rounded-xl bg-[#F4C96B] hover:bg-[#eab84b] text-[#2B1B12] font-extrabold text-xs transition shadow-md cursor-pointer"
      >
        🛡️ فتح العقد الذكي وتفعيل باقة: {activePlanObj.label}
      </button>
    </div>
  );
}