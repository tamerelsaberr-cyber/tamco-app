"use client";
import React, { useState } from "react";
import { Video, ShieldCheck, Camera, CheckCircle2, Lock, Truck } from "lucide-react";

interface EscrowProps {
  showroomName: string;
  productSize: "room" | "piece" | "decor";
  clientType: "pi" | "cash";
  totalAmount: number;
}

export default function ShowroomLiveEscrowPanel({
  showroomName,
  productSize,
  clientType,
  totalAmount,
}: EscrowProps) {
  const [liveActive, setLiveActive] = useState(false);
  const [tourPackage, setTourPackage] = useState(false);
  const [step, setStep] = useState<"packaging" | "shipping" | "approved">("packaging");
  const [mediaUploaded, setMediaUploaded] = useState(false);

  const rates = { room: 0.12, piece: 0.10, decor: 0.08 };
  const commission = Math.round(totalAmount * rates[productSize]);

  return (
    <div className="p-4 rounded-xl border border-[#B48A3E]/40 bg-[#1A1610] text-amber-50 space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#B48A3E]/30 pb-3">
        <h4 className="font-bold text-[#D4AF37] flex items-center gap-2">
          <Video className="w-5 h-5" /> البث المباشر والضمان المالي — {showroomName}
        </h4>
        <div className="flex gap-2">
          <button
            onClick={() => setLiveActive(!liveActive)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              liveActive ? "bg-red-600 text-white animate-pulse" : "bg-[#B48A3E] text-black"
            }`}
          >
            {liveActive ? "● بث مباشر نشط" : "بدء بث Online"}
          </button>
          <button
            onClick={() => setTourPackage(!tourPackage)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border ${
              tourPackage ? "bg-emerald-700 border-emerald-500 text-white" : "border-[#B48A3E] text-[#D4AF37]"
            }`}
          >
            {tourPackage ? "✓ باقة التجول مفعلة" : "+ باقة التجول"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-lg bg-black/40 border border-[#B48A3E]/20">
          <span className="text-amber-200/70 block">نسبة المعرض ({rates[productSize] * 100}%):</span>
          <strong className="text-base text-[#D4AF37]">
            {commission} {clientType === "pi" ? "Pi" : "ج.م"}
          </strong>
        </div>
        <div className="p-3 rounded-lg bg-black/40 border border-[#B48A3E]/20">
          <span className="text-amber-200/70 block">حالة الضمان (Escrow):</span>
          <strong className="text-amber-300 flex items-center gap-1 mt-0.5">
            {step === "approved" ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> تم الصرف للمعرض
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-amber-400" /> محجوز لحين الاستلام
              </>
            )}
          </strong>
        </div>
        <div className="p-3 rounded-lg bg-black/40 border border-[#B48A3E]/20 flex flex-col justify-center">
          <button
            onClick={() => setMediaUploaded(true)}
            className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded bg-[#B48A3E]/20 hover:bg-[#B48A3E]/40 text-[#D4AF37] border border-[#B48A3E]/50"
          >
            <Camera className="w-4 h-4" />{" "}
            {mediaUploaded ? "تم إرفاق صور وفيديو التغليف ✓" : "رفع توثيق التغليف"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#B48A3E]/20 text-xs">
        <span className="flex items-center gap-1 text-amber-200/80">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> دورة التحفظ:
        </span>
        <div className="flex gap-2">
          <button
            disabled={!mediaUploaded}
            onClick={() => setStep("shipping")}
            className="px-3 py-1.5 rounded bg-amber-800/60 disabled:opacity-40 hover:bg-amber-700"
          >
            <Truck className="w-3.5 h-3.5 inline ml-1" /> بدء الشحن (تحفظ مستمر)
          </button>
          <button
            disabled={step !== "shipping"}
            onClick={() => setStep("approved")}
            className="px-3 py-1.5 rounded bg-emerald-700 disabled:opacity-40 hover:bg-emerald-600 font-bold"
          >
            موافقة العميل وصرف النسبة
          </button>
        </div>
      </div>
    </div>
  );
}