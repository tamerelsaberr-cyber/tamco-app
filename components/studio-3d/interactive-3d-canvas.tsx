"use client";

import React, { useState } from "react";
import { PlacedItem } from "./studio-catalog";
import { StudioBlocksSidebar } from "./studio-blocks-sidebar";
import { StudioRoomViewport } from "./studio-room-viewport";
import { StudioInspectorPanel } from "./studio-inspector-panel";
import { printCadSpecificationSheet } from "./studio-pdf-export";
import { checkItemCollision, calculateSmartSnap } from "./studio-snap-utils";
import { StudioCanvasToolbar } from "./studio-canvas-toolbar";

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
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [showLeftPanel, setShowLeftPanel] = useState(true);

  const selectedItem = items.find((i) => i.uid === selectedUid) || null;
  const totalPrice = Number(items.reduce((acc, item) => acc + item.pricePer, 0).toFixed(2));
  const usedArea = items.filter((i) => i.category === "furniture").reduce((acc, i) => acc + i.w * i.d, 0);
  const occupiedPercent = Math.min(100, Math.round((usedArea / Math.max(1, roomLengthCm * roomWidthCm)) * 100));
  const hasCollision = items.some((item) => checkItemCollision(item, items));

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
    const snapped = calculateSmartSnap(uid, rawX, rawY, items, roomLengthCm, roomWidthCm, snapEnabled);
    setItems((prev) => prev.map((i) => (i.uid === uid ? { ...i, x: snapped.x, y: snapped.y } : i)));
  };

  const removeSelected = () => {
    if (!selectedUid) return;
    setItems((prev) => prev.filter((i) => i.uid !== selectedUid));
    setSelectedUid(null);
  };

  const handleAddAllToCart = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("tamco:add-room-to-cart", { detail: { items, totalPrice, roomType } }));
    }
    onExportDesign?.(items, totalPrice);
  };

  const viewportSpan =
    showRightPanel && showLeftPanel
      ? "lg:col-span-8"
      : showRightPanel || showLeftPanel
      ? "lg:col-span-10"
      : "lg:col-span-12";

  return (
    <div className="h-full flex flex-col rounded-xl border border-[#3D2414] bg-[#1E1916] text-white overflow-y-auto lg:overflow-hidden shadow-lg">
      <StudioCanvasToolbar
        roomType={roomType}
        roomLengthCm={roomLengthCm}
        roomWidthCm={roomWidthCm}
        roomHeightCm={roomHeightCm}
        selectedItem={selectedItem}
        viewMode={viewMode}
        showGrid={showGrid}
        snapEnabled={snapEnabled}
        showRightPanel={showRightPanel}
        showLeftPanel={showLeftPanel}
        onToggleRightPanel={() => setShowRightPanel(!showRightPanel)}
        onToggleLeftPanel={() => setShowLeftPanel(!showLeftPanel)}
        onToggleSnap={() => setSnapEnabled(!snapEnabled)}
        onToggleViewMode={() => setViewMode(viewMode === "3d" ? "2d" : "3d")}
        onToggleGrid={() => setShowGrid(!showGrid)}
      />

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {showRightPanel && (
          <div className="lg:col-span-2 max-h-56 lg:max-h-none overflow-y-auto border-b lg:border-b-0 lg:border-l border-white/10">
            <StudioBlocksSidebar onAddItem={addItem} />
          </div>
        )}

        <div className={`${viewportSpan} h-[360px] sm:h-[440px] lg:h-full flex flex-col overflow-hidden`}>
          <StudioRoomViewport
            roomLengthCm={roomLengthCm}
            roomWidthCm={roomWidthCm}
            items={items}
            selectedUid={selectedUid}
            viewMode={viewMode}
            showGrid={showGrid}
            backgroundImage={backgroundImage}
            checkCollision={(t) => checkItemCollision(t, items)}
            onSelect={setSelectedUid}
            onMoveItem={moveItem}
          />
        </div>

        {showLeftPanel && (
          <div className="lg:col-span-2 overflow-y-auto border-t lg:border-t-0 lg:border-r border-white/10">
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
        )}
      </div>
    </div>
  );
}