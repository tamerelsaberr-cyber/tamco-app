"use client";

import React, { useState } from "react";
import Link from "next/link";

export function AdsSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [adTitle, setAdTitle] = useState("");
  const [pkgType, setPkgType] = useState("بانر رئيسي");
  const [piPrice, setPiPrice] = useState("10");
  const [socialPlatform, setSocialPlatform] = useState("واتساب");
  const [socialLink, setSocialLink] = useState("");

  const handleAdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adTitle.trim()) return onStatus("اكتب اسم المعرض أو عنوان الحملة الإعلانية أولاً.");
    onStatus(`طلب اعتماد دعاية (${pkgType}): "${adTitle}" بتكلفة ${piPrice} Pi وفق شروط الشبكة.`);
    setAdTitle("");
  };

  const handleSocialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialLink.trim()) return onStatus("أدخل رابط أو رقم منصة التواصل أولاً.");
    onStatus(`طلب تحديث رابط دعاية (${socialPlatform}): ${socialLink}`);
    setSocialLink("");
  };

  return (
    <div className="space-y-4">
      {/* 1. باقات الدعاية والإعلان للمعارض */}
      <form onSubmit={handleAdSubmit} className="grid gap-3 rounded-xl border border-[#d4af37]/30 bg-[#0d241b]/95 p-4 sm:grid-cols-4">
        <input
          type="text"
          value={adTitle}
          onChange={(e) => setAdTitle(e.target.value)}
          placeholder="اسم المعرض أو عنوان البانر..."
          className="rounded-lg bg-[#f7f3eb] px-3 py-2 text-sm font-bold text[#1C120C] focus:outline-none"
        />
        <select
          value={pkgType}
          onChange={(e) => setPkgType(e.target.value)}
          className="rounded-lg bg-[#f7f3eb] px-3 py-2 text-sm font-bold text-[#754E1A]] focus:outline-none"
        >
          <option value="بانر رئيسي">بانر رئيسي (3D / CNC)</option>
          <option value="معرض معتمد">إضافة معرض معتمد</option>
          <option value="حملة سوشيال">باقة دعاية وترويج</option>
        </select>
        <input
          type="number"
          min="1"
          step="0.5"
          value={piPrice}
          onChange={(e) => setPiPrice(e.target.value)}
          placeholder="السعر بـ Pi"
          className="rounded-lg bg-[#f7f3eb] px-3 py-2 text-sm font-bold text[#1C120C] focus:outline-none"
        />
        <button type="submit" className="rounded-lg text-[#754E1A]] py-2 text-sm font-bold font-bold text-[#f7f3eb]">
          اعتماد الباقة
        </button>
      </form>

      {/* 2. تحديث روابط الدعاية والتواصل الاجتماعي */}
      <form onSubmit={handleSocialSubmit} className="grid gap-3 rounded-xl border border-[#d4af37]/30 bg-[#0d241b]/95 p-4 sm:grid-cols-3">
        <select
          value={socialPlatform}
          onChange={(e) => setSocialPlatform(e.target.value)}
          className="rounded-lg bg-[#f7f3eb] px-3 py-2 text-sm font-bold text-[#754E1A]] focus:outline-none"
        >
          <option value="واتساب">رابط / رقم واتساب</option>
          <option value="فيسبوك">صفحة فيسبوك</option>
          <option value="إنستجرام">حساب إنستجرام</option>
          <option value="تيك توك">حساب تيك توك / فيديو</option>
        </select>
        <input
          type="text"
          value={socialLink}
          onChange={(e) => setSocialLink(e.target.value)}
          placeholder="أدخل الرابط أو الرقم الجديد..."
          className="rounded-lg bg-[#f7f3eb] px-3 py-2 text-sm font-bold text[#1C120C] focus:outline-none"
        />
        <button type="submit" className="rounded-lg border border-[#d4af37] bg-[#fffdf9] py-2 text-sm font-bold font-bold text-[#754E1A]]">
          تحديث رابط الدعاية
        </button>
      </form>

      {/* 3. روابط المعاينة السريعة */}
      <div className="flex flex-wrap gap-3 text-sm font-bold">
        <Link href="/studio" className="rounded-xl border border-[#d4b16a]/30 bg-[#0d241b]/95 p-3 text-[#754E1A]]">
          معاينة بانرات استوديو 3D ←
        </Link>
        <Link href="/" className="rounded-xl border border-[#d4b16a]/30 bg-[#0d241b]/95 p-3 text[#1C120C]/85">
          عرض لوحة المعارض والدعاية في الرئيسية ←
        </Link>
      </div>
    </div>
  );
}