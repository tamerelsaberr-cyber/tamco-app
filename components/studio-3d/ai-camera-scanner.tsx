"use client";

import React, { useRef, useState } from "react";
import { Camera, ScanLine, ImagePlus, Sparkles } from "lucide-react";
import { STUDIO_AR } from "./studio-i18n";
import { analyzeRoomFrame, calculateRealDistanceCm } from "./ai-room-analyzer";
import { CameraControlsBar } from "./camera-controls-bar";

interface AiCameraScannerProps {
  onCaptureDimensions: (dims: {
    length: number;
    width: number;
    height: number;
    snapshot: string | null;
  }) => void;
}

export function AiCameraScanner({ onCaptureDimensions }: AiCameraScannerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [measuredLength, setMeasuredLength] = useState<number>(460);
  const [measuredWidth, setMeasuredWidth] = useState<number>(380);
  const [measureStep, setMeasureStep] = useState<"length" | "width">("length");

  const startCamera = async () => {
    setErrorMsg("");
    setPoints([]);
    setMeasureStep("length");
    setIsOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
      });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setErrorMsg("الكاميرا غير متاحة؛ يمكنك إدخال المقاسات يدوياً بالأسفل أو رفع صورة للغرفة.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
    }
    setIsOpen(false);
  };

  const handleTapPoint = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!overlayRef.current) return;
    const rect = overlayRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (points.length >= 2) {
      setPoints([{ x, y }]);
      return;
    }

    const next = [...points, { x, y }];
    setPoints(next);

    if (next.length === 2) {
      const distCm = calculateRealDistanceCm(next[0], next[1], rect.width);
      if (measureStep === "length") {
        setMeasuredLength(distCm);
        setMeasureStep("width");
      } else {
        setMeasuredWidth(distCm);
        setMeasureStep("length");
      }
    }
  };

  const captureAndMeasure = () => {
    setIsScanning(true);
    let snapshot: string | null = null;
    let finalLength = measuredLength;
    let finalWidth = measuredWidth;

    if (videoRef.current && videoRef.current.videoWidth > 0) {
      const w = videoRef.current.videoWidth;
      const h = videoRef.current.videoHeight;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
      snapshot = canvas.toDataURL("image/jpeg", 0.8);

      if (points.length < 2) {
        const auto = analyzeRoomFrame(w, h);
        finalLength = auto.length;
        finalWidth = auto.width;
      }
    }

    setTimeout(() => {
      setIsScanning(false);
      stopCamera();
      onCaptureDimensions({ length: finalLength, width: finalWidth, height: 300, snapshot });
    }, 400);
  };

  const handleUploadRoomPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.item(0);
    if (!file) return;
    setIsScanning(true);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : null;
      const img = new Image();
      img.onload = () => {
        const analyzed = analyzeRoomFrame(img.width, img.height);
        setIsScanning(false);
        onCaptureDimensions({ length: analyzed.length, width: analyzed.width, height: analyzed.height, snapshot: dataUrl });
      };
      if (dataUrl) img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="shrink-0">
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleUploadRoomPhoto} className="hidden" />

      {!isOpen ? (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={startCamera} className="flex-1 py-1.5 px-3 rounded-lg bg-[#3D2414] hover:bg-[#52311C] text-amber-100 font-bold text-xs flex items-center justify-center gap-1.5 border border-[#C88A4B]/40 transition">
            <Camera className="w-3.5 h-3.5 text-[#05C3A2]" />
            <span>{STUDIO_AR.scanBtn}</span>
          </button>

          <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isScanning} className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-emerald-500/40 transition">
            <ImagePlus className="w-3.5 h-3.5 text-amber-300" />
            <span>{isScanning ? "جاري تحليل الغرفة..." : "دمج التصميم على صورة غرفتك"}</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden border-2 border-[#05C3A2] bg-black shadow-xl">
          <div className="relative h-52 w-full bg-black">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            <div ref={overlayRef} onClick={handleTapPoint} className="absolute inset-0 z-10 cursor-crosshair border-2 border-dashed border-[#05C3A2]/70 m-2 rounded-lg flex flex-col items-center justify-between p-2">
              <span className="text-[11px] font-bold bg-black/75 text-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5 pointer-events-none">
                <Sparkles className="w-3.5 h-3.5 text-[#05C3A2]" />
                <span>{measureStep === "length" ? "اضغط نقطتين لتحديد (طول الغرفة) أو اعتمد القياس التلقائي" : "تم قياس الطول! اضغط نقطتين الآن لتحديد (عرض الغرفة)"}</span>
              </span>
              {points.map((pt, idx) => (
                <div key={idx} style={{ left: pt.x - 8, top: pt.y - 8 }} className="absolute w-4 h-4 rounded-full bg-[#05C3A2] border-2 border-white shadow-md pointer-events-none" />
              ))}
              <ScanLine className="w-7 h-7 text-[#05C3A2]/60 animate-pulse pointer-events-none my-auto" />
            </div>
          </div>

          {errorMsg && <div className="bg-amber-950/90 text-amber-200 text-[11px] px-3 py-1.5 text-center">{errorMsg}</div>}

          <CameraControlsBar
            measuredLength={measuredLength}
            setMeasuredLength={setMeasuredLength}
            measuredWidth={measuredWidth}
            setMeasuredWidth={setMeasuredWidth}
            hasPoints={points.length > 0}
            onResetPoints={() => setPoints([])}
            onStop={stopCamera}
            onCapture={captureAndMeasure}
            isScanning={isScanning}
          />
        </div>
      )}
    </div>
  );
}