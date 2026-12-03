"use client";

import React from "react";
import { WOOD_MATERIALS } from "./wood-materials-engine";
import { PAINT_FINISHES } from "./wood-finishes-catalog";

interface MaterialSwatchesBarProps {
  materialId: string;
  finishId: string;
  onChangeMaterial: (id: string) => void;
  onChangeFinish: (id: string) => void;
}

export function MaterialSwatchesBar({
  materialId,
  finishId,
  onChangeMaterial,
  onChangeFinish,
}: MaterialSwatchesBarProps) {
  return (
    <div className="space-y-2.5 pt-1">
      <div>
        <span className="text-[10px] font-bold text-[#8C6D59] block mb-1">
          {"\u0627\u062e\u062a\u0631 \u0646\u0648\u0639 \u0627\u0644\u062e\u0634\u0628 \u0623\u0648 \u0627\u0644\u0634\u0627\u0633\u064a\u0647:"}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {WOOD_MATERIALS.map((m) => {
            const active = m.id === materialId;
            return (
              <button
                key={m.id}
                type="button"
                title={m.label}
                onClick={() => onChangeMaterial(m.id)}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10px] font-bold transition ${
                  active
                    ? "border-[#05C3A2] bg-[#05C3A2]/10 text-[#3D2414] ring-1 ring-[#05C3A2]"
                    : "border-[#E6DCD3] bg-[#FAF7F2] text-[#6B5344] hover:border-[#C88A4B]"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${m.baseHex} 55%, ${m.grainHex} 100%)`,
                  }}
                />
                <span className="truncate max-w-[90px]">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="text-[10px] font-bold text-[#8C6D59] block mb-1">
          {"\u0627\u0644\u062a\u0634\u0637\u064a\u0628 \u0648\u0627\u0644\u0642\u0645\u0627\u0634 \u0627\u0644\u0646\u0647\u0627\u0626\u064a:"}
        </span>
        <div className="grid grid-cols-2 gap-1 max-h-28 overflow-y-auto pe-0.5">
          {PAINT_FINISHES.map((f) => {
            const active = f.id === finishId;
            return (
              <button
                key={f.id}
                type="button"
                title={f.label}
                onClick={() => onChangeFinish(f.id)}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10px] font-bold text-start transition ${
                  active
                    ? "border-[#05C3A2] bg-[#05C3A2]/10 text-[#3D2414]"
                    : "border-[#E6DCD3] bg-white text-[#6B5344] hover:border-[#C88A4B]"
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                  style={{ backgroundColor: f.tintHex || "#D4A373" }}
                />
                <span className="truncate">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
