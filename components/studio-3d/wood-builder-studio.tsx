"use client";

import React, { useState } from "react";
import { ThreeWoodViewport, WoodPart } from "./three-wood-viewport";
import { WOOD_MATERIALS } from "./wood-materials-engine";
import { PAINT_FINISHES } from "./wood-finishes-catalog";
import { WOOD_PRESET_STARTERS } from "./wood-presets";
import { WoodPartInspector } from "./wood-part-inspector";
import { CameraPresetView } from "./studio-cad-toolbar";
import { WoodStudioTopbar } from "./wood-studio-topbar";
import { WoodStudioRightTools } from "./wood-studio-right-tools";

interface Props {
  isDecoratorMode?: boolean;
  onApproveForSmartContract?: (summary: string, totalPrice: number) => void;
}

export function WoodBuilderStudio({ isDecoratorMode = false, onApproveForSmartContract }: Props) {
  const [designTitle, setDesignTitle] = useState("تصميم خشبي خاص للعقد الذكي");
  const [history, setHistory] = useState<WoodPart[][]>([WOOD_PRESET_STARTERS[0].parts]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(WOOD_PRESET_STARTERS[0].parts[0]?.id || null);
  const [activeView, setActiveView] = useState<CameraPresetView>("perspective");
  const [showRightTools, setShowRightTools] = useState(true);
  const [showLeftInspector, setShowLeftInspector] = useState(true);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [ledOn, setLedOn] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [warmLight, setWarmLight] = useState(true);

  const parts = history[historyIndex];
  const commitParts = (next: WoodPart[]) => {
    const sliced = history.slice(0, historyIndex + 1);
    setHistory([...sliced, next]);
    setHistoryIndex(sliced.length);
  };

  const totalVolumeM3 = parts.reduce((acc, p) => acc + (p.w / 100) * (p.h / 100) * (p.d / 100), 0);
  const estimatedPi = Number(Math.max(0.45, parts.reduce((acc, p) => {
    const vol = (p.w / 100) * (p.h / 100) * (p.d / 100);
    const mat = WOOD_MATERIALS.find((m) => m.id === p.materialId) || WOOD_MATERIALS[0];
    const fin = PAINT_FINISHES.find((f) => f.id === (p.finishId || "natural_matte")) || PAINT_FINISHES[0];
    return acc + vol * mat.pricePerCubicMeterPi + fin.extraCostPi;
  }, 0)).toFixed(2));

  const addNewPart = (type: WoodPart["partType"], label: string, dims: { w: number; h: number; d: number }) => {
    const id = `part-${Date.now()}`;
    commitParts([...parts, { id, name: label, partType: type, w: dims.w, h: dims.h, d: dims.d, x: 0, y: type === "panel" ? 60 : 0, z: 0, rotY: 0, materialId: type === "cushion" ? "upholstery_frame" : "beech", finishId: type === "cushion" ? "fabric_velvet_emerald" : "natural_matte" }]);
    setSelectedId(id);
  };

  const duplicateSelected = () => {
    const t = parts.find((p) => p.id === selectedId);
    if (!t) return;
    const id = `part-${Date.now()}`;
    commitParts([...parts, { ...t, id, name: `${t.name} (نسخة)`, x: t.x + 15, z: t.z + 15 }]);
    setSelectedId(id);
  };

  const updateSelected = (patch: Partial<WoodPart>) => {
    if (!selectedId) return;
    commitParts(parts.map((p) => (p.id === selectedId ? { ...p, ...patch } : p)));
  };

  return (
    <div className="w-full max-w-full h-[calc(100vh-48px)] flex flex-col border border-[#D8C7B4] bg-[#FAF7F2] overflow-hidden select-none">
      <WoodStudioTopbar designTitle={designTitle} setDesignTitle={setDesignTitle} isDecoratorMode={isDecoratorMode} showRightTools={showRightTools} setShowRightTools={setShowRightTools} showLeftInspector={showLeftInspector} setShowLeftInspector={setShowLeftInspector} />

      <div className="flex-1 flex overflow-hidden p-1 gap-1.5 w-full">
        {showRightTools && (
          <WoodStudioRightTools
            parts={parts} selectedId={selectedId} canUndo={historyIndex > 0} canRedo={historyIndex < history.length - 1}
            doorsOpen={doorsOpen} setDoorsOpen={setDoorsOpen} ledOn={ledOn} setLedOn={setLedOn} exploded={exploded} setExploded={setExploded} warmLight={warmLight} setWarmLight={setWarmLight}
            activeView={activeView} onSelectView={setActiveView}
            onLoadPreset={(p) => { commitParts(p); setSelectedId(p[0]?.id || null); }}
            onUndo={() => setHistoryIndex((i) => Math.max(0, i - 1))} onRedo={() => setHistoryIndex((i) => Math.min(history.length - 1, i + 1))}
            onDuplicate={duplicateSelected} onAddNewPart={addNewPart}
            onAddSmartPart={(np) => { commitParts([...parts, np]); setSelectedId(np.id); }}
            onTransformSelected={updateSelected}
          />
        )}

        <main className="flex-1 min-w-0 bg-white rounded-xl border border-[#E6DCD3] overflow-hidden h-full">
          <ThreeWoodViewport parts={parts} selectedId={selectedId} onSelectPart={setSelectedId} cameraPreset={activeView} doorsOpen={doorsOpen} ledOn={ledOn} exploded={exploded} warmLight={warmLight} />
        </main>

        {showLeftInspector && (
          <aside className="w-60 shrink-0 overflow-y-auto overflow-x-hidden h-full bg-white rounded-xl border border-[#E6DCD3]">
            <WoodPartInspector parts={parts} selectedId={selectedId} totalVolumeM3={totalVolumeM3} estimatedPi={estimatedPi} onSelect={setSelectedId} onUpdate={updateSelected} onRemove={() => { if (!selectedId) return; commitParts(parts.filter((p) => p.id !== selectedId)); setSelectedId(null); }} onApprove={() => onApproveForSmartContract?.(designTitle, estimatedPi)} />
          </aside>
        )}
      </div>
    </div>
  );
}