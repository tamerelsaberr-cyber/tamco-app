"use client";
import React, { useState, useEffect } from "react";

type CncCadFile = {
  id: string;
  title: string;
  fileName: string;
  format: "DXF" | "STL";
  dimensions: string;
};

export function CncFilesPanel({ onStatus }: { onStatus: (msg: string) => void }) {
  const [files, setFiles] = useState<CncCadFile[]>([
    { id: "cad-1", title: "تاج سرير أويمة دمياطي", fileName: "crown_carving.dxf", format: "DXF", dimensions: "180 × 45 سم" },
    { id: "cad-2", title: "رجل كرسي لويس الخامس عشر", fileName: "cabriole_leg.stl", format: "STL", dimensions: "75 × 12 × 12 سم" },
  ]);
  const [title, setTitle] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<CncCadFile | null>(null);

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_cnc_files"); if (s) setFiles(JSON.parse(s)); } catch {}
  }, []);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return onStatus("اختر ملف DXF أو STL أولاً.");
    const ext = file.name.split(".").pop()?.toUpperCase();
    if (ext !== "DXF" && ext !== "STL") {
      return onStatus("يُسمح بملفات القص والحفر DXF و STL فقط.");
    }
    const item: CncCadFile = {
      id: `cad-${Date.now()}`,
      title: title.trim() || file.name,
      fileName: file.name,
      format: ext as "DXF" | "STL",
      dimensions: dimensions.trim() || "مقاس قياسي",
    };
    const next = [item, ...files];
    setFiles(next);
    setPreviewFile(item);
    setTitle(""); setDimensions(""); setFile(null);
    try { localStorage.setItem("tamco_cnc_files", JSON.stringify(next)); } catch {}
    onStatus(`تم رفع ملف التشغيل (${item.fileName}) بصيغة ${item.format}`);
  };

  return (
    <div className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
      <h3 className="text-sm font-bold text-[#754E1A]">مكتبة ومعاينة ملفات التشغيل (DXF / STL)</h3>
      <form onSubmit={handleUpload} className="grid gap-3 sm:grid-cols-4">
        <input type="text" placeholder="اسم الزخرفة أو القطعة" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-xl px-3 py-2" />
        <input type="text" placeholder="الأبعاد (مثال: 120×60 سم)" value={dimensions} onChange={(e) => setDimensions(e.target.value)} className="rounded-xl px-3 py-2" />
        <input type="file" accept=".dxf,.stl" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="rounded-xl px-2 py-1.5 text-xs" />
        <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-xs font-bold text-[#F9E7A0]">رفع ملف CNC</button>
      </form>

      {previewFile && (
        <div className="rounded-xl border border-[#754E1A] bg-[#F7F3EB] p-3 text-xs">
          <div className="flex justify-between">
            <span>معاينة مسارات الحفر ({previewFile.format}): <strong>{previewFile.title}</strong> — الأبعاد: {previewFile.dimensions}</span>
            <button type="button" onClick={() => setPreviewFile(null)} className="text-red-700">إغلاق</button>
          </div>
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        {files.map((f) => (
          <div key={f.id} className="flex items-center justify-between rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3">
            <div>
              <p className="text-xs font-bold text-[#4A300D]">{f.title} <span className="rounded bg-[#754E1A] px-1.5 py-0.5 text-[10px] text-[#F9E7A0]">{f.format}</span></p>
              <p className="text-[11px] text-[#7A624D]">{f.fileName} • {f.dimensions}</p>
            </div>
            <button type="button" onClick={() => setPreviewFile(f)} className="rounded-lg bg-[#754E1A] px-2.5 py-1 text-[11px] text-[#F9E7A0]">
              معاينة المسار
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}