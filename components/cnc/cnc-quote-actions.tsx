"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCncStore } from "../../hooks/use-cnc-store";
import { WOOD_SPECS } from "../../lib/cnc/cnc-types";
import { generateCncGCode } from "../../lib/cnc/gcode-generator";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

export function CncQuoteActions() {
  const router = useRouter();
  const { selectedDesign, uploadedFileName, wood, bit, widthMm, heightMm, depthMm, quote } = useCncStore();
  const { isAuthenticated } = usePiAuth();
  const [simulated, setSimulated] = useState(false);

  const cfg = getPiMarketConfig();
  const designTitle = uploadedFileName || selectedDesign.titleAr;

  const formatCost = (piAmount: number) => {
    if (isAuthenticated) return `${piAmount} Pi`;
    return `$${Number((piAmount * cfg.internalNetworkRateUsd).toFixed(2))} USD`;
  };

  const handleDownloadGCode = () => {
    const code = generateCncGCode({ title: designTitle, widthMm, heightMm, depthMm, wood, bit });
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TAMCO_${designTitle.replace(/\s+/g, "_")}.nc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOrderWorkshop = () => {
    const params = new URLSearchParams({
      type: "cnc",
      title: designTitle,
      wood: WOOD_SPECS[wood]?.nameAr || wood,
      dims: `${widthMm} × ${heightMm} × ${depthMm} مم`,
      pricePi: String(quote.totalPricePi),
    });
    router.push(`/smart-contract?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-[#E6DCD3] shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-[#E6DCD3] pb-2">
        <h3 className="font-bold text-sm text-[#3D2414]">💰 ملخص التسعير ووقت الماكينة</h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900">
          ⏱️ {quote.estimatedMinutes} دقيقة تشغيل
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E6DCD3]">
          <p className="text-[11px] text-[#5C3A21]">المساحة</p>
          <p className="text-xs font-extrabold text-[#3D2414]">{quote.areaSqMeter} م²</p>
        </div>
        <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E6DCD3]">
          <p className="text-[11px] text-[#5C3A21]">تكلفة الماكينة</p>
          <p className="text-xs font-extrabold text-[#3D2414]" dir="ltr">{formatCost(quote.machineCostPi)}</p>
        </div>
        <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E6DCD3]">
          <p className="text-[11px] text-[#5C3A21]">ملف التصميم</p>
          <p className="text-xs font-extrabold text-[#3D2414]" dir="ltr">{formatCost(quote.designFilePricePi)}</p>
        </div>
        <div className="bg-[#065439]/10 p-2.5 rounded-xl border border-[#065439]/30">
          <p className="text-[11px] text-[#065439] font-bold">الإجمالي</p>
          <p className="text-sm font-extrabold text-[#065439]" dir="ltr">{formatCost(quote.totalPricePi)}</p>
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs font-bold text-[#3D2414] bg-amber-50 p-2.5 rounded-xl border border-amber-200 cursor-pointer">
        <input
          type="checkbox"
          checked={simulated}
          onChange={(e) => setSimulated(e.target.checked)}
          className="w-4 h-4 accent-[#065439]"
        />
        <span>تمت مراجعة المعاينة ثلاثية الأبعاد وعمق النزول قبل استخراج كود الماكينة</span>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={!simulated}
          onClick={handleDownloadGCode}
          className="py-3 px-4 rounded-xl font-bold text-xs transition bg-[#3D2414] text-white hover:bg-[#5C3A21] disabled:opacity-40 cursor-pointer"
        >
          📥 تحميل ملف G-Code (.nc) للماكينة
        </button>

        <button
          type="button"
          onClick={handleOrderWorkshop}
          className="py-3 px-4 rounded-xl font-bold text-xs transition bg-[#05C3A2] text-white hover:bg-[#049E8A] cursor-pointer"
        >
          🏭 إرسال أمر شغل لورشة CNC ({formatCost(quote.totalPricePi)})
        </button>
      </div>
    </div>
  );
}