"use client";

import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { StudioTopBar } from "../../components/studio-3d/studio-top-bar";
import { WoodBuilderStudio } from "@/components/studio-3d/wood-builder-studio";
import { Interactive3DCanvas } from "@/components/studio-3d/interactive-3d-canvas";
import { AiCameraScanner } from "@/components/studio-3d/ai-camera-scanner";


export default function FullScreenStudioPage() {
  const [activeTab, setActiveTab] = useState<"wood" | "room">("room");
  const [isDecoratorMode, setIsDecoratorMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [roomDims, setRoomDims] = useState({ length: 460, width: 380, height: 300 });
  const [cameraSnapshot, setCameraSnapshot] = useState<string | null>(null);

  return (
    <div dir="rtl" className="h-screen w-screen overflow-hidden bg-[#F5EFE8] text-[#3D2414] flex flex-col">
      <StudioTopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDecoratorMode={isDecoratorMode}
        setIsDecoratorMode={setIsDecoratorMode}
      />

      {statusMessage && (
        <div className="shrink-0 bg-emerald-900 text-emerald-50 px-4 py-1.5 text-xs font-bold flex items-center justify-between">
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

      <main className="flex-1 min-h-0 w-full px-2 py-1.5 flex flex-col">
        {activeTab === "wood" ? (
          <WoodBuilderStudio
            isDecoratorMode={isDecoratorMode}
            onApproveForSmartContract={(title, pi) =>
              setStatusMessage(
                `تم اعتماد "${title}" بتكلفة تقديرية ${pi} Pi وتسجيل المواصفات في العقد الذكي.`
              )
            }
          />
        ) : (
          <div className="flex-1 min-h-0 flex flex-col gap-1.5">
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
            <div className="flex-1 min-h-0">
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
          </div>
        )}
      </main>
    </div>
  );
}