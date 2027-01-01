"use client";

import React from "react";
import Link from "next/link";

const SECTION_LINKS: Record<string, { title: string; href: string; note: string }[]> = {
  studio_cnc: [
    { title: "استوديو التصميم (3D Studio)", href: "/studio", note: "إدارة التصاميم ثلاثية الأبعاد وخطط الاستوديو" },
    { title: "قسم القص بالكمبيوتر (CNC)", href: "/cnc", note: "متابعة ملفات القص والتشغيل الآلي" },
  ],
  workshop_shipping: [
    { title: "بوابة الورشة (Workshop)", href: "/workshop", note: "متابعة مراحل النجارة والتنجيد والتشطيب" },
    { title: "إدارة الشحن (Shipping)", href: "/shipping", note: "ضبط مناطق وتكاليف الشحن والتوصيل" },
  ],
  contracts: [
    { title: "العقود الذكية (Smart Contracts)", href: "/smart-contract", note: "مراجعة عقود التصنيع المعتمدة وطباعتها" },
    { title: "بيئة الاختبار (Sandbox)", href: "/sandbox", note: "اختبار المعاملات والعقود التجريبية" },
  ],
};

export function OperationsLinks({ group }: { group: "studio_cnc" | "workshop_shipping" | "contracts" }) {
  const items = SECTION_LINKS[group] || [];
  return (
    <div className="grid gap-3 text-sm font-bold sm:grid-cols-2">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-xl border border-[#d4b16a]/20 bg-[#fffdf9] p-4 transition hover:border-[#f9e7a0]"
        >
          <p className="font-bold text-[#754E1A]]">{item.title} ←</p>
          <p className="mt-1 text[#1C120C]/70">{item.note}</p>
        </Link>
      ))}
    </div>
  );
}