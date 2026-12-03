"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { HERO_SLIDES } from "./hero-slides";
import { useTamcoLang } from "@/app/TamcoLanguageprovider";

interface HeroSectionProps {
  onStartStudio?: () => void;
  onOpenStudio?: () => void;
}

export function HeroSection({ onStartStudio, onOpenStudio }: HeroSectionProps) {
const { lang } = useTamcoLang();
const dir = lang === "ar" ? "rtl" : "ltr";
const translateText = async (text: string) => text;

  const [current, setCurrent] = useState(0);
  const [translatedSlide, setTranslatedSlide] = useState({
    tag: HERO_SLIDES[0]?.tag || "",
    title: HERO_SLIDES[0]?.title || "",
    subtitle: HERO_SLIDES[0]?.subtitle || "",
    cta: HERO_SLIDES[0]?.cta || "",
    startBtn: "ابدأ تصميم غرفتك الآن",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES.at(current) || HERO_SLIDES[0];

  useEffect(() => {
    let isMounted = true;
    const baseStartBtn = "ابدأ تصميم غرفتك الآن";

    if (lang === "ar") {
      setTranslatedSlide({
        tag: slide.tag,
        title: slide.title,
        subtitle: slide.subtitle,
        cta: slide.cta,
        startBtn: baseStartBtn,
      });
      return;
    }

    async function runTranslation() {
      const [tag, title, subtitle, cta, startBtn] = await Promise.all([
        translateText(slide.tag),
        translateText(slide.title),
        translateText(slide.subtitle),
        translateText(slide.cta),
        translateText(baseStartBtn),
      ]);

      if (isMounted) {
        setTranslatedSlide({ tag, title, subtitle, cta, startBtn });
      }
    }

    runTranslation();
    return () => {
      isMounted = false;
    };
  }, [lang, slide]);

  const triggerStudioOpen = () => {
    if (onStartStudio) onStartStudio();
    else if (onOpenStudio) onOpenStudio();
    else if (typeof document !== "undefined") {
      document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isRtl = dir === "rtl";

  return (
    <section
      dir={dir}
      className="relative h-full rounded-2xl overflow-hidden shadow-md border border-[#E6DCD3]"
    >
      <div
        className={`relative bg-gradient-to-br ${slide.bg} h-full min-h-[320px] flex flex-col justify-between px-6 py-7 transition-colors duration-500`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-block px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D77F] text-xs font-bold rounded-full">
            {translatedSlide.tag}
          </span>
          <span translate="no" className="text-xs font-mono text-white/60">
            {current + 1} / {HERO_SLIDES.length}
          </span>
        </div>

        <div className="my-auto py-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F9F6F0] leading-snug mb-2">
            {translatedSlide.title}
          </h1>
          <p className="text-sm text-[#E6DCD3] mb-5 leading-relaxed max-w-md">
            {translatedSlide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {slide.isStudio ? (
              <button
                type="button"
                onClick={triggerStudioOpen}
                className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C5A028] text-[#2C1810] font-extrabold text-sm px-5 py-2.5 rounded-full transition shadow-sm"
              >
                <span>{translatedSlide.cta}</span>
                {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
              </button>
            ) : (
              <a
                href={slide.href}
                className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C5A028] text-[#2C1810] font-extrabold text-sm px-5 py-2.5 rounded-full transition shadow-sm"
              >
                <span>{translatedSlide.cta}</span>
                {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
              </a>
            )}

            <button
              type="button"
              onClick={triggerStudioOpen}
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xs px-4 py-2.5 rounded-full transition"
            >
              <Sparkles size={14} className="text-[#F5D77F]" />
              <span>{translatedSlide.startBtn}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-1.5">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all ${
                  i === current ? "w-6 h-2 bg-[#D4AF37]" : "w-2 h-2 bg-white/40"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrent((c) => (c + 1) % HERO_SLIDES.length)}
              className="w-8 h-8 flex items-center justify-center bg-black/25 hover:bg-black/40 text-white rounded-full transition"
              aria-label="Next"
            >
              {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              className="w-8 h-8 flex items-center justify-center bg-black/25 hover:bg-black/40 text-white rounded-full transition"
              aria-label="Previous"
            >
              {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
