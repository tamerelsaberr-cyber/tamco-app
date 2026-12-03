"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, LayoutGrid, Compass, ShieldCheck } from "lucide-react";
import { WoodBuilderStudio } from "@/components/studio-3d/wood-builder-studio";
import { Interactive3DCanvas } from "@/components/studio-3d/interactive-3d-canvas";
import { AiCameraScanner } from "@/components/studio-3d/ai-camera-scanner";

export default function FullScreenStudioPage() {
  const [activeTab, setActiveTab] = useState<"wood" | "room">("wood");
  const [isDecoratorMode, setIsDecoratorMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [roomDims, setRoomDims] = useState({ length: 460, width: 380, height: 300 });
  const [cameraSnapshot, setCameraSnapshot] = useState<string | null>(null);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F5EFE8] text-[#3D2414] flex flex-col">
      {/* Top Full-Screen Studio Bar */}
      <header className="sticky top-0 z-40 bg-[#2B1D14] text-white px-4 py-3 border-b border-[#C88A4B]/30 shadow-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-100 text-xs font-bold transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للمتجر</span>
          </Link>
          <div>
            <h1 className="text-sm md:text-base font-extrabold text-amber-200 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#05C3A2]" />
              <span>استوديو تامكو الهندسي للتصميم 3D و CAD</span>
            </h1>
            <p className="text-[11px] text-white/70 hidden sm:block">
              مساحة عمل كاملة لتصميم الأثاث والأعمال الخشبية الخاصة بالعقد الذكي وتوزيع الغرف
            </p>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("wood")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              activeTab === "wood"
                ? "bg-[#05C3A2] text-white shadow"
                : "bg-white/10 text-amber-100 hover:bg-white/20"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>تشكيل منتج خشبي حر 3D</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("room")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              activeTab === "room"
                ? "bg-[#C88A4B] text-white shadow"
                : "bg-white/10 text-amber-100 hover:bg-white/20"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>توزيع غرفة كاملة 3D/2D</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDecoratorMode(!isDecoratorMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              isDecoratorMode
                ? "bg-emerald-700 border-emerald-400 text-white"
                : "border-white/20 text-white/80 hover:bg-white/10"
            }`}
          >
            {isDecoratorMode ? "وضع المهندس مفعّل" : "بوابة مهندسي الديكور"}
          </button>
        </div>
      </header>

      {/* Status Notification Banner */}
      {statusMessage && (
        <div className="bg-emerald-900 text-emerald-50 px-4 py-2.5 text-xs font-bold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#05C3A2]" />
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-emerald-200 hover:text-white underline text-[11px]"
          >
            إغلاق
          </button>
        </div>
      )}

      {/* Full-Width Workspace */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-3 sm:px-6 py-4">
        {activeTab === "wood" ? (
          <WoodBuilderStudio
            isDecoratorMode={isDecoratorMode}
            onApproveForSmartContract={(title, pi) =>
              setStatusMessage(
                `تم اعتماد "${title}" بتكلفة تقديرية ${pi} Pi وتسجيل المواصفات في العقد الذكي للتصنيع في دمياط.`
              )
            }
          />
        ) : (
          <div className="space-y-4">
            <AiCameraScanner
              onCaptureDimensions={(dims) => {
                setRoomDims({
                  length: dims.length,
                  width: dims.width,
                  height: dims.height,
                });
                setCameraSnapshot(dims.snapshot);
                setStatusMessage(
                  `تم التقاط أبعاد الغرفة بالكاميرا الذكية: ${dims.length}×${dims.width}×${dims.height} سم`
                );
              }}
            />
            <Interactive3DCanvas
              roomLengthCm={roomDims.length}
              roomWidthCm={roomDims.width}
              roomHeightCm={roomDims.height}
              backgroundImage={cameraSnapshot}
              isDecoratorMode={isDecoratorMode}
              onExportDesign={(items, totalPrice) =>
                setStatusMessage(
                  `تم اعتماد توزيع الغرفة (${items.length} قطع) بإجمالي ${totalPrice} Pi.`
                )
              }
            />
          </div>
        )}
      </main>
    </div>
  );
}

