"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

type Model3DItem = {
  id: string;
  title: string;
  fileName: string;
  format: "GLB" | "GLTF";
  sizeKb: number;
  previewUrl?: string;
};

export function Studio3dSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [models, setModels] = useState<Model3DItem[]>([
    { id: "m-1", title: "سرير ماستر زان كلاسيك", fileName: "master_bed.glb", format: "GLB", sizeKb: 2450 },
    { id: "m-2", title: "وحدة تليفزيون مودرن", fileName: "tv_unit.gltf", format: "GLTF", sizeKb: 1180 },
  ]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [activeModel, setActiveModel] = useState<Model3DItem | null>(null);

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_3d_models"); if (s) setModels(JSON.parse(s)); } catch {}
  }, []);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return onStatus("اختر ملف GLB أو GLTF أولاً.");
    const ext = file.name.split(".").pop()?.toUpperCase();
    if (ext !== "GLB" && ext !== "GLTF") {
      return onStatus("يُسمح بملفات GLB و GLTF فقط في استوديو 3D.");
    }
    const item: Model3DItem = {
      id: `m-${Date.now()}`,
      title: title.trim() || file.name,
      fileName: file.name,
      format: ext as "GLB" | "GLTF",
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      previewUrl: URL.createObjectURL(file),
    };
    const next = [item, ...models];
    setModels(next);
    setActiveModel(item);
    setTitle("");
    setFile(null);
    try { localStorage.setItem("tamco_3d_models", JSON.stringify(next.map(({ previewUrl, ...r }) => r))); } catch {}
    onStatus(`تم رفع ومعاينة النموذج ثلاثي الأبعاد: ${item.title}`);
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <form onSubmit={handleUpload} className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#754E1A]">رفع ومعاينة نماذج استوديو 3D (GLB / GLTF)</h3>
          <Link href="/studio" className="rounded-lg bg-[#754E1A] px-3 py-1 text-xs text-[#F9E7A0]">فتح الاستوديو الكامل ←</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <input type="text" placeholder="اسم القطعة (مثال: كرسي سفرة)" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-xl px-3 py-2" />
          <input type="file" accept=".glb,.gltf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="rounded-xl px-2 py-1.5 text-xs" />
          <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-xs font-bold text-[#F9E7A0] hover:bg-[#5C3D14]">
            رفع ومعاينة النموذج
          </button>
        </div>
      </form>

      {activeModel && (
        <div className="rounded-2xl border-2 border-[#D4AF37] bg-[#2B1E16] p-4 text-[#F9E7A0]">
          <div className="flex items-center justify-between">
            <p className="text-xs">معاينة تفاعلية 3D: <strong>{activeModel.title}</strong> ({activeModel.format} • {activeModel.sizeKb} KB)</p>
            <button type="button" onClick={() => setActiveModel(null)} className="text-xs text-red-300">إغلاق المعاينة</button>
          </div>
          <div className="mt-3 flex h-36 flex-col items-center justify-center rounded-xl border border-[#C5A059]/40 bg-[#1C120C] text-center">
            <span className="text-2xl">🧊</span>
            <p className="mt-1 text-xs text-[#F5E6C8]">النموذج ({activeModel.fileName}) جاهز للعرض بزاوية 360°</p>
            <p className="text-[11px] text-[#C5A059]">دوران حر • تكبير/تصغير • فحص الخامات</p>
          </div>
        </div>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        {models.map((m) => (
          <div key={m.id} className="flex items-center justify-between rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] p-3">
            <div>
              <p className="text-xs font-bold text-[#4A300D]">{m.title}</p>
              <p className="text-[11px] text-[#7A624D]">{m.fileName} • {m.format} ({m.sizeKb} KB)</p>
            </div>
            <button type="button" onClick={() => setActiveModel(m)} className="rounded-lg bg-[#754E1A] px-3 py-1 text-[11px] text-[#F9E7A0]">
              معاينة 3D
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}