"use client";

import React from "react";
import { Undo2, Redo2, Copy, Eye } from "lucide-react";

export type CameraPresetView = "perspective" | "top" | "front" | "side";

interface StudioCadToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  hasSelection: boolean;
  activeView: CameraPresetView;
  onUndo: () => void;
  onRedo: () => void;
  onDuplicate: () => void;
  onSelectView: (view: CameraPresetView) => void;
}

const VIEWS: { id: CameraPresetView; label: string }[] = [
  { id: "perspective", label: "منظور 3D" },
  { id: "top", label: "مسقط علوي" },
  { id: "front", label: "مسقط أمامي" },
  { id: "side", label: "مسقط جانبي" },
];

export function StudioCadToolbar({
  canUndo,
  canRedo,
  hasSelection,
  activeView,
  onUndo,
  onRedo,
  onDuplicate,
  onSelectView,
}: StudioCadToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl border border-[#E6DCD3] mb-3 shadow-xs">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-[#E6DCD3] text-[#3D2414] hover:border-[#C88A4B] disabled:opacity-40 transition"
        >
          <Undo2 className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>تراجع</span>
        </button>

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-[#E6DCD3] text-[#3D2414] hover:border-[#C88A4B] disabled:opacity-40 transition"
        >
          <Redo2 className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>إعادة</span>
        </button>

        <span className="text-[#E6DCD3] mx-1">|</span>

        <button
          type="button"
          onClick={onDuplicate}
          disabled={!hasSelection}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#FAF7F2] border border-[#D8C7B4] text-[#3D2414] hover:bg-[#3D2414] hover:text-white disabled:opacity-40 transition"
        >
          <Copy className="w-3.5 h-3.5 text-[#05C3A2]" />
          <span>تكرار القطعة</span>
        </button>
      </div>

      <div className="flex items-center gap-1 bg-[#FAF7F2] p-1 rounded-lg border border-[#E6DCD3]">
        <span className="text-[10px] font-bold text-[#6B5344] px-1.5 flex items-center gap-1">
          <Eye className="w-3 h-3 text-[#05C3A2]" />
          <span>المساقط:</span>
        </span>
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => onSelectView(v.id)}
            className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition ${
              activeView === v.id
                ? "bg-[#3D2414] text-amber-100 shadow-xs"
                : "text-[#6B5344] hover:text-[#3D2414]"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
