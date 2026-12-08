"use client";

import React from "react";
import { CheckCircle2, X, RotateCcw } from "lucide-react";
import { STUDIO_AR } from "./studio-i18n";

interface CameraControlsBarProps {
  measuredLength: number;
  setMeasuredLength: (val: number) => void;
  measuredWidth: number;
  setMeasuredWidth: (val: number) => void;
  hasPoints: boolean;
  onResetPoints: () => void;
  onStop: () => void;
  onCapture: () => void;
  isScanning: boolean;
}

export function CameraControlsBar({
  measuredLength,
  setMeasuredLength,
  measuredWidth,
  setMeasuredWidth,
  hasPoints,
  onResetPoints,
  onStop,
  onCapture,
  isScanning,
}: CameraControlsBarProps) {
  return (
    <div className="relative z-30 p-2 bg-[#1E1916] flex flex-wrap items-center justify-between gap-2 text-xs">
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-1 text-amber-100">
          <span>الطول:</span>
          <input
            type="number"
            value={measuredLength}
            onChange={(e) => setMeasuredLength(Number(e.target.value) || 300)}
            className="w-16 bg-black/50 border border-white/20 rounded px-1.5 py-0.5 text-center font-bold text-[#05C3A2]"
          />
          <span>سم</span>
        </label>

        <label className="flex items-center gap-1 text-amber-100">
          <span>العرض:</span>
          <input
            type="number"
            value={measuredWidth}
            onChange={(e) => setMeasuredWidth(Number(e.target.value) || 300)}
            className="w-16 bg-black/50 border border-white/20 rounded px-1.5 py-0.5 text-center font-bold text-[#05C3A2]"
          />
          <span>سم</span>
        </label>

        {hasPoints && (
          <button
            type="button"
            onClick={onResetPoints}
            className="p-1 rounded bg-white/10 text-amber-200 hover:bg-white/20"
            title="إعادة تحديد النقاط"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onStop}
          className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>{STUDIO_AR.cancel}</span>
        </button>

        <button
          type="button"
          onClick={onCapture}
          disabled={isScanning}
          className="px-3 py-1.5 rounded-lg bg-[#05C3A2] hover:bg-[#04a88b] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isScanning ? STUDIO_AR.scanning : "تطبيق المقاسات على الغرفة"}</span>
        </button>
      </div>
    </div>
  );
}