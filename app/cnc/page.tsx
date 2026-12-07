"use client";

import React from "react";
import Link from "next/link";
import { INITIAL_CNC_DESIGNS } from "../../lib/cnc/cnc-types";
import { useCncStore } from "../../hooks/use-cnc-store";
import { CncViewer } from "../../components/cnc/cnc-viewer";
import { CncControlsPanel } from "../../components/cnc/cnc-controls-panel";
import { CncQuoteActions } from "../../components/cnc/cnc-quote-actions";
import { CncSubscriptionPlans } from "../../components/cnc/cnc-subscri-ption-plans";
export default function CncStudioPage() {
  const { selectedDesign, selectDesign } = useCncStore();

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#5C3A21] pb-16">
      {/* شريط علوي */}
      <header className="bg-white border-b border-[#D8C7B4] px-4 py-3 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-[#3D2414]">
              🪚 استوديو تامكو للتصميم والحفر الرقمي (CNC & 3D Scan)
            </h1>
            <p className="text-[11px] text-[#5C3A21]">
              تصميم الأويمة • معالجة السكانر 3D • توليد G-Code • التنفيذ بورش دمياط
            </p>
          </div>
          <Link
            href="/"
            className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#D8C7B4] text-xs font-bold text-[#3D2414] hover:bg-[#E6DCD3] transition"
          >
            العودة للرئيسية ←
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 space-y-6">
        {/* مكتبة التصاميم السريعة */}
        <section className="bg-white rounded-2xl p-4 border border-[#E6DCD3] shadow-sm">
          <h2 className="font-bold text-sm text-[#3D2414] mb-3">📚 اختر من مكتبة تصاميم تامكو الجاهزة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {INITIAL_CNC_DESIGNS.map((item) => {
              const isSelected = selectedDesign.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectDesign(item)}
                  className={`p-3 rounded-xl border text-right transition cursor-pointer ${
                    isSelected
                      ? "border-[#05C3A2] bg-[#05C3A2]/10"
                      : "border-[#E6DCD3] bg-[#FAF7F2] hover:bg-white"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#3D2414] text-white">
                      {item.fileFormat}
                    </span>
                    <span className="text-xs font-extrabold text-[#065439]">{item.basePricePi} Pi</span>
                  </div>
                  <p className="font-bold text-xs text-[#3D2414]">{item.titleAr}</p>
                  <p className="text-[11px] text-[#5C3A21] mt-1">
                    {item.widthMm} × {item.heightMm} مم • عمق {item.recommendedDepthMm} مم
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* منطقة العرض ثلاثي الأبعاد ولوحة التحكم */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
            <CncViewer />
            <CncQuoteActions />
          </div>
          <div className="lg:col-span-5">
            <CncControlsPanel />
          </div>
        </div>
      </main>
    </div>
  );
}