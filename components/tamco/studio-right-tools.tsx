"use client";

import { Cpu, Timer } from "lucide-react";
import { AiCameraScanner } from "../studio-3d/ai-camera-scanner";
import { RoomMeasurementsBox, RoomData } from "./room-measurements-box";

interface StudioRightToolsProps {
  isDecoratorMode: boolean;
  onSaveRoom: (data: RoomData) => void;
  onCameraCapture: (dims: any) => void;
}

export function StudioRightTools({
  isDecoratorMode,
  onSaveRoom,
  onCameraCapture,
}: StudioRightToolsProps) {
  return (
    <aside className="lg:col-span-3 bg-white rounded-xl p-3 border border-[#E6DCD3] flex flex-col gap-3 overflow-y-auto max-h-[750px]">
      <div className="flex items-center justify-between text-[11px] font-bold text-[#8C6D59] border-b border-[#E6DCD3] pb-2">
        <span className="flex items-center gap-1">
          <Cpu className="w-3.5 h-3.5 text-[#C88A4B]" /> AI Layout
        </span>
        <span className="flex items-center gap-1">
          <Timer className="w-3.5 h-3.5 text-[#C88A4B]" /> 3D/2D CAD
        </span>
      </div>

      {isDecoratorMode && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-[11px] text-emerald-900">
          <p className="font-bold mb-0.5">Designer Partner Active:</p>
          <p>• 10% Pi Commission & Direct Damietta CAD Export.</p>
        </div>
      )}

      <AiCameraScanner onCaptureDimensions={onCameraCapture} />
      <RoomMeasurementsBox onSave={onSaveRoom} />
    </aside>
  );
}