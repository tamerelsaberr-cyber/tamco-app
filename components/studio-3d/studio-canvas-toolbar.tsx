"use client";

import React from "react";
import {
  Grid,
  Compass,
  Maximize2,
  Magnet,
  Ruler,
  PanelRightClose,
  PanelLeftClose,
  PanelRightOpen,
  PanelLeftOpen,
} from "lucide-react";
import { PlacedItem } from "./studio-catalog";
import { STUDIO_AR } from "./studio-i18n";

interface StudioCanvasToolbarProps {
  roomType: string;
  roomLengthCm: number;
  roomWidthCm: number;
  roomHeightCm: number;
  selectedItem: PlacedItem | null;
  viewMode: "3d" | "2d";
  showGrid: boolean;
  snapEnabled: boolean;
  showRightPanel: boolean;
  showLeftPanel: boolean;
  onToggleRightPanel: () => void;
  onToggleLeftPanel: () => void;
  onToggleSnap: () => void;
  onToggleViewMode: () => void;
  onToggleGrid: () => void;
}

export function StudioCanvasToolbar({
  roomType,
  roomLengthCm,
  roomWidthCm,
  roomHeightCm,
  selectedItem,
  viewMode,
  showGrid,
  snapEnabled,
  showRightPanel,
  showLeftPanel,
  onToggleRightPanel,
  onToggleLeftPanel,
  onToggleSnap,
  onToggleViewMode,
  onToggleGrid,
}: StudioCanvasToolbarProps) {
  return (
    <div className="shrink-0 flex flex-wrap items-center justify-between gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#2B231E] border-b border-white/10 text-xs">
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onToggleRightPanel}
          className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-200 flex items-center gap-1 text-[11px] font-bold"
        >
          {showRightPanel ? <PanelRightClose className="w-3.5 h-3.5" /> : <PanelRightOpen className="w-3.5 h-3.5" />}
          <span>الكتالوج</span>
        </button>

        <Compass className="w-4 h-4 text-[#05C3A2]" />
        <span className="font-bold text-amber-200 text-[11px] sm:text-xs">
          {roomType} ({roomLengthCm}×{roomWidthCm}×{roomHeightCm} سم)
        </span>

        {selectedItem && (
          <span className="hidden sm:flex items-center gap-1 bg-black/40 border border-[#05C3A2]/40 text-[#05C3A2] px-2 py-0.5 rounded-md text-[11px] font-bold">
            <Ruler className="w-3 h-3" />
            <span>
              {selectedItem.name}: {selectedItem.w}×{selectedItem.d} سم
            </span>
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleSnap}
          className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition ${
            snapEnabled ? "border-amber-400 text-amber-300 bg-amber-400/10" : "border-white/20 text-white/60"
          }`}
        >
          <Magnet className="w-3.5 h-3.5" />
          <span>مغناطيس القياس</span>
        </button>

        <button
          type="button"
          onClick={onToggleViewMode}
          className="px-2.5 py-1 rounded-lg bg-[#C88A4B] text-white font-bold flex items-center gap-1 text-[11px]"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{viewMode === "3d" ? STUDIO_AR.view3d : STUDIO_AR.view2d}</span>
        </button>

        <button
          type="button"
          onClick={onToggleGrid}
          className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 ${
            showGrid ? "border-[#05C3A2] text-[#05C3A2] bg-[#05C3A2]/10" : "border-white/20 text-white/70"
          }`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span>{STUDIO_AR.grid}</span>
        </button>

        <button
          type="button"
          onClick={onToggleLeftPanel}
          className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-200 flex items-center gap-1 text-[11px] font-bold"
        >
          <span>المواصفات</span>
          {showLeftPanel ? <PanelLeftClose className="w-3.5 h-3.5" /> : <PanelLeftOpen className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}