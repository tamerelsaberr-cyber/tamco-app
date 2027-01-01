"use client";
import React, { useState } from "react";
import { Megaphone, FileSignature, BadgePercent, CheckCircle2 } from "lucide-react";

const AD_PACKAGES = [
  { id: "monthly", label: "باقة شهرية (30 يوم)", cashPrice: 1500, piPrice: 38 },
  { id: "quarterly", label: "باقة ربع سنوية (90 يوم)", cashPrice: 4000, piPrice: 100 },
  { id: "biannual", label: "باقة نصف سنوية (180 يوم)", cashPrice: 7200, piPrice: 180 },
];

export function PaidAdsSection(_props: any) {
  const [selectedPkg, setSelectedPkg] = useState(AD_PACKAGES[0].id);
  const [clientType, setClientType] = useState<"cash" | "pi">("cash");
  const [dealClosed, setDealClosed] = useState(false);
  const [dealType, setDealType] = useState("بيع");
  const [contractAccepted, setContractAccepted] = useState(true);

  const pkg = AD_PACKAGES.find((p) => p.id === selectedPkg) || AD_PACKAGES[0];
  const basePrice = clientType === "pi" ? pkg.piPrice : pkg.cashPrice;
  const finalPrice = dealClosed ? Math.round(basePrice * 0.5) : basePrice;

  return (
    <section className="space-y-4 p-4 rounded-2xl bg-[#120F0A] border border-[#B48A3E]/50 text-amber-50" dir="rtl">
      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#B48A3E]/30 pb-3">
        <div className="flex items-center gap-2">
          <Megaphone className="w-6 h-6 text-[#D4AF37]" />
          <div>
            <h3 className="text-lg font-bold text-[#D4AF37]">16. الإعلانات المدفوعة والعقود الترويجية</h3>
            <p className="text-xs text-amber-200/70">إدارة باقات المعارض والورش مع خصم 50% عند إتمام التعاقد</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#B48A3E]/20 text-[#D4AF37] border border-[#B48A3E]">
          <FileSignature className="w-3.5 h-3.5 inline ml-1" /> عقد عرض إعلاني معتمد
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="block text-amber-200/80 mb-1">اختر باقة الاشتراك:</label>
          <select
            value={selectedPkg}
            onChange={(e) => setSelectedPkg(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-[#1E1912] border border-[#B48A3E] text-amber-50"
          >
            {AD_PACKAGES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-amber-200/80 mb-1">طريقة السداد (الدفع المزدوج):</label>
          <select
            value={clientType}
            onChange={(e) => setClientType(e.target.value as "cash" | "pi")}
            className="w-full p-2.5 rounded-lg bg-[#1E1912] border border-[#B48A3E] text-amber-50"
          >
            <option value="cash">معلن خارجي (كاش ج.م فقط)</option>
            <option value="pi">معلن شبكة Pi (رصيد Pi)</option>
          </select>
        </div>

        <div className="p-2.5 rounded-lg bg-[#1A1610] border border-[#B48A3E]/40 flex flex-col justify-between">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-[#D4AF37]">
            <input
              type="checkbox"
              checked={dealClosed}
              onChange={(e) => setDealClosed(e.target.checked)}
              className="accent-[#B48A3E] w-4 h-4"
            />
            <BadgePercent className="w-4 h-4" /> تفعيل خصم 50% (تم إتمام تعاقد)
          </label>
          {dealClosed && (
            <select
              value={dealType}
              onChange={(e) => setDealType(e.target.value)}
              className="mt-1.5 p-1 rounded bg-[#120F0A] border border-emerald-500/50 text-emerald-300 text-[11px]"
            >
              <option value="بيع">نوع التعاقد: عملية بيع</option>
              <option value="شراء">نوع التعاقد: عملية شراء</option>
              <option value="تصنيع">نوع التعاقد: أمر تصنيع</option>
              <option value="استشارة">نوع التعاقد: استشارة هندسية</option>
            </select>
          )}
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-[#1A1610] border border-[#B48A3E]/30 flex flex-wrap justify-between items-center gap-3 text-xs">
        <div className="space-y-1">
          <p className="text-amber-200/80">
            قيمة الباقة الأساسية: <span className={dealClosed ? "line-through opacity-60" : "font-bold text-amber-50"}>{basePrice} {clientType === "pi" ? "Pi" : "ج.م"}</span>
          </p>
          <p className="text-sm font-bold text-[#D4AF37]">
            المستحق النهائي: <span className="text-lg text-emerald-400">{finalPrice} {clientType === "pi" ? "Pi" : "ج.م"}</span>
            {dealClosed && <span className="mr-2 text-xs text-emerald-300">(خصم 50% لتعاقد {dealType})</span>}
          </p>
        </div>

        <label className="flex items-center gap-2 bg-black/40 px-3 py-2 rounded-lg border border-[#B48A3E]/30">
          <input type="checkbox" checked={contractAccepted} onChange={(e) => setContractAccepted(e.target.checked)} className="accent-[#B48A3E]" />
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>موافق على بنود عقد العرض الإعلاني</span>
        </label>
      </div>
    </section>
  );
}

export default PaidAdsSection;