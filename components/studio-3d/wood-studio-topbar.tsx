"use client";

import React from "react";
import { Sparkles, PanelRight, PanelLeft } from "lucide-react";

interface WoodStudioTopbarProps {
  designTitle: string;
  setDesignTitle: (val: string) => void;
  isDecoratorMode: boolean;
  showRightTools: boolean;
  setShowRightTools: (val: boolean) => void;
  showLeftInspector: boolean;
  setShowLeftInspector: (val: boolean) => void;
}

export function WoodStudioTopbar({
  designTitle,
  setDesignTitle,
  isDecoratorMode,
  showRightTools,
  setShowRightTools,
  showLeftInspector,
  setShowLeftInspector,
}: WoodStudioTopbarProps) {
  return (
    <header className="h-11 bg-[#3D2414] text-white px-3 flex items-center justify-between gap-2 border-b border-[#5C3A21] shrink-0">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowRightTools(!showRightTools)}
          className="p-1.5 rounded-lg bg-[#5C3A21] hover:bg-[#C88A4B] text-amber-100 transition"
          title="إظهار/إخفاء أدوات الإضافة"
        >
          <PanelRight className="w-4 h-4" />
        </button>

        <Sparkles className="w-4 h-4 text-[#C88A4B]" />
        <input
          type="text"
          value={designTitle}
          onChange={(e) => setDesignTitle(e.target.value)}
          className="font-bold text-xs text-[#3D2414] bg-amber-50 rounded-md px-2.5 py-1 w-52 focus:outline-none"
        />
        {isDecoratorMode && (
          <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
            CAD PRO
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => setShowLeftInspector(!showLeftInspector)}
        className="p-1.5 rounded-lg bg-[#5C3A21] hover:bg-[#C88A4B] text-amber-100 transition flex items-center gap-1 text-[11px] font-bold"
        title="إظهار/إخفاء قائمة الأجزاء"
      >
        <span>الأجزاء والقياسات</span>
        <PanelLeft className="w-4 h-4" />
      </button>
    </header>
  );
}