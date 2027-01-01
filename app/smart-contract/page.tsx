"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { SmartContractSection } from "@/components/tamco/smart-contract-section";
import { STUDIO_PLANS } from "@/components/tamco/studio-plans-grid";
import { ContractClientAndPrint } from "@/components/tamco/contract-client-and-print";
import { CncSmartContractView } from "@/components/tamco/cnc-smart-contract-view";
import { useTamcoPi } from "@/hooks/useTamcoPi";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { getPiMarketConfig } from "@/lib/pi-liquidity-router";

const SERVICE_TITLES: Record<string, string> = {
  materials: "عقد تصنيع وتحديد خامات (أخشاب ونسيج)",
  "custom-manufacturing": "عقد تصنيع أثاث مخصص للغير",
  "delivery-schedule": "عقد تصنيع والتزام بجدول التسليم",
  quote: "طلب عرض سعر وعقد تصنيع مبدئي",
};

function SmartContractContent() {
  const pi = useTamcoPi();
  const { isAuthenticated, username } = usePiAuth();
  const searchParams = useSearchParams();
  const [signedHash, setSignedHash] = useState<string | null>(null);

  const cfg = getPiMarketConfig();
  const isCnc = searchParams.get("type") === "cnc";
  const planParam = searchParams.get("plan");
  const serviceParam = searchParams.get("service");
  const customPriceParam = Number(searchParams.get("price") || 0);

  const selectedPlan = STUDIO_PLANS.find((p) => p.id === planParam || p.label === planParam);
  const serviceTitle = serviceParam ? SERVICE_TITLES[serviceParam] || "عقد تصنيع للغير - مؤسسة تامكو" : null;

  const cncTitle = searchParams.get("title") || "تصميم حفر رقمي CNC";
  const cncPricePi = Number(searchParams.get("pricePi") || 0);
  const cncPriceUsd = Number((cncPricePi * cfg.internalNetworkRateUsd).toFixed(2));
  const cncPriceEgp = Math.round(cncPriceUsd * cfg.usdToEgpRate);

  const handlePay = (amount: number, memo: string, meta: Record<string, unknown>, onDone: () => void) => {
    void pi.executePiPayment(amount, memo, meta, onDone);
  };

  return (
    <main className="min-h-screen bg-stone-50 py-4 sm:py-6 px-2.5 sm:px-4">
      <div className="mx-auto max-w-4xl space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#754E1A] px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-[#F9E7A0] hover:bg-[#5C3A21]"
            >
              <ArrowRight className="h-4 w-4" />
              <span>لوحة الإدارة</span>
            </Link>
            <Link
              href={isCnc ? "/cnc" : "/"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              <span>{isCnc ? "استوديو CNC" : "المتجر"}</span>
            </Link>
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-[#5C3A21]">
            🛡️ نظام العقود الذكية والتوثيق المعتمد
          </span>
        </div>

        {pi.piStatus && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs sm:text-sm text-amber-950 print:hidden">
            {pi.piStatus}
          </p>
        )}

        {isCnc ? (
          <CncSmartContractView
            title={cncTitle}
            wood={searchParams.get("wood") || "زان أحمر مبخر"}
            dims={searchParams.get("dims") || "1200 × 800 × 15 مم"}
            pricePi={cncPricePi}
            priceUsd={cncPriceUsd}
            priceEgp={cncPriceEgp}
            isPiUser={isAuthenticated}
            username={username || ""}
            onPayPi={(hash) =>
              handlePay(cncPricePi, `CNC: ${cncTitle}`, { type: "cnc", hash }, () =>
                pi.addNewOrder(`CNC: ${cncTitle}`, "CONTRACT")
              )
            }
            onConfirmCash={(hash) => pi.addNewOrder(`CNC كاش: ${cncTitle} (${hash})`, "CONTRACT")}
          />
        ) : selectedPlan ? (
          <div className="space-y-4">
            <ContractClientAndPrint
              contractTitle={`عقد اشتراك استوديو تامكو: ${selectedPlan.label}`}
              totalPriceDisplay={
                isAuthenticated
                  ? `${selectedPlan.pricePer} Pi`
                  : `$${Number((selectedPlan.pricePer * cfg.internalNetworkRateUsd).toFixed(2))} USD`
              }
              defaultUserName={username || ""}
              defaultPaymentMethod={isAuthenticated ? "pi" : "cash"}
              contractItems={[
                { label: "الباقة", value: selectedPlan.label },
                {
                  label: "العضوية",
                  value: isAuthenticated ? `عضو Pi (${username})` : "عميل خارجي (كاش / USD)",
                },
              ]}
              clauses={[
                "تفعيل أدوات التصميم 3D والـ CNC فور الاعتماد.",
                "الحفاظ على حقوق الملكية الفكرية للتصاميم.",
              ]}
              onContractReadyToPay={(_c, hash) => setSignedHash(hash)}
            />
            <div className="rounded-2xl border-2 border-[#C88A4B] bg-[#FAF7F2] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
              <span className="text-xs font-bold text-[#3D2414] flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-[#05C3A2]" /> {selectedPlan.label}
              </span>
              <button
                type="button"
                disabled={!signedHash}
                onClick={() =>
                  handlePay(selectedPlan.pricePer, selectedPlan.label, { planId: selectedPlan.id }, () => {
                    pi.activatePro();
                    pi.addNewOrder(selectedPlan.label, "SUBSCRIPTION");
                  })
                }
                className="px-4 py-2 rounded-xl bg-[#05C3A2] text-white font-bold text-xs disabled:opacity-40 cursor-pointer"
              >
                🔐 تأكيد وتفعيل الاشتراك
              </button>
            </div>
          </div>
        ) : serviceTitle || planParam ? (
          <div className="space-y-4">
            <ContractClientAndPrint
              contractTitle={serviceTitle || `عقد تصنيع معتمد: ${planParam}`}
              totalPriceDisplay={
                customPriceParam > 0
                  ? isAuthenticated
                    ? `${customPriceParam} Pi`
                    : `${Math.round(customPriceParam * cfg.internalNetworkRateUsd * cfg.usdToEgpRate).toLocaleString()} ج.م`
                  : "يُحدد حسب المقايسة الهندسية"
              }
              defaultUserName={username || ""}
              defaultPaymentMethod={isAuthenticated ? "pi" : "cash"}
              contractItems={[
                { label: "نوع التعاقد", value: serviceTitle || String(planParam) },
                { label: "نظام السداد", value: "50% مقدم تعاقد + 50% مراحل موثقة" },
                {
                  label: "حالة العميل",
                  value: isAuthenticated ? `عضو شبكة Pi (${username})` : "عميل تعاقد مباشر (كاش)",
                },
              ]}
              clauses={[
                "سداد 50% مقدم عند توقيع العقد لبدء التجهيز وشراء الأخشاب من دمياط.",
                "سداد الـ 50% المتبقية على مراحل موثقة بالصور والفيديو قبل الشحن.",
                "تلتزم مؤسسة تامكو بالمواصفات والمقاسات المعتمدة في المقايسة والجدول الزمني.",
              ]}
              onContractReadyToPay={(_c, hash) => setSignedHash(hash)}
            />
            {signedHash && (
              <div className="rounded-2xl border-2 border-[#065439] bg-emerald-50 p-3.5 flex flex-wrap items-center justify-between gap-2 print:hidden">
                <span className="text-xs font-bold text-[#065439]">
                  ✅ تم توثيق العقد برقم مرجعي ({signedHash}) وهو جاهز للطباعة أو السداد
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (isAuthenticated && customPriceParam > 0) {
                      handlePay(
                        Number((customPriceParam * 0.5).toFixed(2)),
                        `مقدم 50%: ${serviceTitle || planParam}`,
                        { hash: signedHash },
                        () => pi.addNewOrder(`${serviceTitle || planParam} (${signedHash})`, "CONTRACT")
                      );
                    } else {
                      pi.addNewOrder(`${serviceTitle || planParam} (${signedHash})`, "CONTRACT");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#065439] text-white font-bold text-xs cursor-pointer"
                >
                  اعتماد وتسجيل العقد في الطلبات
                </button>
              </div>
            )}
          </div>
        ) : (
          <SmartContractSection
            isPro={pi.isPro}
            onUpgradePro={() => void pi.executePiPayment(10, "Tamco Pro", { type: "pro" }, pi.activatePro)}
            onExecutePayment={handlePay}
            onOrderCreated={(title) => pi.addNewOrder(title, "CONTRACT")}
          />
        )}
      </div>
    </main>
  );
}

export default function SmartContractPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">جاري التحميل...</div>}>
      <SmartContractContent />
    </Suspense>
  );
}