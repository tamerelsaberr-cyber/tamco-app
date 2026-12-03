"use client";

import React, { useState, useRef } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import { PlacedItem } from "./studio-catalog";
import { Studio3DPiece } from "./studio-3d-piece";
import { STUDIO_AR } from "./studio-i18n";

interface StudioRoomViewportProps {
  roomLengthCm: number;
  roomWidthCm: number;
  items: PlacedItem[];
  selectedUid: string | null;
  viewMode: "3d" | "2d";
  showGrid: boolean;
  backgroundImage: string | null;
  checkCollision: (item: PlacedItem) => boolean;
  onSelect: (uid: string) => void;
  onMoveItem: (uid: string, nextX: number, nextY: number) => void;
}

export function StudioRoomViewport({
  roomLengthCm,
  roomWidthCm,
  items,
  selectedUid,
  viewMode,
  showGrid,
  backgroundImage,
  checkCollision,
  onSelect,
  onMoveItem,
}: StudioRoomViewportProps) {
  const [draggingUid, setDraggingUid] = useState<string | null>(null);
  const [yawDeg, setYawDeg] = useState(-22);
  const roomBoxRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingUid || !roomBoxRef.current) return;
    const item = items.find((i) => i.uid === draggingUid);
    if (!item) return;

    const rect = roomBoxRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const maxX = Math.max(0, roomLengthCm - item.w);
    const maxY = Math.max(0, roomWidthCm - item.d);
    const nextX = Math.min(maxX, Math.max(0, Math.round(relX * roomLengthCm - item.w / 2)));
    const nextY = Math.min(maxY, Math.max(0, Math.round(relY * roomWidthCm - item.d / 2)));
    onMoveItem(draggingUid, nextX, nextY);
  };

  const is3D = viewMode === "3d";

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerUp={() => setDraggingUid(null)}
      onPointerLeave={() => setDraggingUid(null)}
      className="lg:col-span-6 p-4 flex flex-col items-center justify-center bg-[#14110F] min-h-[380px] relative overflow-hidden touch-none"
    >
      {/* 3D Camera Orbit Controls */}
      {is3D && (
        <div className="mb-3 flex items-center gap-2 z-30 bg-black/50 px-3 py-1 rounded-full border border-white/15 text-[11px]">
          <button
            type="button"
            onClick={() => setYawDeg((d) => d - 15)}
            className="flex items-center gap-1 text-amber-200 hover:text-white font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{"\u062a\u062f\u0648\u064a\u0631 \u064a\u0633\u0627\u0631"}</span>
          </button>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={() => setYawDeg(-22)}
            className="text-white/70 hover:text-white font-mono text-[10px]"
          >
            3D Isometric
          </button>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={() => setYawDeg((d) => d + 15)}
            className="flex items-center gap-1 text-amber-200 hover:text-white font-bold"
          >
            <span>{"\u062a\u062f\u0648\u064a\u0631 \u064a\u0645\u064a\u0646"}</span>
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3D Room Stage */}
      <div
        ref={roomBoxRef}
        style={{
          width: "100%",
          maxWidth: "390px",
          aspectRatio: `${roomLengthCm} / ${roomWidthCm}`,
          transform: is3D
            ? `perspective(950px) rotateX(52deg) rotateZ(${yawDeg}deg) scale(0.84)`
            : "none",
          transformStyle: "preserve-3d",
          backgroundImage: backgroundImage
            ? `url(${backgroundImage})`
            : showGrid
            ? "linear-gradient(to right, rgba(200,138,75,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,138,75,0.16) 1px, transparent 1px)"
            : "none",
          backgroundSize: backgroundImage ? "cover" : "24px 24px",
          backgroundPosition: "center",
        }}
        className="relative rounded-xl border-4 border-[#C88A4B] bg-[#2D231B] shadow-[0_30px_50px_rgba(0,0,0,0.85)] transition-transform duration-300"
      >
        {/* 3D Back & Side Architectural Walls */}
        {is3D && (
          <>
            <div
              style={{ transform: "rotateX(-90deg)", transformOrigin: "top" }}
              className="absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-[#4A3728] to-[#36271C] border-b-2 border-[#C88A4B]/60 pointer-events-none"
            />
            <div
              style={{ transform: "rotateY(90deg)", transformOrigin: "left" }}
              className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#3D2C1E] to-[#2B1F15] border-r-2 border-[#C88A4B]/60 pointer-events-none"
            />
          </>
        )}

        <div className="absolute -top-5 inset-x-0 text-center text-[10px] font-mono text-amber-300">
          {roomLengthCm} {"\u0633\u0645"}
        </div>
        <div className="absolute -left-7 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-mono text-amber-300">
          {roomWidthCm} {"\u0633\u0645"}
        </div>

        {items.map((item) => {
          const leftPct = Math.min(95, Math.max(0, (item.x / roomLengthCm) * 100));
          const topPct = Math.min(95, Math.max(0, (item.y / roomWidthCm) * 100));
          const widthPct = Math.min(100, Math.max(8, (item.w / roomLengthCm) * 100));
          const heightPct = Math.min(100, Math.max(5, (item.d / roomWidthCm) * 100));

          return (
            <Studio3DPiece
              key={item.uid}
              item={item}
              leftPct={leftPct}
              topPct={topPct}
              widthPct={widthPct}
              heightPct={heightPct}
              isSelected={item.uid === selectedUid}
              isOverlapping={checkCollision(item)}
              is3D={is3D}
              onPointerDown={(e) => {
                e.stopPropagation();
                onSelect(item.uid);
                setDraggingUid(item.uid);
              }}
            />
          );
        })}
      </div>

      <p className="mt-4 text-[11px] text-white/60">{STUDIO_AR.dragHint}</p>
    </div>
  );
}
