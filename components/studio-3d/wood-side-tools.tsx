"use client";

import React from "react";
import { Plus, Layers, Sparkles } from "lucide-react";
import { WOOD_PRESET_STARTERS } from "./wood-presets";
import { WoodPart } from "./three-wood-viewport";

interface WoodSideToolsProps {
  designTitle: string;
  setDesignTitle: (val: string) => void;
  onLoadPreset: (parts: WoodPart[]) => void;
  onAddNewPart: (
    type: WoodPart["partType"],
    label: string,
    dims: { w: number; h: number; d: number }
  ) => void;
}

export function WoodSideTools({
  designTitle,
  setDesignTitle,
  onLoadPreset,
  onAddNewPart,
}: WoodSideToolsProps) {
  return (
    <aside className="p-2.5 bg-[#FAF7F2] border-l border-[#E6DCD3] flex flex-col gap-3 text-xs h-full overflow-y-auto">
      <div>
        <label className="block text-[10px] font-bold text-[#6B5344] mb-1">
          اسم التصميم
        </label>
        <input
          type="text"
          value={designTitle}
          onChange={(e) => setDesignTitle(e.target.value)}
          className="w-full font-bold text-[11px] text-[#3D2414] bg-white border border-[#D8C7B4] rounded-lg px-2 py-1"
        />
      </div>

      <div>
        <div className="font-bold text-[11px] text-[#3D2414] flex items-center gap-1 mb-1.5">
          <Layers className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>إضافة عنصر</span>
        </div>
        <div className="grid grid-cols-1 gap-1.5">
          <button
            type="button"
            onClick={() => onAddNewPart("panel", "لوح / قرصة خشب", { w: 120, h: 4, d: 60 })}
            className="px-2 py-1.5 rounded-lg bg-[#3D2414] hover:bg-[#52321D] text-amber-100 text-[11px] font-bold flex items-center gap-1.5 transition"
          >
            <Plus className="w-3 h-3 text-[#05C3A2] shrink-0" />
            <span>لوح / قرصة خشب</span>
          </button>
          <button
            type="button"
            onClick={() => onAddNewPart("pillar", "قائم / رجل خشب", { w: 8, h: 80, d: 8 })}
            className="px-2 py-1.5 rounded-lg bg-[#3D2414] hover:bg-[#52321D] text-amber-100 text-[11px] font-bold flex items-center gap-1.5 transition"
          >
            <Plus className="w-3 h-3 text-[#05C3A2] shrink-0" />
            <span>قائم / رجل خشب</span>
          </button>
          <button
            type="button"
            onClick={() => onAddNewPart("cabinet", "وحدة تخزين / ضلفة", { w: 90, h: 60, d: 45 })}
            className="px-2 py-1.5 rounded-lg bg-[#3D2414] hover:bg-[#52321D] text-amber-100 text-[11px] font-bold flex items-center gap-1.5 transition"
          >
            <Plus className="w-3 h-3 text-[#05C3A2] shrink-0" />
            <span>وحدة تخزين / ضلفة</span>
          </button>
          <button
            type="button"
            onClick={() => onAddNewPart("cushion", "شاسيه منجّد", { w: 140, h: 25, d: 75 })}
            className="px-2 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1.5 transition"
          >
            <Plus className="w-3 h-3 shrink-0" />
            <span>تنجيد قماش</span>
          </button>
        </div>
      </div>

      <div>
        <div className="font-bold text-[11px] text-[#3D2414] flex items-center gap-1 mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>نماذج جاهزة</span>
        </div>
        <div className="grid grid-cols-1 gap-1">
          {WOOD_PRESET_STARTERS.map((preset, idx) => (
            <button
              key={`${preset.label}-${idx}`}
              type="button"
              onClick={() => onLoadPreset(preset.parts)}
              className="text-right text-[11px] font-bold px-2 py-1.5 rounded-lg bg-white hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-[#D8C7B4] transition truncate"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}