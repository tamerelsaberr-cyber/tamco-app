"use client";
import React, { useState } from "react";
import { ALL_ADMIN_TABS } from "./admin-tabs-data";
import { ClientType, calculateDualSettlement } from "./dual-finance-engine";

export function DualWalletPanel({
  piRateEgp,
  commissionPct,
  onRecordEntry,
}: {
  piRateEgp: number;
  commissionPct: number;
  onRecordEntry: (summary: string, details: Record<string, string | number>) => void;
}) {
  const [clientType, setClientType] = useState<ClientType>("pi_network");
  const [section, setSection] = useState(ALL_ADMIN_TABS[2]?.label || "الأقسام والمنتجات");
  const [grossEgp, setGrossEgp] = useState("20000");
  const [costEgp, setCostEgp] = useState("14000");
  const [appWalletPi, setAppWalletPi] = useState("6.5");

  const result = calculateDualSettlement({
    clientType,
    sectionName: section,
    grossAmountEgp: Math.max(0, Number(grossEgp) || 0),
    manufacturingCostEgp: Math.max(0, Number(costEgp) || 0),
    piRateEgp,
    userAppWalletPi: Math.max(0, Number(appWalletPi) || 0),
    platformCommissionPct: commissionPct,
  });

  const handleConfirm = () => {
    const desc =
      clientType === "external_cash"
        ? `تسوية كاش خارجي (${section}): ${result.cashCollectedEgp} ج.م`
        : `تسوية Pi (${section}): إجمالي ${result.totalPricePi} Pi (محفظة: ${result.deductedFromWalletPi} Pi + خارجي: ${result.externalPiTopUpNeeded} Pi | حصة الشبكة: ${result.piNetworkShare30PctInPi} Pi)`;

    onRecordEntry(desc, {
      section,
      clientType: clientType === "pi_network" ? "عميل شبكة Pi" : "عميل خارجي (كاش)",
      grossEgp: result.totalPriceEgp,
      netProfitEgp: result.netProfitEgp,
      totalPi: result.totalPricePi,
      walletUsedPi: result.deductedFromWalletPi,
      externalTopUpPi: result.externalPiTopUpNeeded,
      piNetworkSharePi: result.piNetworkShare30PctInPi,
    });
  };

  return (
    <div className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm text-xs font-bold text-[#4A300D]">
      <h3 className="text-sm font-bold text-[#754E1A]">
        محرك الدفع المزدوج ومحفظة التطبيق الداخلية (معمم على الأقسام الـ 18)
      </h3>

      <div className="grid gap-2.5 sm:grid-cols-3">
        <div>
          <label className="mb-1 block">نوع العميل</label>
          <select value={clientType} onChange={(e) => setClientType(e.target.value as ClientType)} className="w-full rounded-xl px-3 py-2">
            <option value="pi_network">عميل شبكة Pi (محفظة داخلية + Pi)</option>
            <option value="external_cash">عميل خارجي (كاش فقط — إخفاء Pi)</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block">القسم المختص</label>
          <select value={section} onChange={(e) => setSection(e.target.value)} className="w-full rounded-xl px-3 py-2">
            {ALL_ADMIN_TABS.filter((t) => t.id !== "dashboard").map((t) => (
              <option key={t.id} value={t.label}>{t.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block">إجمالي قيمة المعاملة (ج.م)</label>
          <input type="number" value={grossEgp} onChange={(e) => setGrossEgp(e.target.value)} className="w-full rounded-xl px-3 py-2" />
        </div>

        <div>
          <label className="mb-1 block">تكلفة التصنيع والمصنعيات (ج.م)</label>
          <input type="number" value={costEgp} onChange={(e) => setCostEgp(e.target.value)} className="w-full rounded-xl px-3 py-2" />
        </div>

        {result.showPiDetails && (
          <div>
            <label className="mb-1 block">رصيد محفظة العميل داخل التطبيق (Pi)</label>
            <input type="number" step="0.1" value={appWalletPi} onChange={(e) => setAppWalletPi(e.target.value)} className="w-full rounded-xl px-3 py-2" />
          </div>
        )}
      </div>

      {!result.showPiDetails ? (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-emerald-900">
          <p>وضع العميل الخارجي (كاش فقط): المطلوب تحصيله نقداً = <strong>{result.cashCollectedEgp.toLocaleString()} ج.م</strong> (معاملات Pi مخفية تماماً).</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-[#C5A059] bg-[#F7F3EB] p-3 text-[#2B1E16]">
          <p>• المطلوب بالعملة المتفق عليها: <strong dir="ltr">{result.totalPricePi} Pi</strong></p>
          <p>• أولوية السحب من محفظة التطبيق: <strong dir="ltr">{result.deductedFromWalletPi} Pi</strong> (يُضاف لها عمولات المنصات: {result.platformCommissionPi} Pi)</p>
          <p className={result.externalPiTopUpNeeded > 0 ? "text-amber-800" : "text-emerald-800"}>
            • الشراء/التحويل الخارجي للفرق الناقص فقط: <strong dir="ltr">{result.externalPiTopUpNeeded} Pi</strong>
          </p>
          <p className="text-purple-900">
            • حصة شبكة Pi (30% من صافي الربح {result.netProfitEgp} ج.م): <strong dir="ltr">{result.piNetworkShare30PctInPi} Pi</strong> (تُخصم بعملة Pi حصرياً من محفظة التطبيق)
          </p>
        </div>
      )}

      <button type="button" onClick={handleConfirm} className="rounded-xl bg-[#754E1A] px-4 py-2 font-bold text-[#F9E7A0] hover:bg-[#5C3D14]">
        اعتماد المعاملة وترحيلها للسجل القانوني الموحد
      </button>
    </div>
  );
}