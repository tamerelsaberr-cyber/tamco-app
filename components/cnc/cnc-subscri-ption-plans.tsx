"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { STUDIO_PLANS } from "../tamco/studio-plans-grid";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

const PLAN_PERIODS = [
  { key: "monthly", label: "اشتراك شهري", durationDays: 30, badge: "بداية مرنة" },
  { key: "quarterly", label: "اشتراك ربع سنوي (3 شهور)", durationDays: 90, badge: "الأكثر طلباً للورش" },
  { key: "semi_annual", label: "اشتراك نصف سنوي (6 شهور)", durationDays: 180, badge: "توفير للمصانع" },
  { key: "annual", label: "اشتراك سنوي (12 شهر)", durationDays: 365, badge: "أفضل قيمة شاملة" },
];

export function CncSubscriptionPlans() {
  const router = useRouter();
  const { isAuthenticated, username, verifyPiAccount } = usePiAuth();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const cfg = getPiMarketConfig();

  const plans = PLAN_PERIODS.map((period, idx) => {
    const basePlan = STUDIO_PLANS[idx] || STUDIO_PLANS[STUDIO_PLANS.length - 1];
    const piPrice = Number(basePlan.pricePer || 1);
    const usdPrice = Number((piPrice * cfg.internalNetworkRateUsd).toFixed(2));
    const egpPrice = Math.round(usdPrice * cfg.usdToEgpRate);
    return {
      ...period,
      ...basePlan,
      piPrice,
      usdPrice,
      egpPrice,
      displayTitle: basePlan.label || period.label,
    };
  });

  const activePlan = plans[selectedIndex];

  const handleOpenContract = () => {
    router.push(`/smart-contract?plan=${encodeURIComponent(activePlan.id || activePlan.displayTitle)}`);
  };

  return (
    <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E6DCD3] shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DCD3] pb-3">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold text-[#3D2414]">
            💳 باقات اشتراك استوديو تامكو CNC والاسكنر
          </h2>
          <p className="text-[11px] text-[#5C3A21]">
            اختر الباقة المناسبة لورشتك أو مكتبك الهندسي وافتح العقد الذكي للتوثيق الفوري
          </p>
        </div>

        {isAuthenticated ? (
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#065439]/10 text-[#065439] border border-[#065439]/30">
            🛡️ وضع أعضاء Pi ({username}) • التسعير بعملة Pi
          </span>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-100 text-[#3D2414] border border-amber-300">
              💵 وضع العميل الخارجي (كاش / السعر العالمي USD)
            </span>
            <button
              type="button"
              onClick={() => verifyPiAccount()}
              className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#065439] text-white hover:bg-[#086e4b] cursor-pointer"
            >
              تفعيل وضع Pi
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {plans.map((plan, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <div
              key={plan.key}
              onClick={() => setSelectedIndex(idx)}
              className={`rounded-2xl p-4 border transition flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? "border-[#05C3A2] bg-[#05C3A2]/5 shadow-md ring-1 ring-[#05C3A2]"
                  : "border-[#E6DCD3] bg-[#FAF7F2] hover:bg-white"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#3D2414] text-amber-200">
                    {plan.badge}
                  </span>
                  <span className="text-[10px] font-bold text-[#5C3A21]">{plan.durationDays} يوم</span>
                </div>

                <h3 className="text-sm font-extrabold text-[#3D2414]">{plan.displayTitle}</h3>

                <div className="py-2 border-y border-[#E6DCD3]/70">
                  {isAuthenticated ? (
                    <p className="text-lg font-black text-[#065439]" dir="ltr">
                      {plan.piPrice} <span className="text-xs font-bold">Pi</span>
                    </p>
                  ) : (
                    <div>
                      <p className="text-base font-black text-[#065439]" dir="ltr">
                        ${plan.usdPrice} USD
                      </p>
                      <p className="text-[11px] font-bold text-[#5C3A21]">
                        (كاش: {plan.egpPrice.toLocaleString("en-US")} ج.م)
                      </p>
                    </div>
                  )}
                </div>

                <ul className="text-[11px] text-[#5C3A21] space-y-1 pt-1">
                  <li>✓ استخراج ملفات G-Code غير محدود للماكينات</li>
                  <li>✓ رفع ومعالجة ملفات الاسكنر 3D (STL/DXF)</li>
                  <li>✓ عقد ذكي موثق وقابل للطباعة الرسمية</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(idx);
                  router.push(`/smart-contract?plan=${encodeURIComponent(plan.id || plan.displayTitle)}`);
                }}
                className="mt-4 w-full py-2 rounded-xl text-xs font-bold transition bg-[#05C3A2] hover:bg-[#049E8A] text-white cursor-pointer"
              >
                📜 فتح العقد الذكي والاشتراك
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-[#FAF7F2] rounded-xl p-3 border border-[#D8C7B4] flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-[#5C3A21]">
          ⚖️ <strong>تعاقد موثق:</strong> يتم فتح صفحة العقد الذكي لتسجيل بياناتك وطريقة الدفع (كاش أو Pi) وتوقيع العقد وطباعته.
        </p>

        <button
          type="button"
          onClick={handleOpenContract}
          className="shrink-0 w-full sm:w-auto px-6 py-3 rounded-xl bg-[#065439] hover:bg-[#086e4b] text-white font-bold text-xs shadow-sm cursor-pointer"
        >
          📜 فتح العقد الذكي لـ {activePlan.displayTitle}
        </button>
      </div>
    </section>
  );
}