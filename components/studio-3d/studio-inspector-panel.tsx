"use client";

import React, { useState } from "react";
import { RotateCw, Trash2, Printer, ShoppingBag, Check, AlertTriangle } from "lucide-react";
import { PlacedItem, MATERIALS } from "./studio-catalog";
import { STUDIO_AR } from "./studio-i18n";

interface StudioInspectorPanelProps {
  selectedItem: PlacedItem | null;
  itemsCount: number;
  totalPrice: number;
  occupiedPercent: number;
  hasCollision: boolean;
  isDecoratorMode: boolean;
  onUpdate: (patch: Partial<PlacedItem>) => void;
  onRemove: () => void;
  onPrintPdf: () => void;
  onAddAllToCart: () => void;
}

export function StudioInspectorPanel({
  selectedItem,
  itemsCount,
  totalPrice,
  occupiedPercent,
  hasCollision,
  isDecoratorMode,
  onUpdate,
  onRemove,
  onPrintPdf,
  onAddAllToCart,
}: StudioInspectorPanelProps) {
  const [addedToCart, setAddedToCart] = useState(false);

  const handleCartClick = () => {
    setAddedToCart(true);
    onAddAllToCart();
    setTimeout(() => setAddedToCart(false), 3000);
  };

  return (
    <div className="lg:col-span-3 bg-[#251E1A] p-3 border-t lg:border-t-0 lg:border-s border-white/10 text-xs">
      <div className="font-bold text-amber-200 mb-2 flex items-center justify-between">
        <span>{STUDIO_AR.inspectorTitle}</span>
        {isDecoratorMode && (
          <span className="text-[10px] bg-emerald-700 text-white px-2 py-0.5 rounded-full">
            PRO CAD
          </span>
        )}
      </div>

      <div className="mb-2.5 p-2 rounded-lg bg-black/30 border border-white/10 space-y-1">
        <div className="flex justify-between text-[11px]">
          <span className="text-white/70">{STUDIO_AR.floorUsed}</span>
          <span className="font-bold text-amber-300">{occupiedPercent}%</span>
        </div>
        {hasCollision && (
          <div className="flex items-center gap-1 text-[10px] text-red-400 font-bold">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{STUDIO_AR.overlapWarn}</span>
          </div>
        )}
      </div>

      {selectedItem ? (
        <div className="space-y-2">
          <div className="p-2 rounded-lg bg-white/5 border border-white/10">
            <div className="font-bold text-white">{selectedItem.name}</div>
            <div className="text-[10px] text-amber-300">{selectedItem.material}</div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <label className="text-[10px] text-white/60 block">{STUDIO_AR.posX}</label>
              <input
                type="number"
                value={selectedItem.x}
                onChange={(e) => onUpdate({ x: Number(e.target.value) })}
                className="w-full bg-black/40 border border-white/15 rounded px-2 py-1 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-white/60 block">{STUDIO_AR.posY}</label>
              <input
                type="number"
                value={selectedItem.y}
                onChange={(e) => onUpdate({ y: Number(e.target.value) })}
                className="w-full bg-black/40 border border-white/15 rounded px-2 py-1 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-white/60 block">{STUDIO_AR.width}</label>
              <input
                type="number"
                value={selectedItem.w}
                onChange={(e) => onUpdate({ w: Number(e.target.value) })}
                className="w-full bg-black/40 border border-white/15 rounded px-2 py-1 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-white/60 block">{STUDIO_AR.depth}</label>
              <input
                type="number"
                value={selectedItem.d}
                onChange={(e) => onUpdate({ d: Number(e.target.value) })}
                className="w-full bg-black/40 border border-white/15 rounded px-2 py-1 text-xs text-white"
              />
            </div>
          </div>

          {selectedItem.category === "furniture" && (
            <div>
              <label className="text-[10px] text-white/60 block mb-1">{STUDIO_AR.material}</label>
              <div className="flex flex-wrap gap-1.5">
                {MATERIALS.map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => onUpdate({ color: m.color, material: m.label })}
                    style={{ backgroundColor: m.color }}
                    title={m.label}
                    className={`w-5 h-5 rounded-full border-2 ${
                      selectedItem.material === m.label
                        ? "border-[#05C3A2] scale-110"
                        : "border-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => onUpdate({ rotation: (selectedItem.rotation + 45) % 360 })}
              className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-bold flex items-center justify-center gap-1"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{STUDIO_AR.rotate}</span>
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="px-2.5 py-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white"
              title="حذف"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-white/50 py-3">{STUDIO_AR.selectHint}</p>
      )}

      <div className="mt-3 pt-2.5 border-t border-white/10 space-y-2">
        <div className="flex justify-between text-xs font-extrabold text-[#05C3A2]">
          <span>
            {STUDIO_AR.totalItems} ({itemsCount} {STUDIO_AR.pieces}):
          </span>
          <span>{totalPrice} Pi</span>
        </div>

        <button
          type="button"
          onClick={handleCartClick}
          className="w-full py-2 rounded-xl bg-[#05C3A2] hover:bg-[#049E8A] text-white font-bold text-xs flex items-center justify-center gap-1.5"
        >
          {addedToCart ? (
            <>
              <Check className="w-4 h-4" />
              <span>{STUDIO_AR.addedToCart}</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span>{STUDIO_AR.addRoomToCart}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onPrintPdf}
          className="w-full py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 font-bold text-xs flex items-center justify-center gap-1.5 border border-white/15"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{STUDIO_AR.printPdf}</span>
        </button>
      </div>
    </div>
  );
}
