"use client";

import React, { useState } from "react";

type BannerItem = {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitle: string;
  linkTo: string;
  active: boolean;
};

const INITIAL_BANNERS: BannerItem[] = [
  {
    id: "bn-1",
    titleAr: "فخامة الأثاث الدمياطي الأصيل",
    titleEn: "Luxury Authentic Damietta Furniture",
    subtitle: "خشب زان طبيعي 100% بضمان هيكلي 10 سنوات",
    linkTo: "/products",
    active: true,
  },
  {
    id: "bn-2",
    titleAr: "صمّم غرفتك ثلاثية الأبعاد 3D",
    titleEn: "Design Your Room in 3D Studio",
    subtitle: "جرب الأثاث في مساحتك قبل الشراء بعملة Pi",
    linkTo: "/studio-3d",
    active: true,
  },
];

export function BannersSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [banners, setBanners] = useState<BannerItem[]>(INITIAL_BANNERS);
  const [titleAr, setTitleAr] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [linkTo, setLinkTo] = useState("/products");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleAr.trim()) return;
    const newBanner: BannerItem = {
      id: `bn-${Date.now()}`,
      titleAr,
      titleEn: titleEn || titleAr,
      subtitle: subtitle || "عرض حصري من تامكو للأثاث",
      linkTo,
      active: true,
    };
    setBanners([newBanner, ...banners]);
    setTitleAr("");
    setTitleEn("");
    setSubtitle("");
    onStatus(`تمت إضافة ونشر البانر: ${newBanner.titleAr}`);
  };

  const toggleBanner = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const next = !b.active;
        onStatus(`تم ${next ? "تفعيل" : "إخفاء"} البانر: ${b.titleAr}`);
        return { ...b, active: next };
      })
    );
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-3"
      >
        <h3 className="text-sm font-bold text-[#754E1A]">
          إضافة بانر أو عرض ترويجي جديد للسلايدر الرئيسي
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="العنوان الرئيسي بالعربية"
            value={titleAr}
            onChange={(e) => setTitleAr(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
            required
          />
          <input
            type="text"
            placeholder="العنوان بالإنجليزية (English Title)"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          />
          <input
            type="text"
            placeholder="النص الفرعي للعرض"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          />
          <select
            value={linkTo}
            onChange={(e) => setLinkTo(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          >
            <option value="/products">توجيه إلى: الأقسام والمنتجات</option>
            <option value="/studio-3d">توجيه إلى: استوديو 3D</option>
            <option value="/showrooms">توجيه إلى: معارض دمياط</option>
            <option value="/cnc">توجيه إلى: باقات CNC</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-xl bg-amber-900 text-amber-50 hover:bg-amber-800 px-5 py-2.5 font-bold text-[#F9E7A0] transition hover:bg-[#5C3D14]"
        >
          نشر البانر في الواجهة
        </button>
      </form>

      <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-[#754E1A]">
          البانرات والعروض النشطة ({banners.length})
        </h3>
        <div className="space-y-2.5">
          {banners.map((bn) => (
            <div
              key={bn.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3.5"
            >
              <div>
                <p className="font-bold text-sm text-[#4A300D]">
                  {bn.titleAr} <span className="text-[#7A624D] font-normal">({bn.titleEn})</span>
                </p>
                <p className="text-[#7A624D] mt-0.5">
                  {bn.subtitle} • المسار: <span dir="ltr">{bn.linkTo}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleBanner(bn.id)}
                className={`rounded-full px-3.5 py-1 font-bold ${
                  bn.active ? "bg-emerald-100 text-emerald-800" : "bg-gray-200 text-gray-700"
                }`}
              >
                {bn.active ? "ظاهر في المتجر" : "مخفي"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}