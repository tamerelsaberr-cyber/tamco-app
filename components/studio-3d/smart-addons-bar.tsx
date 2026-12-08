"use client";

import React from "react";
import { Plus, RotateCcw, RotateCw, Copy } from "lucide-react";
import { WoodPart } from "./three-wood-viewport";
import { CadTransformPad } from "./cad-transform-pad";

interface SmartAddonsBarProps {
  allParts: WoodPart[];
  selectedPart: WoodPart | null;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onDuplicate: () => void;
  onAddSmartPart: (part: WoodPart) => void;
  onTransformSelected: (patch: Partial<WoodPart>) => void;
}

export function SmartAddonsBar({
  selectedPart,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onDuplicate,
  onAddSmartPart,
  onTransformSelected,
}: SmartAddonsBarProps) {
  const addAddon = (name: string, w: number, h: number, d: number, yOffset = 20) => {
    onAddSmartPart({
      id: `addon-${Date.now()}`,
      name,
      partType: "panel",
      w, h, d,
      x: selectedPart ? selectedPart.x : 0,
      y: selectedPart ? selectedPart.y + yOffset : yOffset,
      z: selectedPart ? selectedPart.z : 0,
      rotY: 0,
      materialId: selectedPart?.materialId || "beech",
      finishId: selectedPart?.finishId || "natural_matte",
    });
  };

  return (
    <div className="flex flex-col gap-2 text-[10px]">
      <div className="grid grid-cols-3 gap-1">
        <button type="button" onClick={() => addAddon("درج", 50, 15, 45, 10)} className="py-1 rounded bg-[#FAF7F4] hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-[#D8C7B4] font-bold flex items-center justify-center gap-0.5"><Plus className="w-3 h-3 text-[#05C3A2]" /><span>درج</span></button>
        <button type="button" onClick={() => addAddon("قاطع", 60, 2, 40, 25)} className="py-1 rounded bg-[#FAF7F4] hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-[#D8C7B4] font-bold flex items-center justify-center gap-0.5"><Plus className="w-3 h-3 text-[#05C3A2]" /><span>قاطع</span></button>
        <button type="button" onClick={() => addAddon("ضلفة", 45, 70, 2, 0)} className="py-1 rounded bg-[#FAF7F4] hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-[#D8C7B4] font-bold flex items-center justify-center gap-0.5"><Plus className="w-3 h-3 text-[#05C3A2]" /><span>ضلفة</span></button>
      </div>

      <CadTransformPad
        selectedPart={selectedPart}
        onTransform={onTransformSelected}
        onAddPart={onAddSmartPart}
      />

      <div className="flex gap-1 pt-1 border-t border-[#E6DCD3]">
        <button type="button" onClick={onDuplicate} disabled={!selectedPart} className="flex-1 py-1 rounded bg-[#3D2414] text-amber-100 disabled:opacity-40 font-bold flex items-center justify-center gap-1"><Copy className="w-3 h-3 text-[#05C3A2]" /><span>تكرار</span></button>
        <button type="button" onClick={onUndo} disabled={!canUndo} className="px-2 py-1 rounded bg-white border border-[#D8C7B4] disabled:opacity-40"><RotateCcw className="w-3 h-3" /></button>
        <button type="button" onClick={onRedo} disabled={!canRedo} className="px-2 py-1 rounded bg-white border border-[#D8C7B4] disabled:opacity-40"><RotateCw className="w-3 h-3" /></button>
      </div>
    </div>
  );
}