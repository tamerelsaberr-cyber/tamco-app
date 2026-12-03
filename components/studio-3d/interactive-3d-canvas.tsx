"use client";

import React, { useState } from "react";
import { Grid, Compass, Maximize2, Magnet, Ruler } from "lucide-react";
import { PlacedItem } from "./studio-catalog";
import { StudioBlocksSidebar } from "./studio-blocks-sidebar";
import { StudioRoomViewport } from "./studio-room-viewport";
import { StudioInspectorPanel } from "./studio-inspector-panel";
import { printCadSpecificationSheet } from "./studio-pdf-export";
import { STUDIO_AR } from "./studio-i18n";

export type { PlacedItem };

interface Interactive3DCanvasProps {
  roomLengthCm?: number;
  roomWidthCm?: number;
  roomHeightCm?: number;
  roomType?: string;
  backgroundImage?: string | null;
  isDecoratorMode?: boolean;
  onExportDesign?: (items: PlacedItem[], totalPrice: number) => void;
}

export function Interactive3DCanvas({
  roomLengthCm = 460,
  roomWidthCm = 380,
  roomHeightCm = 300,
  roomType = "غرفة معيشة",
  backgroundImage = null,
  isDecoratorMode = false,
  onExportDesign,
}: Interactive3DCanvasProps) {
  const [items, setItems] = useState<PlacedItem[]>([
    {
      uid: "init-1",
      name: "كنبة مودرن 3 مقاعد",
      category: "furniture",
      x: 110,
      y: 70,
      w: 220,
      d: 95,
      rotation: 0,
      material: "زان طبيعي + قطيفة",
      color: "#8B5A2B",
      pricePer: 1.4,
    },
  ]);
  const [selectedUid, setSelectedUid] = useState<string | null>("init-1");
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [showGrid, setShowGrid] = useState(true);
  const [snapEnabled, setSnapEnabled] = useState(true);

  const selectedItem = items.find((i) => i.uid === selectedUid) || null;
  const totalPrice = Number(items.reduce((acc, item) => acc + item.pricePer, 0).toFixed(2));

  const furnitureItems = items.filter((i) => i.category === "furniture");
  const totalRoomArea = Math.max(1, roomLengthCm * roomWidthCm);
  const usedArea = furnitureItems.reduce((acc, i) => acc + i.w * i.d, 0);
  const occupiedPercent = Math.min(100, Math.round((usedArea / totalRoomArea) * 100));

  const checkCollision = (target: PlacedItem) => {
    if (target.name.includes("سجادة")) return false;
    return items.some((other) => {
      if (other.uid === target.uid || other.name.includes("سجادة")) return false;
      return (
        target.x < other.x + other.w &&
        target.x + target.w > other.x &&
        target.y < other.y + other.d &&
        target.y + target.d > other.y
      );
    });
  };

  const hasCollision = items.some((item) => checkCollision(item));

  const applySmartSnap = (uid: string, rawX: number, rawY: number): { x: number; y: number } => {
    if (!snapEnabled) return { x: Math.round(rawX), y: Math.round(rawY) };

    const gridStep = 5;
    let x = Math.round(rawX / gridStep) * gridStep;
    let y = Math.round(rawY / gridStep) * gridStep;

    const current = items.find((i) => i.uid === uid);
    if (!current) return { x, y };

    const snapThreshold = 6;
    if (Math.abs(x) <= snapThreshold) x = 0;
    if (Math.abs(y) <= snapThreshold) y = 0;
    if (Math.abs(x + current.w - roomLengthCm) <= snapThreshold) x = roomLengthCm - current.w;
    if (Math.abs(y + current.d - roomWidthCm) <= snapThreshold) y = roomWidthCm - current.d;

    for (const other of items) {
      if (other.uid === uid) continue;
      if (Math.abs(x - (other.x + other.w)) <= snapThreshold) x = other.x + other.w;
      if (Math.abs(x + current.w - other.x) <= snapThreshold) x = other.x - current.w;
      if (Math.abs(y - (other.y + other.d)) <= snapThreshold) y = other.y + other.d;
      if (Math.abs(y + current.d - other.y) <= snapThreshold) y = other.y - current.d;
    }

    return {
      x: Math.max(0, Math.min(roomLengthCm - current.w, x)),
      y: Math.max(0, Math.min(roomWidthCm - current.d, y)),
    };
  };

  const addItem = (tpl: Omit<PlacedItem, "uid" | "x" | "y" | "rotation">) => {
    const uid = `item-${Date.now()}`;
    setItems((prev) => [
      ...prev,
      {
        ...tpl,
        uid,
        x: Math.max(10, Math.round(roomLengthCm / 2 - tpl.w / 2)),
        y: Math.max(10, Math.round(roomWidthCm / 2 - tpl.d / 2)),
        rotation: 0,
      },
    ]);
    setSelectedUid(uid);
  };

  const updateSelected = (patch: Partial<PlacedItem>) => {
    if (!selectedUid) return;
    setItems((prev) => prev.map((i) => (i.uid === selectedUid ? { ...i, ...patch } : i)));
  };

  const moveItem = (uid: string, rawX: number, rawY: number) => {
    const snapped = applySmartSnap(uid, rawX, rawY);
    setItems((prev) => prev.map((i) => (i.uid === uid ? { ...i, x: snapped.x, y: snapped.y } : i)));
  };

  const removeSelected = () => {
    if (!selectedUid) return;
    setItems((prev) => prev.filter((i) => i.uid !== selectedUid));
    setSelectedUid(null);
  };

  const handleAddAllToCart = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("tamco:add-room-to-cart", { detail: { items, totalPrice, roomType } })
      );
    }
    onExportDesign?.(items, totalPrice);
  };

  return (
    <div className="mt-4 rounded-2xl border-2 border-[#3D2414] bg-[#1E1916] text-white overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-[#2B231E] border-b border-white/10 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Compass className="w-4 h-4 text-[#05C3A2]" />
          <span className="font-bold text-amber-200">
            استوديو تامكو الهندسي • {roomType} ({roomLengthCm}×{roomWidthCm}×{roomHeightCm} سم)
          </span>

          {selectedItem && (
            <span className="flex items-center gap-1 bg-black/40 border border-[#05C3A2]/40 text-[#05C3A2] px-2 py-0.5 rounded-md text-[11px] font-bold">
              <Ruler className="w-3 h-3" />
              <span>
                {selectedItem.name}: {selectedItem.w}×{selectedItem.d} سم | موقع ({selectedItem.x}, {selectedItem.y})
              </span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSnapEnabled(!snapEnabled)}
            className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition ${
              snapEnabled
                ? "border-amber-400 text-amber-300 bg-amber-400/10"
                : "border-white/20 text-white/60"
            }`}
            title="الالتقاط المغناطيسي الدقيق كل 5 سم"
          >
            <Magnet className="w-3.5 h-3.5" />
            <span>مغناطيس القياس</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode(viewMode === "3d" ? "2d" : "3d")}
            className="px-2.5 py-1 rounded-lg bg-[#C88A4B] text-white font-bold flex items-center gap-1"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{viewMode === "3d" ? STUDIO_AR.view3d : STUDIO_AR.view2d}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrid(!showGrid)}
            className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 ${
              showGrid
                ? "border-[#05C3A2] text-[#05C3A2] bg-[#05C3A2]/10"
                : "border-white/20 text-white/70"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>{STUDIO_AR.grid}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <StudioBlocksSidebar onAddItem={addItem} />

        <StudioRoomViewport
          roomLengthCm={roomLengthCm}
          roomWidthCm={roomWidthCm}
          items={items}
          selectedUid={selectedUid}
          viewMode={viewMode}
          showGrid={showGrid}
          backgroundImage={backgroundImage}
          checkCollision={checkCollision}
          onSelect={setSelectedUid}
          onMoveItem={moveItem}
        />

        <StudioInspectorPanel
          selectedItem={selectedItem}
          itemsCount={items.length}
          totalPrice={totalPrice}
          occupiedPercent={occupiedPercent}
          hasCollision={hasCollision}
          isDecoratorMode={isDecoratorMode}
          onUpdate={updateSelected}
          onRemove={removeSelected}
          onPrintPdf={() =>
            printCadSpecificationSheet({
              roomType,
              roomLengthCm,
              roomWidthCm,
              roomHeightCm,
              items,
              totalPrice,
              isDecoratorMode,
            })
          }
          onAddAllToCart={handleAddAllToCart}
        />
      </div>
    </div>
  );
}
