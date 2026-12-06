"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";

export function PromoBanner() {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-[#2B1D14] via-[#3D2414] to-[#52311C] text-white px-6 py-7 shadow-md border border-[#C88A4B]/30"
    >
      <div className="max-w-2xl space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5D77F] text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>تصنيع دمياطي أصيل</span>
        </span>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F9F6F0] leading-snug">
          أثاثك الفاخر بمقاسات غرفتك الحقيقية
        </h2>

        <p className="text-sm text-[#E6DCD3] leading-relaxed">
          صمم غرفتك بالذكاء الاصطناعي وتابع تصنيعها خطوة بخطوة من قلب ورش دمياط الجديدة.
        </p>

        <div className="pt-2">
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 bg-[#4A8B71] hover:bg-[#3B735C] text-white font-extrabold text-sm px-6 py-3 rounded-full shadow-md transition active:scale-95"
          >
            <span>ابدأ تصميم غرفتك الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}