"use client";

import React from "react";
import { Plus, Layers, DoorOpen, Lightbulb, Sun, Camera, Sparkles } from "lucide-react";
import { WoodPart } from "./three-wood-viewport";
import { WOOD_PRESET_STARTERS } from "./wood-presets";
import { CameraPresetView } from "./studio-cad-toolbar";
import { SmartAddonsBar } from "./smart-addons-bar";

interface Props {
  parts: WoodPart[];
  selectedId: string | null;
  canUndo: boolean;
  canRedo: boolean;
  doorsOpen: boolean;
  setDoorsOpen: (val: boolean) => void;
  ledOn: boolean;
  setLedOn: (val: boolean) => void;
  exploded: boolean;
  setExploded: (val: boolean) => void;
  warmLight: boolean;
  setWarmLight: (val: boolean) => void;
  activeView: CameraPresetView;
  onSelectView: (v: CameraPresetView) => void;
  onLoadPreset: (parts: WoodPart[]) => void;
  onUndo: () => void;
  onRedo: () => void;
  onDuplicate: () => void;
  onAddNewPart: (type: WoodPart["partType"], label: string, dims: { w: number; h: number; d: number }) => void;
  onAddSmartPart: (part: WoodPart) => void;
  onTransformSelected: (patch: Partial<WoodPart>) => void;
}

export function WoodStudioRightTools(props: Props) {
  const takeShot = () => {
    const c = document.querySelector("canvas");
    if (!c) return;
    const a = document.createElement("a");
    a.download = `tamco-3d-${Date.now()}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  const views: { id: CameraPresetView; label: string }[] = [
    { id: "perspective", label: "3D" },
    { id: "top", label: "علوي" },
    { id: "front", label: "أمامي" },
    { id: "side", label: "جانبي" },
  ];

  return (
    <aside className="w-56 shrink-0 bg-white rounded-xl p-2 border border-[#E6DCD3] flex flex-col gap-2 overflow-y-auto h-full text-[10px]">
      <div className="grid grid-cols-4 gap-1 font-bold">
        {views.map((v) => (
          <button key={v.id} type="button" onClick={() => props.onSelectView(v.id)} className={`py-1 rounded border ${props.activeView === v.id ? "bg-[#3D2414] text-amber-100" : "bg-[#FAF7F4] text-[#3D2414] border-[#D8C7B4]"}`}>
            {v.label}
          </button>
        ))}
      </div>

      <div className="border-t border-[#E6DCD3] pt-1.5">
        <div className="font-bold text-[#3D2414] flex items-center gap-1 mb-1">
          <Sparkles className="w-3 h-3 text-[#C88A4B]" /><span>قوالب جاهزة</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {WOOD_PRESET_STARTERS.map((preset, idx) => (
            <button key={`${preset.label}-${idx}`} type="button" onClick={() => props.onLoadPreset(preset.parts)} className="font-bold px-1.5 py-0.5 rounded bg-[#FAF7F4] hover:bg-[#3D2414] hover:text-amber-100 text-[#3D2414] border border-[#D8C7B4]">
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E6DCD3] pt-1.5 grid grid-cols-2 gap-1 font-bold">
        <button type="button" onClick={() => props.setDoorsOpen(!props.doorsOpen)} className={`py-1 rounded flex items-center justify-center gap-1 border ${props.doorsOpen ? "bg-[#3D2414] text-amber-100" : "bg-[#FAF7F4] text-[#3D2414] border-[#D8C7B4]"}`}><DoorOpen className="w-3 h-3 text-[#05C3A2]" /><span>الضلف</span></button>
        <button type="button" onClick={() => props.setLedOn(!props.ledOn)} className={`py-1 rounded flex items-center justify-center gap-1 border ${props.ledOn ? "bg-amber-500 text-white" : "bg-[#FAF7F4] text-[#3D2414] border-[#D8C7B4]"}`}><Lightbulb className="w-3 h-3" /><span>LED</span></button>
        <button type="button" onClick={() => props.setExploded(!props.exploded)} className={`py-1 rounded flex items-center justify-center gap-1 border ${props.exploded ? "bg-[#3D2414] text-amber-100" : "bg-[#FAF7F4] text-[#3D2414] border-[#D8C7B4]"}`}><Layers className="w-3 h-3 text-[#05C3A2]" /><span>تفكيك</span></button>
        <button type="button" onClick={() => props.setWarmLight(!props.warmLight)} className="py-1 rounded flex items-center justify-center gap-1 bg-[#FAF7F4] text-[#3D2414] border border-[#D8C7B4]"><Sun className="w-3 h-3 text-[#C88A4B]" /><span>{props.warmLight ? "معرض" : "نهار"}</span></button>
        <button type="button" onClick={takeShot} className="col-span-2 py-1 rounded flex items-center justify-center gap-1 bg-emerald-700 text-white"><Camera className="w-3 h-3" /><span>صورة HD</span></button>
      </div>

      <div className="border-t border-[#E6DCD3] pt-1.5 grid grid-cols-2 gap-1 font-bold">
        <button type="button" onClick={() => props.onAddNewPart("panel", "لوح / قرصة", { w: 120, h: 4, d: 60 })} className="py-1 rounded bg-[#3D2414] text-amber-100 flex items-center justify-center gap-0.5"><Plus className="w-3 h-3 text-[#05C3A2]" /><span>لوح / قرصة</span></button>
        <button type="button" onClick={() => props.onAddNewPart("pillar", "قائم / رجل", { w: 8, h: 80, d: 8 })} className="py-1 rounded bg-[#3D2414] text-amber-100 flex items-center justify-center gap-0.5"><Plus className="w-3 h-3 text-[#05C3A2]" /><span>قائم / رجل</span></button>
        <button type="button" onClick={() => props.onAddNewPart("cabinet", "وحدة تخزين", { w: 90, h: 60, d: 45 })} className="py-1 rounded bg-[#3D2414] text-amber-100 flex items-center justify-center gap-0.5"><Plus className="w-3 h-3 text-[#05C3A2]" /><span>وحدة تخزين</span></button>
        <button type="button" onClick={() => props.onAddNewPart("cushion", "تنجيد قماش", { w: 140, h: 25, d: 75 })} className="py-1 rounded bg-emerald-800 text-white flex items-center justify-center gap-0.5"><Plus className="w-3 h-3" /><span>تنجيد</span></button>
      </div>

      <div className="border-t border-[#E6DCD3] pt-1.5">
        <SmartAddonsBar allParts={props.parts} selectedPart={props.parts.find((p) => p.id === props.selectedId) || null} canUndo={props.canUndo} canRedo={props.canRedo} onUndo={props.onUndo} onRedo={props.onRedo} onDuplicate={props.onDuplicate} onAddSmartPart={props.onAddSmartPart} onTransformSelected={props.onTransformSelected} />
      </div>
    </aside>
  );
}