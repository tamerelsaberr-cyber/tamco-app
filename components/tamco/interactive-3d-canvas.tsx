"use client";

import React, { useState } from "react";
import {
  RotateCw,
  Trash2,
  Plus,
  Layers,
  Grid,
  Compass,
  FileText,
  Sparkles,
  Maximize2,
  Check,
} from "lucide-react";
import { FURNITURE_CATALOG } from "../studio-3d/studio-catalog";
export interface PlacedItem {
  uid: string;
  name: string;
  category: string;
  x: number;
  y: number;
  w: number;
  d: number;
  rotation: number;
  material: string;
  color: string;
  pricePer: number;
}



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
  roomLengthCm = 450,
  roomWidthCm = 400,
  roomHeightCm = 300,
  roomType = "Living Room",
  backgroundImage = null,
  isDecoratorMode = false,
  onExportDesign,
}: Interactive3DCanvasProps) {
  const [items, setItems] = useState<PlacedItem[]>([
    {
      uid: "init-1",
      name: "Royal Sofa 3-Seat",
      category: "Living",
      x: 110,
      y: 70,
      w: 220,
      d: 95,
      rotation: 0,
      material: "Beech + Velvet",
      color: "#8B5A2B",
      pricePer: 1.4,
    },
  ]);
  const [selectedUid, setSelectedUid] = useState<string | null>("init-1");
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [showGrid, setShowGrid] = useState(true);
  const [exported, setExported] = useState(false);

  const selectedItem = items.find((i) => i.uid === selectedUid) || null;

  const addItem = (tpl: (typeof FURNITURE_CATALOG)[0]) => {
    const uid = `item-${Date.now()}`;
    const newItem: PlacedItem = {
      uid,
      name: tpl.name,
      category: tpl.category,
      x: Math.max(20, Math.round(roomLengthCm / 2 - tpl.w / 2)),
      y: Math.max(20, Math.round(roomWidthCm / 2 - tpl.d / 2)),
      w: tpl.w,
      d: tpl.d,
      rotation: 0,
      material: tpl.material,
      color: tpl.color,
      pricePer: tpl.pricePer,
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedUid(uid);
  };

  const updateSelected = (patch: Partial<PlacedItem>) => {
    if (!selectedUid) return;
    setItems((prev) =>
      prev.map((item) => (item.uid === selectedUid ? { ...item, ...patch } : item))
    );
  };

  const removeSelected = () => {
    if (!selectedUid) return;
    setItems((prev) => prev.filter((item) => item.uid !== selectedUid));
    setSelectedUid(null);
  };

  const totalPrice = Number(
    items.reduce((acc, item) => acc + item.pricePer, 0).toFixed(2)
  );

  const handleConfirmPlan = () => {
    setExported(true);
    onExportDesign?.(items, totalPrice);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="mt-4 rounded-2xl border-2 border-[#3D2414] bg-[#1E1916] text-white overflow-hidden shadow-lg">
      {/* Top CAD Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-[#2B231E] border-b border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#05C3A2]" />
          <span className="font-bold text-amber-200">
            TAMCO CAD 3D • {roomType} ({roomLengthCm}×{roomWidthCm}×{roomHeightCm} cm)
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === "3d" ? "2d" : "3d")}
            className="px-2.5 py-1 rounded-lg bg-[#C88A4B] text-white font-bold flex items-center gap-1"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{viewMode === "3d" ? "3D Perspective" : "2D Architectural"}</span>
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
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left/Right Furniture Library */}
        <div className="lg:col-span-3 bg-[#251E1A] p-3 border-b lg:border-b-0 lg:border-e border-white/10">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Furniture Blocks</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
            {FURNITURE_CATALOG.map((tpl) => (
              <button
                key={tpl.name}
                type="button"
                onClick={() => addItem(tpl)}
                className="flex items-center justify-between text-start px-2.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition text-[11px]"
              >
                <div>
                  <div className="font-bold text-white">{tpl.name}</div>
                  <div className="text-[10px] text-white/60">
                    {tpl.w}×{tpl.d} cm • {tpl.pricePer} Pi
                  </div>
                </div>
                <Plus className="w-4 h-4 text-[#05C3A2] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Center 3D/2D Room Viewport */}
        <div className="lg:col-span-6 p-4 flex flex-col items-center justify-center bg-[#181412] min-h-[340px] relative overflow-hidden">
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              aspectRatio: `${roomLengthCm} / ${roomWidthCm}`,
              transform:
                viewMode === "3d"
                  ? "perspective(750px) rotateX(28deg) scale(0.92)"
                  : "none",
              backgroundImage: backgroundImage
                ? `url(${backgroundImage})`
                : showGrid
                ? "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)"
                : "none",
              backgroundSize: backgroundImage ? "cover" : "24px 24px",
              backgroundPosition: "center",
            }}
            className="relative rounded-xl border-4 border-[#C88A4B] bg-[#2C241E] shadow-2xl transition-transform duration-500"
          >
            {/* Room Dimension Rulers */}
            <div className="absolute -top-5 inset-x-0 text-center text-[10px] font-mono text-amber-300">
              {roomLengthCm} cm
            </div>
            <div className="absolute -left-7 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-mono text-amber-300">
              {roomWidthCm} cm
            </div>

            {items.map((item) => {
              const leftPct = Math.min(85, Math.max(0, (item.x / roomLengthCm) * 100));
              const topPct = Math.min(85, Math.max(0, (item.y / roomWidthCm) * 100));
              const widthPct = Math.min(95, Math.max(12, (item.w / roomLengthCm) * 100));
              const heightPct = Math.min(95, Math.max(12, (item.d / roomWidthCm) * 100));
              const isSelected = item.uid === selectedUid;

              return (
                <div
                  key={item.uid}
                  onClick={() => setSelectedUid(item.uid)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    width: `${widthPct}%`,
                    height: `${heightPct}%`,
                    backgroundColor: item.color,
                    transform: `rotate(${item.rotation}deg)`,
                    boxShadow:
                      viewMode === "3d"
                        ? "0 10px 18px rgba(0,0,0,0.65), inset 0 2px 4px rgba(255,255,255,0.35)"
                        : "0 2px 6px rgba(0,0,0,0.4)",
                  }}
                  className={`absolute rounded-lg flex flex-col items-center justify-center p-1 text-center cursor-pointer transition-all select-none ${
                    isSelected
                      ? "ring-2 ring-[#05C3A2] z-20"
                      : "border border-white/30 opacity-95 z-10"
                  }`}
                >
                  <span className="text-[9px] font-extrabold text-white drop-shadow leading-tight line-clamp-1">
                    {item.name}
                  </span>
                  <span className="text-[8px] font-mono text-white/85">
                    {item.w}×{item.d}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-3 text-[11px] text-white/70">
            <span>Select any item to adjust X/Y position, rotation and material</span>
           </div>
 </div>         
</div>
</div>


);
} 
