"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, FileSignature } from "lucide-react";
import { StudioTopBar } from "../../components/studio-3d/studio-top-bar";
import { WoodBuilderStudio } from "@/components/studio-3d/wood-builder-studio";
import { Interactive3DCanvas } from "@/components/studio-3d/interactive-3d-canvas";
import { AiCameraScanner } from "@/components/studio-3d/ai-camera-scanner";

export default function FullScreenStudioPage() {
  const [activeTab, setActiveTab] = useState<"wood" | "room">("room");
  const [isDecoratorMode, setIsDecoratorMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [approvedContractUrl, setApprovedContractUrl] = useState<string | null>(null);
  const [roomDims, setRoomDims] = useState({ length: 460, width: 380, height: 300 });
  const [cameraSnapshot, setCameraSnapshot] = useState<string | null>(null);

  return (
    <div
      dir="rtl"
      className="min-h-screen lg:h-screen w-full overflow-x-hidden lg:overflow-hidden bg-[#F5EFE8] text-[#3D2414] flex flex-col"
    >
      <StudioTopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDecoratorMode={isDecoratorMode}
        setIsDecoratorMode={setIsDecoratorMode}
      />

      {statusMessage && (
        <div className="shrink-0 bg-emerald-900 text-emerald-50 px-3 sm:px-4 py-2 text-xs font-bold flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#05C3A2] shrink-0" />
            <span>{statusMessage}</span>
          </div>
          <div className="flex items-center gap-2">
            {approvedContractUrl && (
              <Link
                href={approvedContractUrl}
                className="inline-flex items-center gap-1 bg-[#C88A4B] hover:bg-[#B07A3E] text-white px-3 py-1 rounded-lg text-[11px] font-bold transition"
              >
                <FileSignature className="w-3.5 h-3.5" />
                <span>إتمام العقد الذكي الآن</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setApprovedContractUrl(null);
              }}
              className="text-emerald-200 hover:text-white underline text-[11px]"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 min-h-0 w-full px-2 py-1.5 flex flex-col">
        {activeTab === "wood" ? (
          <WoodBuilderStudio
            isDecoratorMode={isDecoratorMode}
            onApproveForSmartContract={(title, pi) => {
              setStatusMessage(
                `تم اعتماد "${title}" بتكلفة تقديرية ${pi} Pi وتسجيل المواصفات في العقد الذكي.`
              );
              setApprovedContractUrl(
                `/smart-contract?plan=${encodeURIComponent(title)}&price=${pi}`
              );
            }}
          />
        ) : (
          <div className="flex-1 min-h-[520px] lg:min-h-0 flex flex-col gap-1.5">
            <AiCameraScanner
              onCaptureDimensions={(dims) => {
                setRoomDims({
                  length: dims.length,
                  width: dims.width,
                  height: dims.height,
                });
                setCameraSnapshot(dims.snapshot);
                setApprovedContractUrl(null);
                setStatusMessage(
                  `تم التقاط أبعاد الغرفة بالكاميرا الذكية: ${dims.length}×${dims.width}×${dims.height} سم`
                );
              }}
            />
            <div className="flex-1 min-h-[420px] lg:min-h-0">
              <Interactive3DCanvas
                roomLengthCm={roomDims.length}
                roomWidthCm={roomDims.width}
                roomHeightCm={roomDims.height}
                backgroundImage={cameraSnapshot}
                isDecoratorMode={isDecoratorMode}
                onExportDesign={(items, totalPrice) => {
                  setStatusMessage(
                    `تم اعتماد توزيع الغرفة (${items.length} قطع) بإجمالي ${totalPrice} Pi.`
                  );
                  setApprovedContractUrl(
                    `/smart-contract?plan=${encodeURIComponent(`توزيع غرفة 3D (${items.length} قطع)`)}&price=${totalPrice}`
                  );
                }}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}