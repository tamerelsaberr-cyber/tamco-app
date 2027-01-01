"use client";

import Link from "next/link";
import { Wrench, Ruler, Palette, Clock, ChevronLeft } from "lucide-react";

const features = [
  {
    icon: Ruler,
    label: "أبعاد مخصصة",
    desc: "حدد القياسات الدقيقة لأثاثك",
    href: "/studio",
  },
  {
    icon: Palette,
    label: "اختيار الخامات",
    desc: "أخشاب ونسيج وإكسسوار عالي الجودة",
    href: "/smart-contract?service=materials",
  },
  {
    icon: Wrench,
    label: "صناعة يدوية",
    desc: "تنفيذ بأيدي حرفيين متخصصين",
    href: "/smart-contract?service=custom-manufacturing",
  },
  {
    icon: Clock,
    label: "تسليم في الموعد",
    desc: "نلتزم بالجدول الزمني المتفق عليه",
    href: "/smart-contract?service=delivery-schedule",
  },
];

export function ManufacturingSection() {
  return (
    <section
      id="manufacturing"
      className="mx-0 sm:mx-2 mb-5 rounded-2xl overflow-hidden border border-[#E6DCD3] bg-white shadow-sm"
    >
      <div className="bg-gradient-to-l from-[#2C1810] to-[#4A2E1A] px-4 sm:px-5 py-4 sm:py-5">
        <span className="text-[#F5D77F] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-1 block">
          خدمة حصرية للمصانع والأفراد
        </span>
        <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug mb-1.5">
          التصنيع للغير
        </h2>
        <p className="text-xs sm:text-sm text-[#EAE1D8] leading-relaxed">
          نُنفّذ مشاريع الأثاث للشركات والمقاولين والأفراد بأعلى معايير الجودة وأسعار تنافسية من دمياط.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-px bg-[#E6DCD3]">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <Link
              key={f.label}
              href={f.href}
              className="group bg-white hover:bg-[#FAF7F2] active:bg-[#F3ECE4] p-3.5 sm:p-4 flex flex-col gap-1.5 transition cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#C88A4B]/15 group-hover:bg-[#C88A4B]/25 flex items-center justify-center transition">
                <Icon size={18} className="text-[#C88A4B]" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#3D2414] group-hover:text-[#C88A4B] transition">
                {f.label}
              </p>
              <p className="text-[11px] text-[#5C3A21]/80 leading-relaxed">{f.desc}</p>
            </Link>
          );
        })}
      </div>

      <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between bg-[#FAF7F2] border-t border-[#E6DCD3]">
        <span className="text-xs font-bold text-[#5C3A21]">ابدأ مشروعك اليوم</span>
        <Link
          href="/smart-contract?service=quote"
          className="inline-flex items-center gap-1.5 bg-[#C88A4B] hover:bg-[#B07A3E] text-white text-xs font-bold px-4 py-2 rounded-full shadow-xs transition active:scale-95"
        >
          اطلب عرض سعر <ChevronLeft size={14} />
        </Link>
      </div>
    </section>
  );
}