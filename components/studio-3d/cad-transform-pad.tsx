"use client";

import React from "react";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Compass, FlipHorizontal, Crosshair, ArrowDownToLine } from "lucide-react";
import { WoodPart } from "./three-wood-viewport";

interface CadTransformPadProps {
  selectedPart: WoodPart | null;
  onTransform: (patch: Partial<WoodPart>) => void;
  onAddPart: (part: WoodPart) => void;
}

export function CadTransformPad({ selectedPart, onTransform, onAddPart }: CadTransformPadProps) {
  if (!selectedPart) {
    return (
      <p className="text-[10px] text-[#8C6D59] bg-[#FAF7F4] p-2 rounded border border-[#E6DCD3] text-center">
        انقر على قطعة في الشاشة لتفعيل الأسهم
      </p>
    );
  }

  const mirrorX = () => {
    onAddPart({ ...selectedPart, id: `mirror-${Date.now()}`, name: `${selectedPart.name} (معكوس)`, x: -selectedPart.x });
  };

  return (
    <div className="flex flex-col gap-2 text-[10px]">
      <div className="bg-[#FAF7F4] p-1.5 rounded-lg border border-[#E6DCD3]">
        <div className="grid grid-cols-3 gap-1 w-28 mx-auto mb-1.5">
          <div />
          <button type="button" onClick={() => onTransform({ z: selectedPart.z - 5 })} className="p-1 rounded bg-white hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] flex justify-center"><ArrowUp className="w-3 h-3" /></button>
          <div />
          <button type="button" onClick={() => onTransform({ x: selectedPart.x + 5 })} className="p-1 rounded bg-white hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] flex justify-center"><ArrowRight className="w-3 h-3" /></button>
          <button type="button" onClick={() => onTransform({ x: 0, z: 0 })} className="p-1 rounded bg-amber-100 text-[#3D2414] border border-[#D8C7B4] flex justify-center" title="توسيط"><Crosshair className="w-3 h-3" /></button>
          <button type="button" onClick={() => onTransform({ x: selectedPart.x - 5 })} className="p-1 rounded bg-white hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] flex justify-center"><ArrowLeft className="w-3 h-3" /></button>
          <div />
          <button type="button" onClick={() => onTransform({ z: selectedPart.z + 5 })} className="p-1 rounded bg-white hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] flex justify-center"><ArrowDown className="w-3 h-3" /></button>
          <div />
        </div>

        <div className="grid grid-cols-3 gap-1 pt-1 border-t border-[#E6DCD3]">
          <button type="button" onClick={() => onTransform({ y: selectedPart.y + 5 })} className="py-1 rounded bg-white border border-[#D8C7B4] font-bold flex items-center justify-center gap-0.5"><ArrowUp className="w-2.5 h-2.5 text-[#05C3A2]" /><span>رفع</span></button>
          <button type="button" onClick={() => onTransform({ y: Math.max(0, selectedPart.y - 5) })} className="py-1 rounded bg-white border border-[#D8C7B4] font-bold flex items-center justify-center gap-0.5"><ArrowDown className="w-2.5 h-2.5 text-[#C88A4B]" /><span>خفض</span></button>
          <button type="button" onClick={() => onTransform({ rotY: ((selectedPart.rotY || 0) + 45) % 360 })} className="py-1 rounded bg-white border border-[#D8C7B4] font-bold flex items-center justify-center gap-0.5"><Compass className="w-2.5 h-2.5 text-[#C88A4B]" /><span>45°</span></button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1">
        <button type="button" onClick={mirrorX} className="py-1 px-1 rounded bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-900 border border-emerald-200 font-bold flex items-center justify-center gap-1"><FlipHorizontal className="w-3 h-3" /><span>تناظر X</span></button>
        <button type="button" onClick={() => onTransform({ y: 0 })} className="py-1 px-1 rounded bg-amber-50 hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-amber-200 font-bold flex items-center justify-center gap-1"><ArrowDownToLine className="w-3 h-3" /><span>للأرض</span></button>
      </div>
    </div>
  );
}