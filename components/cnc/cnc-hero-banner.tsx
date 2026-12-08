"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { STUDIO_PLANS } from "../tamco/studio-plans-grid";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

interface CncHeroBannerProps {
  onOpenCncPage: () => void;
  isPiMember?: boolean;
}

const PREVIEW_TIERS = [
  { id: "daily", fallbackTitle: "يومي (24 ساعة)", badge: "تجربة سريعة" },
  { id: "monthly", fallbackTitle: "شهري مفتوح", badge: "للورش" },
  { id: "semi_annual", fallbackTitle: "نصف سنوي (6 أشهر)", badge: "توفير" },
  { id: "annual", fallbackTitle: "سنوي (للمصممين)", badge: "الأفضل" },
];

export function CncHeroBanner({ onOpenCncPage }: CncHeroBannerProps) {
  const router = useRouter();
  const { isAuthenticated } = usePiAuth();
  const cfg = getPiMarketConfig();

  return (
    <div
      onClick={onOpenCncPage}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2B1B12] via-[#3A2418] to-[#1E120B] border border-[#C89D54]/40 p-4 sm:p-5 text-white shadow-lg cursor-pointer flex flex-col justify-between gap-4"
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#F4C96B 1px, transparent 1px), radial-gradient(#F4C96B 1px, #2B1B12 1px)",
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
        }}
      />

      <div className="relative z-10 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3D2817] border border-[#F4C96B]/40 text-[#F4C96B] text-[10px] font-bold">
            <span>🪚</span>
            <span>الحفر الرقمي CNC والاسكنر 3D</span>
          </span>
          <span className="text-[10px] font-bold text-[#F4C96B]/80">
            {isAuthenticated ? "عملة شبكة Pi" : "تسعير كاش (USD / EGP)"}
          </span>
        </div>

        <h2 className="text-base sm:text-lg font-black text-white">
          استوديو تامكو للحفر CNC والأويمة
        </h2>
        <p className="text-[11px] text-[#E6D5C3] leading-relaxed">
          صمّم الأويمة أو ارفع ملفات السكانر 3D واستخرج كود الماكينة. اضغط على أي باقة لفتح العقد الذكي:
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-2">
        {PREVIEW_TIERS.map((tier, idx) => {
          const plan = STUDIO_PLANS[idx];
          const title = plan?.label || tier.fallbackTitle;
          const piPrice = Number(plan?.pricePer ?? 1);
          const usdPrice = Number((piPrice * cfg.internalNetworkRateUsd).toFixed(2));
          const egpPrice = Math.round(usdPrice * cfg.usdToEgpRate);

          const priceDisplay = isAuthenticated
            ? `Pi ${piPrice}`
            : `$${usdPrice} USD (${egpPrice.toLocaleString("en-US")} ج.م)`;

          return (
            <div
              key={tier.id}
              onClick={(e) => {
                e.stopPropagation();
                const planParam = plan?.id || title;
                router.push(`/smart-contract?plan=${encodeURIComponent(planParam)}`);
              }}
              className="rounded-xl bg-[#1E120B]/80 hover:bg-[#4A2E1E]/90 border border-[#F4C96B]/30 hover:border-[#05C3A2] p-2.5 transition flex flex-col justify-between gap-1"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F4C96B]/15 text-[#F4C96B]">
                  {tier.badge}
                </span>
                <span className="text-[9px] text-[#05C3A2] font-bold">عقد ذكي ↗</span>
              </div>
              <p className="text-[11px] font-bold text-white truncate">{title}</p>
              <p className="text-[11px] font-black text-[#F4C96B]" dir="ltr">{priceDisplay}</p>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenCncPage();
        }}
        className="relative z-10 w-full py-2.5 px-4 rounded-xl bg-[#F4C96B] hover:bg-[#eab84b] text-[#2B1B12] font-extrabold text-xs transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <span>دخول استوديو CNC وتفعيل الباقة</span>
        <span>‹</span>
      </button>
    </div>
  );
}