"use client";

import { useState, useEffect } from "react";
import { Store, MapPin, Video, PlusCircle, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { PaidAd, INITIAL_SHOWROOMS } from "./showrooms-data";
import { ShowroomTourModal } from "./showroom-tour-modal";
import { AdBookingModal } from "./ad-booking-modal";
import { useTamcoLang } from "@/app/TamcoLanguageprovider";
import { translateText } from "@/lib/translate";

export function PaidAdsBoard({ lang: propLang }: { lang?: string }) {
  const { lang: contextLang } = useTamcoLang();
  const activeLang = propLang || contextLang || "ar";
  const dir = activeLang === "ar" ? "rtl" : "ltr";
  const isRtl = dir === "rtl";

  const [adsList, setAdsList] = useState<PaidAd[]>(INITIAL_SHOWROOMS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [tourAd, setTourAd] = useState<PaidAd | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [translatedAd, setTranslatedAd] = useState<PaidAd | null>(null);

  useEffect(() => {
    const savedAds = localStorage.getItem("tamco_paid_showrooms");
    if (savedAds) {
      try {
        const parsed = JSON.parse(savedAds);
        if (Array.isArray(parsed) && parsed.length > 0) setAdsList(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (tourAd || bookingOpen || adsList.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % adsList.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [adsList.length, tourAd, bookingOpen]);

  const currentAd = adsList[currentIndex % adsList.length] || adsList[0];

  useEffect(() => {
    let active = true;
    if (!currentAd || activeLang === "ar") {
      setTranslatedAd(currentAd);
      return;
    }
    async function runTranslate() {
      const cloned: Record<string, any> = { ...currentAd };
      for (const k of ["showroomName", "city", "country", "tagline", "specialty"]) {
        if (typeof cloned[k] === "string") cloned[k] = await translateText(cloned[k]);
      }
      if (active) setTranslatedAd(cloned as PaidAd);
    }
    runTranslate();
    return () => { active = false; };
  }, [currentAd, activeLang]);

  const ad = translatedAd || currentAd;

  return (
    <>
      <div
        dir={dir}
        className="h-full min-h-[340px] rounded-2xl bg-gradient-to-br from-[#2B170C] via-[#3D2212] to-[#1D0F08] border-2 border-[#D4AF37]/50 shadow-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 w-56 h-56 rounded-full bg-[#D4AF37]/15 blur-3xl" />

        {/* الشريط العلوي البسيط */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D77F] text-xs font-extrabold">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>{isRtl ? "معرض معتمد • إعلان مدفوع" : "Featured Paid Showroom"}</span>
          </span>

          {adsList.length > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentIndex((p) => (p - 1 + adsList.length) % adsList.length)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                {isRtl ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
              </button>
              <button
                type="button"
                onClick={() => setCurrentIndex((p) => (p + 1) % adsList.length)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                {isRtl ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
              </button>
            </div>
          )}
        </div>

        {/* محتوى الإعلان بكامل مساحة القسم بدون أي صور مكسورة */}
        {ad && (
          <div
            onClick={() => setTourAd(ad)}
            className="cursor-pointer relative z-10 my-auto py-5 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-start"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#D4AF37]/30 to-[#8C6218]/20 border-2 border-[#D4AF37]/60 flex items-center justify-center text-[#F5D77F] shrink-0 shadow-lg">
              <Store size={34} />
            </div>

            <div className="space-y-1.5 flex-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#F9F6F0] leading-snug">
                {ad.showroomName}
              </h3>
              <p className="inline-flex items-center gap-1 text-xs font-bold text-[#F5D77F]">
                <MapPin size={13} className="text-[#D4AF37]" />
                <span>{ad.city} • {ad.country}</span>
              </p>
              <p className="text-xs sm:text-sm text-[#E6DCD3]/90 leading-relaxed line-clamp-2">
                {(ad as any).tagline || (ad as any).specialty || "أثاث خشبي طبيعي فاخر بتصميمات عالمية وتصنيع دمياطي متقن"}
              </p>
            </div>
          </div>
        )}

        {/* الأزرار السفلية المتناسقة */}
        <div className="relative z-10 space-y-2">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => ad && setTourAd(ad)}
              className="py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C5A028] text-[#2C1810] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition"
            >
              <Video size={16} />
              <span>{isRtl ? "دخول المعرض لايف" : "Enter Live Showroom"}</span>
            </button>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D4AF37]/50 text-[#F5D77F] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
            >
              <PlusCircle size={16} />
              <span>{isRtl ? "إضافة معرض" : "Add Showroom"}</span>
            </button>
          </div>

          {statusMsg && (
            <p className="text-[11px] text-center text-[#F5D77F] bg-black/40 py-1 px-3 rounded-lg">
              {statusMsg}
            </p>
          )}
        </div>
      </div>

      <ShowroomTourModal
        tourAd={tourAd}
        onClose={() => setTourAd(null)}
        onStartLive={(_ad) => {
          setStatusMsg(`تم حجز جولة الفيديو المباشرة مع ${ad?.showroomName}`);
          setTourAd(null);
        }}
      />

      {bookingOpen && (
        <AdBookingModal
          onClose={() => setBookingOpen(false)}
          onSuccess={(newAd) => {
            const updated = [newAd, ...adsList];
            setAdsList(updated);
            localStorage.setItem("tamco_paid_showrooms", JSON.stringify(updated));
            setCurrentIndex(0);
            setBookingOpen(false);
            setStatusMsg("تم توقيع عقد الإعلان وإضافة المعرض بنجاح.");
          }}
        />
      )}
    </>
  );
}