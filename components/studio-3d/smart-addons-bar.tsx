"use client";

import React, { useState } from "react";
import {
  Plus,
  RotateCw,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Move3d,
  Maximize2,
  Minimize2,
  Undo2,
  Redo2,
  Copy,
  Share2,
  Check,
} from "lucide-react";
import { WoodPart } from "./three-wood-viewport";
import { NEXT_CACHE_REVALIDATED_TAGS_HEADER } from "next/dist/lib/constants";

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
  allParts,
  selectedPart,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onDuplicate,
  onAddSmartPart,
  onTransformSelected,
}: SmartAddonsBarProps) {
  const [copied, setCopied] = useState(false);

  const mainBody =
  allParts.find((p) => p.partType === "cabinet") ||
  (allParts.length > 0
    ? allParts.reduce((a, b) => (b.w * b.d > a.w * a.d ? b : a), allParts[0])
    : { w: 120, h: 180, d: 55, x: 0, y: 0, z: 0, materialId: "beech", finishId: "natural_matte" });

  const clampX = (nx: number, w: number) => {
    const limit = Math.max(0, (mainBody.w - w) / 2 - 2);
    return Math.max(mainBody.x - limit, Math.min(mainBody.x + limit, nx));
  };

  const clampY = (ny: number, h: number) => {
    const maxY = Math.max(4, mainBody.y + mainBody.h - h - 4);
    return Math.max(mainBody.y + 4, Math.min(maxY, ny));
  };

  const clampZ = (nz: number, d: number) => {
  const limit = Math.max(0, (mainBody.d - d) / 2 - 2);
    return Math.max(mainBody.z - limit, Math.min(mainBody.z + limit + 2, nz));
  };

  const addDrawer = () => {
    const dw = Math.max(35, Math.round(mainBody.w / 2) - 4);
    const dd = Math.max(30, mainBody.d - 6);
    onAddSmartPart({
      id: `drawer-${Date.now()}`,
      name: "\u062f\u0631\u062c \u0633\u062d\u0627\u0628",
      partType: "panel",
      w: dw,
      h: 20,
      d: dd,
      x: mainBody.x - Math.round(dw / 2) - 1,
      y: mainBody.y + 18,
      z: mainBody.z + 1,
      rotY: 0,
      materialId: mainBody.materialId,
      finishId: mainBody.finishId || "natural_matte",
    });
  };

  const addDivider = () =>
    onAddSmartPart({
      id: `div-${Date.now()}`,
      name: "\u0642\u0627\u0637\u0639 \u0631\u0623\u0633\u064a",
      partType: "pillar",
      w: 3,
      h: Math.max(20, mainBody.h - 10),
      d: Math.max(20, mainBody.d - 4),
      x: mainBody.x,
      y: mainBody.y + 8,
      z: mainBody.z,
      rotY: 0,
      materialId: mainBody.materialId,
      finishId: mainBody.finishId || "natural_matte",
    });

  const addShelf = () => {
    const sw = Math.max(30, Math.round(mainBody.w / 2) - 4);
    onAddSmartPart({
      id: `shelf-${Date.now()}`,
      name: "\u0631\u0641 \u0623\u0641\u0642\u064a",
      partType: "panel",
      w: sw,
      h: 3,
      d: Math.max(20, mainBody.d - 5),
      x: mainBody.x + Math.round(sw / 2) + 1,
      y: mainBody.y + Math.round(mainBody.h / 2),
      z: mainBody.z,
      rotY: 0,
      materialId: mainBody.materialId,
      finishId: mainBody.finishId || "natural_matte",
    });
  };

  const addDoor = () =>
    onAddSmartPart({
      id: `door-${Date.now()}`,
      name: "\u0636\u0644\u0641\u0629 \u062e\u0632\u0627\u0646\u0629",
      partType: "panel",
      w: Math.max(30, Math.round(mainBody.w / 2) - 2),
      h: Math.max(40, mainBody.h - 6),
      d: 3,
      x: mainBody.x,
      y: mainBody.y + 4,
      z: mainBody.z + Math.round(mainBody.d / 2) + 2,
      rotY: 0,
      materialId: mainBody.materialId,
      finishId: mainBody.finishId || "natural_matte",
    });

  const copySpecsToClipboard = () => {
    const lines = allParts.map((p, idx) => `${idx + 1}. ${p.name}: ${p.w}x${p.d}x${p.h} cm`);
    const text = `TAMCO 3D Studio Specs:\n${lines.join("\n")}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[11px] bg-white p-2 rounded-xl border border-[#E6DCD3]">
      <span className="font-bold text-[#3D2414] me-0.5">{"\u0625\u0636\u0627\u0641\u0627\u062a:"}</span>

      <button type="button" onClick={addDrawer} className="px-2 py-1 rounded-lg bg-[#05C3A2]/15 hover:bg-[#05C3A2]/25 text-[#065439] font-bold flex items-center gap-1 border border-[#05C3A2]/40">
        <Plus className="w-3 h-3" /><span>{"\u062f\u0631\u062c"}</span>
      </button>
      <button type="button" onClick={addDivider} className="px-2 py-1 rounded-lg bg-[#05C3A2]/15 hover:bg-[#05C3A2]/25 text-[#065439] font-bold flex items-center gap-1 border border-[#05C3A2]/40">
        <Plus className="w-3 h-3" /><span>{"\u0642\u0627\u0637\u0639"}</span>
      </button>
      <button type="button" onClick={addShelf} className="px-2 py-1 rounded-lg bg-[#05C3A2]/15 hover:bg-[#05C3A2]/25 text-[#065439] font-bold flex items-center gap-1 border border-[#05C3A2]/40">
        <Plus className="w-3 h-3" /><span>{"\u0631\u0641"}</span>
      </button>
      <button type="button" onClick={addDoor} className="px-2 py-1 rounded-lg bg-[#05C3A2]/15 hover:bg-[#05C3A2]/25 text-[#065439] font-bold flex items-center gap-1 border border-[#05C3A2]/40">
        <Plus className="w-3 h-3" /><span>{"\u0636\u0644\u0641\u0629"}</span>
      </button>

      <span className="text-[#D8C7B4]">|</span>

      <button type="button" disabled={!canUndo} onClick={onUndo} className="px-2 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#E6DCD3] disabled:opacity-40 text-[#3D2414] font-bold flex items-center gap-1 border border-[#D8C7B4]">
        <Undo2 className="w-3 h-3 text-[#C88A4B]" /><span>{"\u062a\u0631\u0627\u062c\u0639"}</span>
      </button>
      <button type="button" disabled={!canRedo} onClick={onRedo} className="px-2 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#E6DCD3] disabled:opacity-40 text-[#3D2414] font-bold flex items-center gap-1 border border-[#D8C7B4]">
        <Redo2 className="w-3 h-3 text-[#C88A4B]" /><span>{"\u0625\u0639\u0627\u062f\u0629"}</span>
      </button>

      {selectedPart && (
        <>
          <button type="button" onClick={onDuplicate} className="px-2 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#E6DCD3] text-[#3D2414] font-bold flex items-center gap-1 border border-[#D8C7B4]">
            <Copy className="w-3 h-3 text-[#05C3A2]" /><span>{"\u062a\u0643\u0631\u0627\u0631"}</span>
          </button>

          <span className="text-[#D8C7B4]">|</span>

          <button type="button" onClick={() => onTransformSelected({ x: clampX(mainBody.x + mainBody.w / 2, selectedPart.w) })} title="أقصى اليمين" className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><AlignRight className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => onTransformSelected({ x: mainBody.x, z: mainBody.z, rotY: 0 })} title="توسيط" className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><AlignCenter className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => onTransformSelected({ x: clampX(mainBody.x - mainBody.w / 2, selectedPart.w) })} title="أقصى اليسار" className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><AlignLeft className="w-3.5 h-3.5" /></button>

          <button type="button" onClick={() => onTransformSelected({ y: clampY(selectedPart.y + 12, selectedPart.h) })} className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><ArrowUp className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => onTransformSelected({ y: clampY(selectedPart.y - 12, selectedPart.h) })} className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><ArrowDown className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => onTransformSelected({ x: clampX(selectedPart.x + 12, selectedPart.w) })} className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><ArrowRight className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => onTransformSelected({ x: clampX(selectedPart.x - 12, selectedPart.w) })} className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4]"><ArrowLeft className="w-3.5 h-3.5" /></button>

          <button type="button" onClick={() => onTransformSelected({ z: clampZ(selectedPart.z + 8, selectedPart.d) })} className="px-1.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] font-bold flex items-center gap-0.5"><Move3d className="w-3 h-3" /><span>{"+Z"}</span></button>
          <button type="button" onClick={() => onTransformSelected({ z: clampZ(selectedPart.z - 8, selectedPart.d) })} className="px-1.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] font-bold"><span>{"-Z"}</span></button>

          <button type="button" onClick={() => onTransformSelected({ w: Math.min(mainBody.w - 4, selectedPart.w + 10), d: Math.min(mainBody.d - 2, selectedPart.d + 5) })} className="px-1.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] font-bold flex items-center gap-0.5"><Maximize2 className="w-3 h-3" /><span>{"+10"}</span></button>
          <button type="button" onClick={() => onTransformSelected({ w: Math.max(10, selectedPart.w - 10), d: Math.max(10, selectedPart.d - 5) })} className="px-1.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#3D2414] hover:text-white border border-[#D8C7B4] font-bold flex items-center gap-0.5"><Minimize2 className="w-3 h-3" /><span>{"-10"}</span></button>
          <button type="button" onClick={() => onTransformSelected({ rotY: (selectedPart.rotY + 45) % 360 })} className="px-2 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#E6DCD3] text-[#3D2414] font-bold flex items-center gap-1 border border-[#D8C7B4]">
            <RotateCw className="w-3 h-3 text-[#C88A4B]" /><span>{"45°"}</span>
          </button>
        </>
      )}

      <button type="button" onClick={copySpecsToClipboard} className="ms-auto px-2.5 py-1 rounded-lg bg-[#3D2414] text-amber-100 font-bold flex items-center gap-1">
        {copied ? <Check className="w-3 h-3 text-[#05C3A2]" /> : <Share2 className="w-3 h-3 text-[#C88A4B]" />}
        <span>{copied ? "\u062a\u0645 \u0627\u0644\u0646\u0633\u062e" : "\u0646\u0633\u062e \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062a"}</span>
      </button>
    </div>
  );
}
