"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmartContractSection } from "@/components/tamco/smart-contract-section";
import { useTamcoPi } from "@/hooks/useTamcoPi";

export default function SmartContractPage() {
  const pi = useTamcoPi();

  const handleExecutePayment = (
    amount: number,
    memo: string,
    metadata: Record<string, unknown>,
    onVerifiedSuccess: () => void
  ): void => {
    void pi.executePiPayment(amount, memo, metadata, onVerifiedSuccess);
  };

  return (
    <main className="min-h-screen bg-stone-50 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>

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