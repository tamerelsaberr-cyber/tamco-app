"use client";

import React from "react";
import { Plus, Layers, DoorOpen } from "lucide-react";
import { FURNITURE_CATALOG, ARCHITECTURE_CATALOG } from "./studio-catalog";
import { STUDIO_AR } from "./studio-i18n";

interface BlockTemplate {
  name: string;
  category: "furniture" | "architecture";
  w: number;
  d: number;
  color: string;
  material: string;
  pricePer: number;
}

interface StudioBlocksSidebarProps {
  onAddItem: (tpl: BlockTemplate) => void;
}

export function StudioBlocksSidebar({ onAddItem }: StudioBlocksSidebarProps) {
  return (
    <div className="lg:col-span-3 bg-[#251E1A] p-3 border-b lg:border-b-0 lg:border-e border-white/10 max-h-[420px] overflow-y-auto">
      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200 mb-2">
        <Layers className="w-3.5 h-3.5" />
        <span>{STUDIO_AR.furnitureBlocks}</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5 mb-3">
        {FURNITURE_CATALOG.map((tpl) => (
          <button
            key={tpl.name}
            type="button"
            onClick={() => onAddItem(tpl)}
            className="flex items-center justify-between text-start px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition text-[11px]"
          >
            <div>
              <div className="font-bold text-white">{tpl.name}</div>
              <div className="text-[10px] text-white/60">
                {tpl.w}×{tpl.d} {"\u0633\u0645"} • {tpl.pricePer} Pi
              </div>
            </div>
            <Plus className="w-4 h-4 text-[#05C3A2] shrink-0" />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300 mb-2 pt-2 border-t border-white/10">
        <DoorOpen className="w-3.5 h-3.5" />
        <span>{STUDIO_AR.archBlocks}</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
        {ARCHITECTURE_CATALOG.map((arch) => (
          <button
            key={arch.name}
            type="button"
            onClick={() => onAddItem(arch)}
            className="flex items-center justify-between text-start px-2.5 py-1.5 rounded-xl bg-sky-950/30 hover:bg-sky-900/40 border border-sky-400/20 transition text-[11px]"
          >
            <div>
              <div className="font-bold text-sky-100">{arch.name}</div>
              <div className="text-[10px] text-sky-300/70">
                {arch.w}×{arch.d} {"\u0633\u0645"}
              </div>
            </div>
            <Plus className="w-4 h-4 text-sky-400 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
