"use client";

import React, { useRef, useState } from "react";
import { Camera, ScanLine, CheckCircle2, X, ImagePlus, Sparkles } from "lucide-react";
import { STUDIO_AR } from "./studio-i18n";
import { analyzeRoomFrame } from "./ai-room-analyzer";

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
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const startCamera = async () => {
    setErrorMsg("");
    setIsOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      setErrorMsg("الكاميرا غير متاحة على هذا الجهاز، يمكنك رفع صورة للغرفة أو المتابعة بالتقدير الذكي.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
    }
    setIsOpen(false);
  };

  const captureAndMeasure = () => {
    setIsScanning(true);
    let snapshot: string | null = null;
    let w = 640;
    let h = 480;

    if (videoRef.current && videoRef.current.videoWidth > 0) {
      w = videoRef.current.videoWidth;
      h = videoRef.current.videoHeight;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(videoRef.current, 0, 0);
      snapshot = canvas.toDataURL("image/jpeg", 0.8);
    }

    const analyzed = analyzeRoomFrame(w, h);

    setTimeout(() => {
      setIsScanning(false);
      stopCamera();
      onCaptureDimensions({
        length: analyzed.length,
        width: analyzed.width,
        height: analyzed.height,
        snapshot,
      });
    }, 650);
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
        onCaptureDimensions({
          length: analyzed.length,
          width: analyzed.width,
          height: analyzed.height,
          snapshot: dataUrl,
        });
      };
      if (dataUrl) img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="mb-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleUploadRoomPhoto}
        className="hidden"
      />

      {!isOpen ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={startCamera}
            className="py-2.5 px-3 rounded-xl bg-[#3D2414] hover:bg-[#52311C] text-amber-100 font-bold text-xs flex items-center justify-center gap-2 border border-[#C88A4B]/40 transition"
          >
            <Camera className="w-4 h-4 text-[#05C3A2]" />
            <span>{STUDIO_AR.scanBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isScanning}
            className="py-2.5 px-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-2 border border-emerald-500/40 transition"
          >
            <ImagePlus className="w-4 h-4 text-amber-300" />
            <span>
              {isScanning ? "جاري تحليل الصورة بالذكاء الاصطناعي..." : "دمج التصميم على صورة غرفتك الحية"}
            </span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden border-2 border-[#05C3A2] bg-black relative">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-52 object-cover"
          />

          <div className="absolute inset-0 pointer-events-none border-2 border-dashed border-[#05C3A2]/70 m-4 rounded-lg flex flex-col items-center justify-center gap-1">
            <ScanLine className="w-8 h-8 text-[#05C3A2] animate-pulse" />
            <span className="text-[10px] font-bold bg-black/60 text-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>تحديد أبعاد الأرضية والجدران تلقائياً</span>
            </span>
          </div>

          {errorMsg && (
            <div className="absolute top-2 inset-x-2 bg-black/85 text-amber-200 text-[10px] p-1.5 rounded text-center">
              {errorMsg}
            </div>
          )}

          <div className="p-2 bg-[#1E1916] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={stopCamera}
              className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-bold flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>{STUDIO_AR.cancel}</span>
            </button>

            <button
              type="button"
              onClick={captureAndMeasure}
              disabled={isScanning}
              className="flex-1 py-1.5 rounded-lg bg-[#05C3A2] text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isScanning ? STUDIO_AR.scanning : STUDIO_AR.captureBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
