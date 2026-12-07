"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { HERO_SLIDES } from "./hero-slides";
import { useTamcoLang } from "@/app/TamcoLanguageprovider";

interface HeroSectionProps {
  onStartStudio?: () => void;
  onOpenStudio?: () => void;
}

export function HeroSection({ onStartStudio, onOpenStudio }: HeroSectionProps) {
  const router = useRouter();
  const { lang } = useTamcoLang();
  const dir = lang === "ar" ? "rtl" : "ltr";
  const isRtl = dir === "rtl";

  const [current, setCurrent] = useState(0);
  const slide = HERO_SLIDES.at(current) || HERO_SLIDES[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const openStudio = () => {
    onStartStudio?.();
    onOpenStudio?.();
    router.push("/studio");
  };

  return (
    <section
      dir={dir}
      className="relative h-full min-h-[340px] rounded-2xl overflow-hidden shadow-lg border border-[#D4AF37]/40 bg-gradient-to-br from-[#3D2415] via-[#2C1810] to-[#1D0F08] px-6 py-8 sm:px-9 sm:py-9 flex flex-col justify-between"
    >
      {/* إضاءة ذهبية ناعمة في الزاوية */}
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-3xl" />

      {/* الشريط العلوي */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#D4AF37]/15 border border-[#D4AF37]/50 text-[#F5D77F] text-xs font-bold rounded-full">
          <Sparkles size={13} className="text-[#D4AF37]" />
          <span>{slide.tag}</span>
        </span>
        <span translate="no" className="text-xs font-mono text-[#E6DCD3]/60">
          {current + 1} / {HERO_SLIDES.length}
        </span>
      </div>

      {/* المحتوى الرئيسي النظيف */}
      <div className="relative z-10 my-auto py-6 max-w-xl space-y-3">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F9F6F0] leading-snug">
          {slide.title}
        </h1>
        <p className="text-sm sm:text-base text-[#E6DCD3]/90 leading-relaxed">
          {slide.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-3">
          {slide.isStudio ? (
            <button
              type="button"
              onClick={openStudio}
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C5A028] text-[#2C1810] font-extrabold text-sm px-6 py-3 rounded-full shadow-md transition"
            >
              <span>{slide.cta}</span>
              {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          ) : (
            <a
              href={slide.href}
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C5A028] text-[#2C1810] font-extrabold text-sm px-6 py-3 rounded-full shadow-md transition"
            >
              <span>{slide.cta}</span>
              {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </a>
          )}

          <button
            type="button"
            onClick={openStudio}
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full transition"
          >
            <Sparkles size={15} className="text-[#F5D77F]" />
            <span>ابدأ تصميم غرفتك الآن</span>
          </button>
        </div>
      </div>

      {/* شريط التنقل السفلي */}
      <div className="relative z-10 flex items-center justify-between pt-2">
        <div className="flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? "w-7 bg-[#D4AF37]" : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrent((c) => (c + 1) % HERO_SLIDES.length)}
            aria-label="Next"
            className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition"
          >
            {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <button
            type="button"
            onClick={() =>
              setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label="Previous"
            className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition"
          >
            {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>
      </div>
    </section>
  );
}