"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

const MAX_BYTES = 5 * 1024 * 1024;

export function MediaSection({
  adminSecret,
  onStatus,
}: {
  adminSecret: string;
  onStatus: (msg: string) => void;
}) {
  const [category, setCategory] = useState(TAMCO_CATEGORIES[0]?.slug ?? "bedrooms");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadImages = useCallback(async (slug: string) => {
    try {
      const res = await fetch(`/api/gallery/${encodeURIComponent(slug)}?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!res.ok) return setImages([]);
      const data = await res.json();
      setImages(Array.isArray(data) ? data : Array.isArray(data?.images) ? data.images : []);
    } catch {
      setImages([]);
    }
  }, []);

  useEffect(() => {
    loadImages(category);
  }, [category, loadImages]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    if (selected) {
      setPreviewUrl(URL.createObjectURL(selected));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return onStatus("يرجى اختيار صورة أولاً.");
    if (!file.type.startsWith("image/") || file.size > MAX_BYTES) {
      return onStatus("يُسمح بالصور فقط بحد أقصى 5 ميجابايت.");
    }

    setBusy(true);
    onStatus("جارٍ رفع الصورة...");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category);

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "x-admin-secret": adminSecret },
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) return onStatus(data?.error || "فشل رفع الصورة.");

      onStatus("تم رفع الصورة بنجاح.");
      setFile(null);
      setPreviewUrl(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      await loadImages(category);
    } catch {
      onStatus("خطأ في الاتصال بالخادم.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleUpload}
        className="grid gap-3 rounded-xl border border-[#C59B27]/30 bg-[#fffdf9] p-4 sm:grid-cols-3"
      >
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-[#C59B27]/40 bg-[#f7f3eb] px-3 py-2 text-sm font-bold text-[#1C120C] focus:border-[#754E1A] focus:outline-none"
        >
          {TAMCO_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.labelAr}
            </option>
          ))}
        </select>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFileChange}
          className="rounded-lg border border-[#C59B27]/40 bg-[#f7f3eb] px-2 py-1.5 text-sm font-bold text-[#1C120C] file:ml-2 file:rounded file:border-0 file:bg-[#754E1A] file:px-2.5 file:py-1 file:text-xs file:font-bold file:text-[#fffdf9]"
        />

        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-[#754E1A] py-2 text-sm font-bold text-[#fffdf9] transition hover:bg-[#5c3c12] disabled:opacity-50"
        >
          {busy ? "جارٍ الرفع..." : "رفع الصورة"}
        </button>

        {previewUrl && (
          <div className="sm:col-span-3 flex items-center gap-3 rounded-lg bg-[#f7f3eb] p-2">
            <img src={previewUrl} alt="معاينة" className="h-14 w-14 rounded object-cover border border-[#754E1A]" />
            <span className="text-xs font-bold text-[#754E1A]">معاينة الصورة المختارة قبل الرفع ({file?.name})</span>
          </div>
        )}
      </form>

      {images.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#C59B27]/40 bg-[#fffdf9] p-6 text-center text-sm font-bold text-[#754E1A]">
          لا توجد صور مرفوعة في هذا القسم حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((url, idx) => (
            <div key={idx} className="rounded-lg border border-[#C59B27]/30 bg-[#fffdf9] p-1.5 shadow-sm">
              <img src={url} alt={`صورة ${idx + 1}`} className="h-28 w-full rounded object-cover" />
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(url);
                  onStatus("تم نسخ رابط الصورة.");
                }}
                className="mt-1.5 w-full rounded bg-[#754E1A] py-1 text-[11px] font-bold text-[#fffdf9] transition hover:bg-[#5c3c12]"
              >
                نسخ الرابط
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}