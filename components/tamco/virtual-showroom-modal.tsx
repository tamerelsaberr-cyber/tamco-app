"use client";

import { useState } from "react";
import { X, Video, PhoneCall, Coins, Banknote, CheckCircle2, Mic, Camera } from "lucide-react";
import { createSafePiPayment, isPiBrowser } from "../../lib/pi-sdk";

interface VirtualShowroomModalProps {
  showroom: {
    name: string;
    city: string;
    country?: string;
    image?: string;
  };
  onClose: () => void;
}

export function VirtualShowroomModal({ showroom, onClose }: VirtualShowroomModalProps) {
  const [payMethod, setPayMethod] = useState<"pi" | "cash">("pi");
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [clientPhone, setClientPhone] = useState("");

  const handleStartLive = async () => {
    if (payMethod === "pi") {
      setStatusMsg("جاري تفعيل جلسة اللايف عبر Pi...");
      const res: any = await createSafePiPayment(
        {
          amount: 0.0005,
          memo: `جلسة لايف بالصوت والصورة مع ${showroom.name}`,
          metadata: { showroom: showroom.name },
        },
        (msg) => setStatusMsg(msg)
      );

      if (res?.ok) {
        setIsLiveActive(true);
        setStatusMsg("");
      } else if (!isPiBrowser()) {
        setStatusMsg("أنت تتصفح من خارج Pi Browser — اختر (عملة ورقية / حجز واتساب) لبدء اللايف فوراً.");
      }
      return;
    }

    if (!clientPhone.trim()) {
      setStatusMsg("أدخل رقم الواتساب الخاص بك لربط مكالمة الفيديو المباشرة مع المعرض.");
      return;
    }
    setIsLiveActive(true);
    setStatusMsg("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
      <div className="bg-white w-full max-w-lg rounded-2xl overflow-hidden border border-[#E6DCD3] shadow-2xl">
        <div className="bg-[#3D2414] text-white p-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold">{showroom.name}</h3>
            <p className="text-[11px] text-[#C88A4B]">
              جولة تفاعلية وبث مباشر من داخل صالة العرض • {showroom.city}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          <div className="relative h-52 rounded-xl overflow-hidden bg-[#2C1810] border border-[#E6DCD3]">
            <img
              src={showroom.image || "/images/classic-sofa.jpg"}
              alt={showroom.name}
              className={`w-full h-full object-cover ${isLiveActive ? "opacity-35" : "opacity-90"}`}
            />

            {!isLiveActive ? (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-3 text-white">
                <span className="text-[10px] font-bold bg-[#C88A4B] px-2 py-0.5 rounded">معاينة 360°</span>
                <p className="text-xs font-bold mt-1">ركن الصالونات والكراسي الطبية الفاخرة</p>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center">
                <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded-full animate-pulse mb-2">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>بث مباشر متصل الآن مع مهندس المعرض</span>
                </span>
                <p className="text-xs text-white/90 mb-3">
                  يمكنك الآن معاينة الخامات والخشب الزان على الطبيعة بالصوت والصورة
                </p>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-full bg-white/15"><Mic className="w-4 h-4" /></span>
                  <span className="p-2 rounded-full bg-white/15"><Camera className="w-4 h-4" /></span>
                  <a
                   href={`https://wa.me/${encodeURIComponent("مرحبا أرغب في مكالمة لايف لمعاينة " + showroom.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#05C3A2] hover:bg-[#049E8A] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>فتح الفيديو المباشر فوراً</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {!isLiveActive ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPayMethod("pi")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    payMethod === "pi"
                      ? "bg-[#3D2414] text-white border-[#3D2414]"
                      : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
                  }`}
                >
                  <Coins className="w-3.5 h-3.5 text-[#C88A4B]" />
                  <span>عملة Pi (0.0005 Pi)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPayMethod("cash")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    payMethod === "cash"
                      ? "bg-[#05C3A2] text-white border-[#05C3A2]"
                      : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
                  }`}
                >
                  <Banknote className="w-3.5 h-3.5" />
                  <span>عملة ورقية / حجز واتساب</span>
                </button>
              </div>

              {payMethod === "cash" && (
                <input
                  type="tel"
                  placeholder="أدخل رقم هاتفك / واتساب لربط جلسة الفيديو"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]"
                />
              )}

              {statusMsg && (
                <p className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
                  {statusMsg}
                </p>
              )}

              <button
                type="button"
                onClick={handleStartLive}
                className="w-full py-2.5 rounded-xl bg-[#C88A4B] hover:bg-[#b5783a] text-white text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Video className="w-4 h-4" />
                <span>
                  {payMethod === "pi"
                    ? "تواصل لايف بالصوت والصورة (0.0005 Pi)"
                    : "بدء جلسة اللايف بالصوت والصورة (عملة ورقية / مجاني)"}
                </span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl text-xs font-bold text-emerald-800">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>تم تفعيل الجلسة بنجاح</span>
              </span>
              <button
                type="button"
                onClick={() => setIsLiveActive(false)}
                className="underline text-[11px]"
              >
                إنهاء الجلسة
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
