"use client";

import React, { useState } from "react";
import { Plus, Sparkles, Layers } from "lucide-react";
import { ThreeWoodViewport, WoodPart } from "./three-wood-viewport";
import { WOOD_MATERIALS } from "./wood-materials-engine";
import { PAINT_FINISHES } from "./wood-finishes-catalog";
import { WOOD_PRESET_STARTERS } from "./wood-presets";
import { WoodPartInspector } from "./wood-part-inspector";
import { StudioCadToolbar, CameraPresetView } from "./studio-cad-toolbar";
import { SmartAddonsBar } from "./smart-addons-bar";
interface WoodBuilderStudioProps {
  isDecoratorMode?: boolean;
  onApproveForSmartContract?: (summary: string, totalPrice: number) => void;
}

export function WoodBuilderStudio({
  isDecoratorMode = false,
  onApproveForSmartContract,
}: WoodBuilderStudioProps) {
  const [designTitle, setDesignTitle] = useState("تصميم خشبي خاص للعقد الذكي");
  const [history, setHistory] = useState<WoodPart[][]>([WOOD_PRESET_STARTERS[0].parts]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(
    WOOD_PRESET_STARTERS[0].parts[0]?.id || null
  );
  const [activeView, setActiveView] = useState<CameraPresetView>("perspective");

  const parts = history[historyIndex];

  const commitParts = (nextParts: WoodPart[]) => {
    const sliced = history.slice(0, historyIndex + 1);
    setHistory([...sliced, nextParts]);
    setHistoryIndex(sliced.length);
  };

  const totalVolumeM3 = parts.reduce(
    (acc, p) => acc + (p.w / 100) * (p.h / 100) * (p.d / 100),
    0
  );

  const estimatedPi = Number(
    Math.max(
      0.45,
      parts.reduce((acc, p) => {
        const vol = (p.w / 100) * (p.h / 100) * (p.d / 100);
        const mat = WOOD_MATERIALS.find((m) => m.id === p.materialId) || WOOD_MATERIALS[0];
        const fin =
          PAINT_FINISHES.find((f) => f.id === (p.finishId || "natural_matte")) ||
          PAINT_FINISHES[0];
        return acc + vol * mat.pricePerCubicMeterPi + fin.extraCostPi;
      }, 0)
    ).toFixed(2)
  );

  const addNewPart = (
    type: WoodPart["partType"],
    label: string,
    dims: { w: number; h: number; d: number }
  ) => {
    const id = `part-${Date.now()}`;
    const next = [
      ...parts,
      {
        id,
        name: label,
        partType: type,
        w: dims.w,
        h: dims.h,
        d: dims.d,
        x: 0,
        y: type === "panel" ? 60 : 0,
        z: 0,
        rotY: 0,
        materialId: type === "cushion" ? "upholstery_frame" : "beech",
        finishId: type === "cushion" ? "fabric_velvet_emerald" : "natural_matte",
      },
    ];
    commitParts(next);
    setSelectedId(id);
  };

  const duplicateSelected = () => {
    const target = parts.find((p) => p.id === selectedId);
    if (!target) return;
    const id = `part-${Date.now()}`;
    const copy: WoodPart = {
      ...target,
      id,
      name: `${target.name} (نسخة)`,
      x: target.x + 15,
      z: target.z + 15,
    };
    commitParts([...parts, copy]);
    setSelectedId(id);
  };

  const updateSelected = (patch: Partial<WoodPart>) => {
    if (!selectedId) return;
    commitParts(parts.map((p) => (p.id === selectedId ? { ...p, ...patch } : p)));
  };

  const removeSelected = () => {
    if (!selectedId) return;
    commitParts(parts.filter((p) => p.id !== selectedId));
    setSelectedId(null);
  };

  return (
    <div className="mt-4 rounded-2xl border border-[#D8C7B4] bg-[#FAF7F2] p-3.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-[#E6DCD3]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C88A4B]" />
          <input
            type="text"
            value={designTitle}
            onChange={(e) => setDesignTitle(e.target.value)}
            className="font-bold text-xs text-[#3D2414] bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 w-60"
          />
          {isDecoratorMode && (
            <span className="text-[10px] font-bold bg-emerald-700 text-white px-2 py-0.5 rounded-full">
              وضع المهندسين CAD
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {WOOD_PRESET_STARTERS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                commitParts(preset.parts);
                setSelectedId(preset.parts[0]?.id || null);
              }}
              className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-[#D8C7B4] transition"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <StudioCadToolbar
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        hasSelection={Boolean(selectedId)}
        activeView={activeView}
        onUndo={() => setHistoryIndex((i) => Math.max(0, i - 1))}
        onRedo={() => setHistoryIndex((i) => Math.min(history.length - 1, i + 1))}
        onDuplicate={duplicateSelected}
        onSelectView={setActiveView}
      />

      <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[11px]">
        <span className="font-bold text-[#6B5344] flex items-center gap-1 me-1">
          <Layers className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>إضافة عنصر تشكيل:</span>
        </span>
        <button
          type="button"
          onClick={() => addNewPart("panel", "لوح / قرصة خشب", { w: 120, h: 4, d: 60 })}
          className="px-2.5 py-1 rounded-lg bg-[#3D2414] text-amber-100 font-bold flex items-center gap-1"
        >
          <Plus className="w-3 h-3 text-[#05C3A2]" />
          <span>لوح / قرصة</span>
        </button>
        <button
          type="button"
          onClick={() => addNewPart("pillar", "قائم / رجل خشب", { w: 8, h: 80, d: 8 })}
          className="px-2.5 py-1 rounded-lg bg-[#3D2414] text-amber-100 font-bold flex items-center gap-1"
        >
          <Plus className="w-3 h-3 text-[#05C3A2]" />
          <span>قائم / رجل</span>
        </button>
        <button
          type="button"
          onClick={() => addNewPart("cabinet", "وحدة تخزين / ضلفة", { w: 90, h: 60, d: 45 })}
          className="px-2.5 py-1 rounded-lg bg-[#3D2414] text-amber-100 font-bold flex items-center gap-1"
        >
          <Plus className="w-3 h-3 text-[#05C3A2]" />
          <span>وحدة تخزين</span>
        </button>
        <button
          type="button"
          onClick={() => addNewPart("cushion", "شاسيه منجّد", { w: 140, h: 25, d: 75 })}
          className="px-2.5 py-1 rounded-lg bg-emerald-800 text-white font-bold flex items-center gap-1"
        >
          <Plus className="w-3 h-3" />
          <span>تنجيد قماش</span>
        </button>
      </div>
<SmartAddonsBar

  allParts={parts}
  selectedPart={parts.find((p) => p.id === selectedId) || null}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        onUndo={() => setHistoryIndex((i) => Math.max(0, i - 1))}
        onRedo={() => setHistoryIndex((i) => Math.min(history.length - 1, i + 1))}
        onDuplicate={duplicateSelected}
        onAddSmartPart={(newPart) => {
          commitParts([...parts, newPart]);
          setSelectedId(newPart.id);
        }}
        onTransformSelected={updateSelected}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-8">
          <ThreeWoodViewport
            parts={parts}
            selectedId={selectedId}
            onSelectPart={setSelectedId}
            cameraPreset={activeView}
          />
        </div>

        <WoodPartInspector
          parts={parts}
          selectedId={selectedId}
          totalVolumeM3={totalVolumeM3}
          estimatedPi={estimatedPi}
          onSelect={setSelectedId}
          onUpdate={updateSelected}
          onRemove={removeSelected}
          onApprove={() => onApproveForSmartContract?.(designTitle, estimatedPi)}
        />
      </div>
    </div>
  );
}
