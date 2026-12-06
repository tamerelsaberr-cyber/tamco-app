"use client";

import React from "react";
import Link from "next/link";
import { LogOut, Sparkles, LayoutGrid, Compass } from "lucide-react";

interface StudioTopBarProps {
  activeTab: "wood" | "room";
  setActiveTab: (tab: "wood" | "room") => void;
  isDecoratorMode: boolean;
  setIsDecoratorMode: (val: boolean) => void;
}

export function StudioTopBar({
  activeTab,
  setActiveTab,
  isDecoratorMode,
  setIsDecoratorMode,
}: StudioTopBarProps) {
  return (
    <header className="h-12 shrink-0 bg-[#2B1D14] text-white px-3 border-b border-[#C88A4B]/30 shadow-md flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <Link
          href="/"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-extrabold shadow-sm transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>خروج للرئيسية</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-[#05C3A2]" />
          <h1 className="text-xs sm:text-sm font-extrabold text-amber-200">
            استوديو تامكو الهندسي 3D
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setActiveTab("room")}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
            activeTab === "room"
              ? "bg-[#C88A4B] text-white shadow"
              : "bg-white/10 text-amber-100 hover:bg-white/20"
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>توزيع غرفة كاملة 3D</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("wood")}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
            activeTab === "wood"
              ? "bg-[#05C3A2] text-white shadow"
              : "bg-white/10 text-amber-100 hover:bg-white/20"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>تشكيل منتج خشبي حر</span>
        </button>

        <button
          type="button"
          onClick={() => setIsDecoratorMode(!isDecoratorMode)}
          className={`hidden md:block px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
            isDecoratorMode
              ? "bg-emerald-700 border-emerald-400 text-white"
              : "border-white/20 text-white/80 hover:bg-white/10"
          }`}
        >
          {isDecoratorMode ? "وضع المهندس مفعّل" : "بوابة مهندسي الديكور"}
        </button>
      </div>
    </header>
  );
}