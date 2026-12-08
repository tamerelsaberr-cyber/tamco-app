"use client";

import React, { useRef, useState } from "react";

interface ElectronicSignaturePadProps {
  signerName?: string;
  contractTitle: string;
  onSignConfirm: (signatureData: {
    signerName: string;
    signedAt: string;
    signatureHash: string;
    canvasDataUrl: string;
  }) => void;
}

export function ElectronicSignaturePad({
  signerName = "",
  contractTitle,
  onSignConfirm,
}: ElectronicSignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [name, setName] = useState(signerName);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [signedStamp, setSignedStamp] = useState<string | null>(null);

  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#1E120B";
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    setSignedStamp(null);
  };

  const handleConfirmSignature = () => {
    if (!name.trim() || !hasDrawn || !agreed || !canvasRef.current) return;
    const signedAt = new Date().toLocaleString("ar-EG");
    const signatureHash = `TAMCO-SIG-${Date.now().toString(36).toUpperCase()}`;
    const canvasDataUrl = canvasRef.current.toDataURL("image/png");

    setSignedStamp(`${name} • ${signedAt} (${signatureHash})`);
    onSignConfirm({ signerName: name, signedAt, signatureHash, canvasDataUrl });
  };

  return (
    <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#D8C7B4] space-y-3">
      <div className="flex items-center justify-between border-b border-[#E6DCD3] pb-2">
        <h4 className="text-xs sm:text-sm font-extrabold text-[#3D2414]">
          ✍️ التوقيع الإلكتروني المعتمد للعقد ({contractTitle})
        </h4>
        <button
          type="button"
          onClick={clearCanvas}
          className="text-[11px] font-bold text-red-700 hover:underline cursor-pointer"
        >
          مسح التوقيع
        </button>
      </div>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="الاسم الكامل للطرف الموقّع أو معرف Pi..."
        className="w-full p-2 rounded-xl border border-[#D8C7B4] bg-white text-xs font-bold text-[#3D2414]"
      />

      <canvas
        ref={canvasRef}
        width={420}
        height={110}
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={stopDraw}
        onMouseLeave={stopDraw}
        onTouchStart={startDraw}
        onTouchMove={draw}
        onTouchEnd={stopDraw}
        className="w-full h-[110px] bg-white rounded-xl border-2 border-dashed border-[#C68B59] touch-none cursor-crosshair"
      />

      <label className="flex items-center gap-2 text-[11px] font-bold text-[#3D2414] cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="w-4 h-4 accent-[#065439]"
        />
        <span>أقر بصحة البيانات وأوافق على بنود العقد الذكي وشروط منصة تامكو</span>
      </label>

      <button
        type="button"
        disabled={!name.trim() || !hasDrawn || !agreed}
        onClick={handleConfirmSignature}
        className="w-full py-2.5 rounded-xl bg-[#3D2414] hover:bg-[#5C3A21] text-white font-bold text-xs transition disabled:opacity-40 cursor-pointer"
      >
        🔐 اعتماد التوقيع الإلكتروني وتوثيق العقد
      </button>

      {signedStamp && (
        <div className="p-2.5 rounded-xl bg-[#065439]/10 border border-[#065439]/30 text-[11px] font-bold text-[#065439]">
          ✅ تم التوقيع الإلكتروني بنجاح: {signedStamp}
        </div>
      )}
    </div>
  );
}