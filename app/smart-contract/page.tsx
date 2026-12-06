"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmartContractSection } from "@/components/tamco/smart-contract-section";

export default function SmartContractPage() {
  return (
    <main className="min-h-screen bg-stone-50 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        {/* شريط علوي للعودة - يختفي تلقائيًا عند الطباعة */}
        <div className="mb-6 flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>

        {/* مكون عقد التصنيع الذكي */}
        <SmartContractSection
          isPro={false}
          onUpgradePro={() => {}}
onExecutePayment={(_amount, _memo, _metadata, onSuccess) => { onSuccess(); }}
         
          onOrderCreated={() => {}}
        />
      </div>
    </main>
  );
}