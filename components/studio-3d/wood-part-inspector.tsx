"use client";

import React from "react";
import { Trash2, ShieldCheck, Printer } from "lucide-react";
import { WoodPart } from "./three-wood-viewport";
import { MaterialSwatchesBar } from "./material-swatches-bar";
import { printCleanCutList } from "../print/cut-list-printer";

interface WoodPartInspectorProps {
  parts: WoodPart[];
  selectedId: string | null;
  totalVolumeM3: number;
  estimatedPi: number;
  onSelect: (id: string) => void;
  onUpdate: (patch: Partial<WoodPart>) => void;
  onRemove: () => void;
  onApprove: () => void;
}

export function WoodPartInspector({
  parts,
  selectedId,
  totalVolumeM3,
  estimatedPi,
  onSelect,
  onUpdate,
  onRemove,
  onApprove,
}: WoodPartInspectorProps) {
  const selectedPart = parts.find((p) => p.id === selectedId) || null;
  const totalAreaM2 = parts.reduce((acc, p) => acc + (p.w / 100) * (p.d / 100), 0);
  const estimatedSheets = Math.max(1, Math.ceil((totalAreaM2 * 1.15) / 2.9768));

  return (
    <div className="lg:col-span-4 bg-white rounded-2xl p-3 border border-[#E6DCD3] flex flex-col justify-between text-xs">
      <div>
        <div className="font-bold text-[#3D2414] mb-2">
          {"\u0623\u062c\u0632\u0627\u0621 \u0627\u0644\u062a\u0635\u0645\u064a\u0645"} ({parts.length})
        </div>

        <div className="flex flex-wrap gap-1 mb-3 max-h-20 overflow-y-auto">
          {parts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                p.id === selectedId
                  ? "bg-[#05C3A2] text-white border-[#05C3A2]"
                  : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {selectedPart && (
          <div className="space-y-2 border-t border-[#E6DCD3] pt-2.5">
            <div className="grid grid-cols-3 gap-1.5">
              <div>
                <label className="text-[10px] text-[#8C6D59] block">{"\u0627\u0644\u0639\u0631\u0636 (W)"}</label>
                <input
                  type="number"
                  value={selectedPart.w}
                  onChange={(e) => onUpdate({ w: Number(e.target.value) })}
                  className="w-full border border-[#E6DCD3] rounded px-1.5 py-1 text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#8C6D59] block">{"\u0627\u0644\u0633\u0645\u0643/\u0627\u0631\u062a\u0641\u0627\u0639"}</label>
                <input
                  type="number"
                  value={selectedPart.h}
                  onChange={(e) => onUpdate({ h: Number(e.target.value) })}
                  className="w-full border border-[#E6DCD3] rounded px-1.5 py-1 text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#8C6D59] block">{"\u0627\u0644\u0639\u0645\u0642 (D)"}</label>
                <input
                  type="number"
                  value={selectedPart.d}
                  onChange={(e) => onUpdate({ d: Number(e.target.value) })}
                  className="w-full border border-[#E6DCD3] rounded px-1.5 py-1 text-xs font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <div>
                <label className="text-[10px] text-[#8C6D59] block">{"\u0645\u0648\u0636\u0639 X"}</label>
                <input
                  type="number"
                  value={selectedPart.x}
                  onChange={(e) => onUpdate({ x: Number(e.target.value) })}
                  className="w-full border border-[#E6DCD3] rounded px-1.5 py-1 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#8C6D59] block">{"\u0627\u0631\u062a\u0641\u0627\u0639 Y"}</label>
                <input
                  type="number"
                  value={selectedPart.y}
                  onChange={(e) => onUpdate({ y: Number(e.target.value) })}
                  className="w-full border border-[#E6DCD3] rounded px-1.5 py-1 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#8C6D59] block">{"\u0639\u0645\u0642 Z"}</label>
                <input
                  type="number"
                  value={selectedPart.z}
                  onChange={(e) => onUpdate({ z: Number(e.target.value) })}
                  className="w-full border border-[#E6DCD3] rounded px-1.5 py-1 text-xs"
                />
              </div>
            </div>

            <MaterialSwatchesBar
              materialId={selectedPart.materialId}
              finishId={selectedPart.finishId || "natural_matte"}
              onChangeMaterial={(materialId) => onUpdate({ materialId })}
              onChangeFinish={(finishId) => onUpdate({ finishId })}
            />
<div>
           <label className="text-[10px] text-[#8C6D59] block mb-0.5">
             {"\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u0647\u0646\u062f\u0633\u064a \u0644\u0644\u0642\u0637\u0639\u0629"}
           </label>
           <select
             value={selectedPart.shape || "rect"}
             onChange={(e) => onUpdate({ shape: e.target.value as WoodPart["shape"] })}
             className="w-full border border-[#E6DCD3] rounded px-2 py-1 text-xs font-bold bg-[#FAF7F2] text-[#3D2414]"
           >
             <option value="rect">{"\u0645\u0633\u062a\u0637\u064a\u0644 \u0642\u064a\u0627\u0633\u064a (Rect)"}</option>
             <option value="oval">{"\u062f\u0627\u0626\u0631\u064a / \u0628\u064a\u0636\u0627\u0648\u064a (Oval)"}</option>
             <option value="arch">{"\u0645\u0642\u0648\u0651\u0633 \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 (Arch)"}</option>
             <option value="rounded">{"\u062d\u0648\u0627\u0641 \u062f\u0627\u0626\u0631\u064a\u0629 \u0646\u0627\u0639\u0645\u0629 (Rounded)"}</option>
             <option value="bevel">{"\u0645\u0634\u0637\u0648\u0641 \u0627\u0644\u062d\u0648\u0627\u0641 (Bevel)"}</option>
             <option value="round_leg">{"\u0631\u062c\u0644 \u0627\u0633\u0637\u0648\u0627\u0646\u064a\u0629 \u062f\u0627\u0626\u0631\u064a\u0629"}</option>
             <option value="tapered_leg">{"\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 \u0645\u0648\u062f\u0631\u0646 (Tapered)"}</option>
             <option value="turned_leg">{"\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u0629 \u0643\u0644\u0627\u0633\u064a\u0643 (Turned)"}</option>
           </select>
         </div>
            <button
              type="button"
              onClick={onRemove}
              className="w-full py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[11px] flex items-center justify-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{"\u062d\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u062c\u0632\u0621"}</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E6DCD3] space-y-2">
        <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#E6DCD3] text-[11px] space-y-0.5">
          <div className="flex justify-between text-[#6B5344]">
            <span>{"\u062d\u062c\u0645 \u0627\u0644\u062e\u0634\u0628 \u0627\u0644\u0645\u0642\u062f\u0631:"}</span>
            <span className="font-bold">{totalVolumeM3.toFixed(3)} m³</span>
          </div>
          <div className="flex justify-between text-[#6B5344]">
            <span>{"\u0623\u0644\u0648\u0627\u062d \u0627\u0644\u062a\u0642\u0637\u064a\u0639 (122\u00d7244 + 15% \u0647\u0627\u0644\u0643):"}</span>
            <span className="font-bold">{estimatedSheets} {"\u0644\u0648\u062d"}</span>
          </div>
          <div className="flex justify-between font-extrabold text-[#065439] pt-0.5 border-t border-[#E6DCD3]">
            <span>{"\u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u062a\u0635\u0646\u064a\u0639 (Pi):"}</span>
            <span>{estimatedPi} Pi</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onApprove}
          className="w-full py-2 rounded-xl bg-[#05C3A2] hover:bg-[#049E8A] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{"\u0627\u0639\u062a\u0645\u0627\u062f \u0644\u0644\u062a\u0635\u0646\u064a\u0639 \u0628\u0627\u0644\u0639\u0642\u062f \u0627\u0644\u0630\u0643\u064a"}</span>
        </button>

        <button
          type="button"
          onClick={() => printCleanCutList(parts, totalVolumeM3, estimatedSheets, estimatedPi)}
          className="w-full py-1.5 rounded-xl bg-[#3D2414] text-amber-100 font-bold text-[11px] flex items-center justify-center gap-1"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{"\u0637\u0628\u0627\u0639\u0629 \u0643\u0634\u0641 \u062a\u0642\u0637\u064a\u0639 \u0648\u0631\u0634 \u062f\u0645\u064a\u0627\u0637"}</span>
        </button>
      </div>
    </div>
  );
}
