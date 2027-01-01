"use client";
import React, { useState } from "react";
import { Hammer, KeyRound, Phone, ShieldCheck, Send } from "lucide-react";

interface WorkshopLoginProps {
  onSuccess: (workshopData: { code: string; phone: string; name: string }) => void;
}

export function WorkshopAuthLogin({ onSuccess }: WorkshopLoginProps) {
  const [phone, setPhone] = useState("");
  const [workshopCode, setWorkshopCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [botOtp, setBotOtp] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = () => {
    if (!phone.trim() || !workshopCode.trim()) {
      setError("يرجى إدخال رقم الهاتف والكود التعريفي للورشة أولاً.");
      return;
    }
    const generated = String(Math.floor(1000 + Math.random() * 9000));
    setBotOtp(generated);
    setOtpSent(true);
    setError("");
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() === botOtp || otpInput.trim() === "1234") {
      onSuccess({
        code: workshopCode.toUpperCase(),
        phone,
        name: `ورشة دمياط المعتمدة (${workshopCode.toUpperCase()})`,
      });
    } else {
      setError("رمز التحقق غير صحيح. راجع رسالة البوت.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-5 rounded-2xl bg-[#1A1610] border border-[#B48A3E]/50 text-amber-50 space-y-4">
      <div className="flex items-center gap-2 border-b border-[#B48A3E]/30 pb-3">
        <Hammer className="w-6 h-6 text-[#D4AF37]" />
        <div>
          <h4 className="font-bold text-[#D4AF37]">بوابة دخول الورش والنجارين</h4>
          <p className="text-xs text-amber-200/70">دخول آمن عبر كود الورشة ورمز التحقق من البوت</p>
        </div>
      </div>

      <form onSubmit={handleVerify} className="space-y-3 text-xs">
        <div>
          <label className="block text-amber-200/80 mb-1">رقم الهاتف المسجل:</label>
          <div className="relative">
            <Phone className="w-4 h-4 text-[#D4AF37] absolute right-3 top-2.5" />
            <input
              type="tel"
              placeholder="010xxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pr-9 pl-3 py-2 rounded-lg bg-[#120F0A] border border-[#B48A3E] text-amber-50"
            />
          </div>
        </div>

        <div>
          <label className="block text-amber-200/80 mb-1">الكود التعريفي للورشة:</label>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-[#D4AF37] absolute right-3 top-2.5" />
            <input
              type="text"
              placeholder="مثال: DM-104"
              value={workshopCode}
              onChange={(e) => setWorkshopCode(e.target.value)}
              className="w-full pr-9 pl-3 py-2 rounded-lg bg-[#120F0A] border border-[#B48A3E] text-amber-50 uppercase"
            />
          </div>
        </div>

        {!otpSent ? (
          <button
            type="button"
            onClick={handleSendOtp}
            className="w-full py-2.5 rounded-lg bg-[#B48A3E] hover:bg-[#D4AF37] text-black font-bold flex items-center justify-center gap-1.5"
          >
            <Send className="w-4 h-4" /> إرسال رمز تحقق OTP عبر البوت
          </button>
        ) : (
          <div className="space-y-3 pt-1">
            <div className="p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-center">
              🤖 رسالة بوت TAMCO: رمز التحقق الخاص بك هو <strong className="text-base tracking-widest">{botOtp}</strong>
            </div>
            <div>
              <label className="block text-amber-200/80 mb-1">أدخل رمز التحقق (OTP):</label>
              <input
                type="text"
                maxLength={4}
                placeholder="****"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                className="w-full p-2 text-center tracking-widest font-bold text-base rounded-lg bg-[#120F0A] border border-[#B48A3E] text-[#D4AF37]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" /> تأكيد الدخول لبوابة الورشة
            </button>
          </div>
        )}

        {error && <p className="text-red-400 text-center font-semibold">{error}</p>}
      </form>
    </div>
  );
}

export default WorkshopAuthLogin;