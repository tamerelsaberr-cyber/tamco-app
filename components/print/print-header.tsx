"use client";

import React from "react";

interface PrintBrandHeaderProps {
  logoPath?: string;
}

export function PrintBrandHeader({ logoPath = "/logo.png" }: PrintBrandHeaderProps) {
  return (
    <div className="hidden print:block select-none">
      <style>{`
        @media print {
          @page { margin-top: 105px; margin-bottom: 24px; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      {/* Repeating Watermark on Every Printed Page */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none opacity-[0.07] z-0">
        <img src={logoPath} alt="TAMCO Watermark" className="w-[400px] h-auto object-contain" />
      </div>

      {/* Repeating Top Header on Every Printed Page */}
      <div className="fixed top-0 inset-x-0 z-50 bg-white/95 px-6 pt-3 pb-2.5 flex items-center justify-between border-b-2 border-[#3D2414]">
        <div className="flex items-center gap-3">
          <img
            src={logoPath}
            alt="TAMCO Logo"
            className="w-14 h-14 object-contain rounded-full border border-[#C88A4B]/40 bg-white p-0.5"
          />
          <div>
            <h1 className="text-base font-extrabold text-[#3D2414]">
              {"TAMCO Furniture & 3D Studio"}
            </h1>
            <p className="text-[10px] font-bold text-[#8C6D59]">
              {"\u0645\u0635\u0646\u0639 \u0648\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u062a\u0627\u0645\u0643\u0648 \u0644\u0644\u0623\u062b\u0627\u062b \u0648\u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0647\u0646\u062f\u0633\u064a"}
            </p>
          </div>
        </div>

        <div className="text-end text-[10px] text-[#3D2414] space-y-0.5 font-semibold">
          <div>{"\u0627\u0644\u0639\u0646\u0648\u0627\u0646: \u062f\u0645\u064a\u0627\u0637 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u0645\u0635\u0631"}</div>
          <div>{"\u0627\u0644\u0628\u0631\u064a\u062f \u0648\u0627\u0644\u0634\u0643\u0627\u0648\u0649: tamerelsaberr@gmail.com"}</div>
          <div>{"\u0647\u0627\u062a\u0641 / \u0648\u0627\u062a\u0633\u0627\u0628: 01002983878"}</div>
        </div>
      </div>
    </div>
  );
}
