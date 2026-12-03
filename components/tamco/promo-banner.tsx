"use client";

import { Sparkles, ArrowLeft } from "lucide-react";

interface PromoBannerProps {
  onStartDesign?: () => void;
}

export function PromoBanner({ onStartDesign }: PromoBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2C1810] via-[#3D2414] to-[#5C3A21] text-[#F9F6F0] p-6 sm:p-8 shadow-md border border-[#C88A4B]/40">
      <div className="max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/40 text-xs font-bold text-[#F5D77F]">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>تصنيع دمياطي أصيل</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
          أثاثك الفاخر بمقاسات غرفتك الحقيقية
        </h2>

        <p className="text-sm text-[#E6DCD3] leading-relaxed">
          صمّم غرفتك بالذكاء الاصطناعي وتابع تصنيعها خطوة بخطوة من قلب ورش دمياط لباب منزلك.
        </p>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              if (onStartDesign) {
                onStartDesign();
              } else {
                document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="inline-flex items-center gap-2 bg-[#05C3A2] hover:bg-[#04A88B] text-white font-extrabold text-sm px-6 py-3 rounded-full shadow-md transition active:scale-95"
          >
            <span>ابدأ تصميم غرفتك الآن</span>
          <ArrowLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
          </button>
        </div>
      </div>
    </section>
  );
}
