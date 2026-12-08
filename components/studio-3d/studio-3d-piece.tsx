"use client";

import React from "react";
import { PlacedItem } from "./studio-catalog";

interface Studio3DPieceProps {
  item: PlacedItem;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  isSelected: boolean;
  isOverlapping: boolean;
  is3D: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
}

export function Studio3DPiece({
  item,
  leftPct,
  topPct,
  widthPct,
  heightPct,
  isSelected,
  isOverlapping,
  is3D,
  onPointerDown,
}: Studio3DPieceProps) {
  const isRug = item.name.includes("\u0633\u062c\u0627\u062f\u0629");
  const isBed = item.name.includes("\u0633\u0631\u064a\u0631");
  const isSofa = item.name.includes("\u0643\u0646\u0628\u0629") || item.name.includes("\u0641\u0648\u062a\u064a\u0647");
  const isArch = item.category === "architecture" && !isRug;

  const elevationPx = isRug ? 0 : isArch ? 28 : isBed ? 16 : 22;

  return (
    <div
      onPointerDown={onPointerDown}
      style={{
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        transform: `rotate(${item.rotation}deg) ${
          is3D && !isRug ? `translateZ(${elevationPx}px)` : ""
        }`,
        transformStyle: "preserve-3d",
        zIndex: isRug ? 1 : isSelected ? 30 : 15,
      }}
      className="absolute cursor-grab active:cursor-grabbing select-none transition-shadow"
    >
      {/* 3D Extruded Side Walls (Thickness/Height) */}
      {is3D && !isRug && (
        <div
          style={{
            backgroundColor: item.color,
            filter: "brightness(0.62)",
            transform: `translateY(${Math.round(elevationPx * 0.55)}px)`,
          }}
          className="absolute inset-0 rounded-lg shadow-[0_14px_22px_rgba(0,0,0,0.75)]"
        />
      )}

      {/* Top Surface with Architectural Details */}
      <div
        style={{
          backgroundColor: item.color,
          backgroundImage: is3D
            ? "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(0,0,0,0.18) 100%)"
            : "none",
        }}
        className={`relative w-full h-full rounded-lg flex flex-col items-center justify-center p-1 text-center overflow-hidden ${
          isOverlapping
            ? "ring-2 ring-red-500"
            : isSelected
            ? "ring-2 ring-[#05C3A2]"
            : "border border-white/40"
        }`}
      >
        {/* Sofa Backrest & Armrests Detail */}
        {isSofa && (
          <>
            <div className="absolute top-0 inset-x-0 h-[22%] bg-black/25 border-b border-white/20" />
            <div className="absolute inset-y-0 left-0 w-[10%] bg-black/20" />
            <div className="absolute inset-y-0 right-0 w-[10%] bg-black/20" />
          </>
        )}

        {/* Bed Pillows & Blanket Detail */}
        {isBed && (
          <>
            <div className="absolute top-0 inset-x-0 h-[10%] bg-black/35" />
            <div className="absolute top-[14%] inset-x-[12%] flex gap-1.5 h-[16%]">
              <div className="flex-1 bg-white/85 rounded-sm shadow-sm" />
              <div className="flex-1 bg-white/85 rounded-sm shadow-sm" />
            </div>
            <div className="absolute bottom-0 inset-x-0 h-[45%] bg-white/15 border-t border-white/30" />
          </>
        )}

        <span className="relative z-10 text-[9px] font-extrabold text-white drop-shadow line-clamp-1 px-1 bg-black/25 rounded">
          {item.name}
        </span>
        <span className="relative z-10 text-[8px] font-mono text-white/90">
          {item.w}×{item.d}
        </span>
      </div>
    </div>
  );
}
