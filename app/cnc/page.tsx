"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { INITIAL_CNC_DESIGNS, CncCategory, WOOD_SPECS } from "../../lib/cnc/cnc-types";
import { useCncStore } from "../../hooks/use-cnc-store";
import { CncViewer } from "../../components/cnc/cnc-viewer";
import { CncControlsPanel } from "../../components/cnc/cnc-controls-panel";
import { CncQuoteActions } from "../../components/cnc/cnc-quote-actions";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

const TABS: { id: CncCategory; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "damietta-oyma", label: "أويمة" },
  { id: "islamic", label: "أرابيسك" },
  { id: "modern", label: "مودرن" },
  { id: "doors", label: "أبواب" },
  { id: "classic", label: "كلاسيك" },
  { id: "headboards", label: "سراير" },
];

export default function CncStudioPage() {
  const router = useRouter();
  const { selectedDesign, selectDesign, wood,quote, widthMm, heightMm, depthMm } = useCncStore();
  const { isAuthenticated } = usePiAuth();
  const [cat, setCat] = useState<CncCategory>("all");

  const cfg = getPiMarketConfig();
  const formatPrice = (pi: number) =>
    isAuthenticated ? `${pi} Pi` : `$${(pi * cfg.internalNetworkRateUsd).toFixed(2)} USD`;

  const designs =
    cat === "all" ? INITIAL_CNC_DESIGNS : INITIAL_CNC_DESIGNS.filter((d) => d.category === cat);

  const openContract = () => {
    const params = new URLSearchParams({
      type: "cnc",
      title: selectedDesign.titleAr,
      wood: WOOD_SPECS[wood]?.nameAr || wood,
      dims: `${widthMm} × ${heightMm} × ${depthMm} مم`,
      pricePi: String(selectedDesign.basePricePi),
    });
    router.push(`/smart-contract?${params.toString()}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F9F6F0] text-[#5C3A21] pb-12">
      <header className="bg-white border-b border-[#D8C7B4] px-4 py-2.5 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-sm sm:text-base font-extrabold text-[#3D2414]">
              🪚 استوديو تامكو للتصميم والحفر الرقمي (CNC & 3D Scan)
            </h1>
            <p className="text-[11px] text-[#6B5344]">
              {isAuthenticated ? "🟣 عضو شبكة Pi (عملة Pi)" : "💵 عميل خارجي (السعر العالمي بالدولار USD)"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openContract}
              className="px-3.5 py-1.5 rounded-xl bg-[#05C3A2] hover:bg-[#049E8A] text-white text-xs font-extrabold cursor-pointer"
            >
              📜 فتح العقد الذكي وإرسال أمر الشغل
            </button>
            <Link
              href="/"
              className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#D8C7B4] text-xs font-bold text-[#3D2414]"
            >
              الرئيسية ←
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-3 sm:px-5 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-4">
          <CncViewer />
          <CncQuoteActions />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <section className="bg-white rounded-2xl p-3.5 border border-[#E6DCD3] shadow-sm">
            <h2 className="font-extrabold text-xs text-[#3D2414] mb-2">
              📚 مكتبة تصاميم تامكو ({designs.length} تصميم)
            </h2>

            <div className="flex flex-wrap gap-1 mb-2.5">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCat(t.id)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                    cat === t.id ? "bg-[#3D2414] text-white" : "bg-[#FAF7F2] text-[#5C3A21]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-1">
              {designs.map((item) => {
                const active = selectedDesign.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectDesign(item)}
                    className={`p-2 rounded-xl border text-right cursor-pointer ${
                      active ? "border-[#05C3A2] bg-[#05C3A2]/10" : "border-[#E6DCD3] bg-[#FAF7F2]"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-bold px-1.5 rounded bg-[#3D2414] text-white">
                        {item.fileFormat}
                      </span>
                      <span className="text-[10px] font-extrabold text-[#065439]" dir="ltr">
                        {formatPrice(item.basePricePi)}
                      </span>
                    </div>
                    <p className="font-bold text-[11px] text-[#3D2414] line-clamp-1">{item.titleAr}</p>
                    <p className="text-[9px] text-[#6B5344]">{item.widthMm}×{item.heightMm} مم</p>
                  </button>
                );
              })}
            </div>
          </section>

          <CncControlsPanel />
        </div>
      </main>
    </div>
  );
}