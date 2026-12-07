"use client";

import { Box, Crown, Briefcase, Eye, PanelRight, PanelLeft } from "lucide-react";
import Link from "next/link";

interface StudioHeaderProps {
  isProActive: boolean;
  isCanvasOpen: boolean;
  setIsCanvasOpen: (val: boolean) => void;
  isDecoratorMode: boolean;
  setIsDecoratorMode: (val: boolean) => void;
  showRightSidebar: boolean;
  setShowRightSidebar: (val: boolean) => void;
  showLeftSidebar: boolean;
  setShowLeftSidebar: (val: boolean) => void;
}

export function StudioHeader({
  isProActive,
  isCanvasOpen,
  setIsCanvasOpen,
  isDecoratorMode,
  setIsDecoratorMode,
  showRightSidebar,
  setShowRightSidebar,
  showLeftSidebar,
  setShowLeftSidebar,
}: StudioHeaderProps) {
  return (
    <div className="bg-[#3D2414] text-white rounded-t-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#5C3A21]">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowRightSidebar(!showRightSidebar)}
          className="p-1.5 rounded-lg bg-[#5C3A21] hover:bg-[#C88A4B] text-amber-100 transition"
          title="إظهار/إخفاء الأدوات"
        >
          <PanelRight className="w-4 h-4" />
        </button>
        <Box className="w-5 h-5 text-[#C88A4B]" />
        <h2 className="text-sm md:text-base font-bold text-amber-50">
          TAMCO 3D & CAD Studio
        </h2>
        {isProActive && (
          <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
            <Crown className="w-3 h-3" /> PRO
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setIsCanvasOpen(!isCanvasOpen)}
          className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[#C88A4B] text-white"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{isCanvasOpen ? "Hide 3D" : "Show 3D"}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsDecoratorMode(!isDecoratorMode)}
          className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border transition ${
            isDecoratorMode
              ? "bg-emerald-700 text-white border-emerald-500"
              : "bg-[#5C3A21] text-amber-100 border-[#734A2B]"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>Designer Portal</span>
        </button>

        <Link
          href="/studio"
          className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#3D2414]"
        >
          ورشة التشكيل الكاملة ↗
        </Link>

        <button
          type="button"
          onClick={() => setShowLeftSidebar(!showLeftSidebar)}
          className="p-1.5 rounded-lg bg-[#5C3A21] hover:bg-[#C88A4B] text-amber-100 transition"
          title="إظهار/إخفاء الباقات"
        >
          <PanelLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}