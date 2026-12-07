"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { SmartContractSection } from "@/components/tamco/smart-contract-section";
import { STUDIO_PLANS } from "@/components/tamco/studio-plans-grid";
import { useTamcoPi } from "@/hooks/useTamcoPi";

function SmartContractContent() {
  const pi = useTamcoPi();
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan");
  const selectedPlan = STUDIO_PLANS.find((p) => p.id === planId);

  const handleExecutePayment = (
    amount: number,
    memo: string,
    metadata: Record<string, unknown>,
    onVerifiedSuccess: () => void
  ): void => {
    void pi.executePiPayment(amount, memo, metadata, onVerifiedSuccess);
  };

  return (
    <main className="min-h-screen bg-stone-50 py-6 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>

        {/* عرض شريط الباقة المختارة من الصفحة الرئيسية */}
        {selectedPlan && (
          <div className="mb-4 rounded-xl border-2 border-[#C88A4B] bg-[#FAF7F2] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#05C3A2]" />
              <div>
                <p className="text-xs font-bold text-[#6B5344]">الباقة المختارة للعقد الذكي:</p>
                <p className="text-sm font-extrabold text-[#3D2414]">
                  {selectedPlan.label} — ({selectedPlan.pricePer} Pi)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                handleExecutePayment(
                  selectedPlan.pricePer,
                  `Tamco Studio: ${selectedPlan.label}`,
                  { type: "studio_plan", planId: selectedPlan.id },
                  () => {
                    pi.activatePro();
                    pi.addNewOrder(selectedPlan.label, "SUBSCRIPTION");
                  }
                )
              }
              className="px-4 py-2 rounded-xl bg-[#05C3A2] hover:bg-[#049E8A] text-white font-bold text-xs shadow-sm"
            >
              تأكيد وتفعيل الاشتراك الآن
            </button>
          </div>
        )}

        {pi.piStatus && (
          <p
            role="status"
            aria-live="polite"
            className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            {pi.piStatus}
          </p>
        )}

        <SmartContractSection
          isPro={pi.isPro}
          onUpgradePro={() => {
            void pi.executePiPayment(
              10,
              "Tamco 3D Studio Pro Subscription",
              { type: "pro_subscription" },
              pi.activatePro
            );
          }}
          onExecutePayment={handleExecutePayment}
          onOrderCreated={(title) => pi.addNewOrder(title, "CONTRACT")}
        />
      </div>
    </main>
  );
}

export default function SmartContractPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">جاري تحميل العقد الذكي...</div>}>
      <SmartContractContent />
    </Suspense>
  );
}