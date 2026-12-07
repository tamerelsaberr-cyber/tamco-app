"use client";

import React from "react";
import { useCncStore } from "../../hooks/use-cnc-store";
import { WOOD_SPECS, ROUTER_BITS, WoodType, RouterBitType } from "../../lib/cnc/cnc-types";

export function CncControlsPanel() {
  const {
    wood,
    bit,
    widthMm,
    heightMm,
    depthMm,
    uploadedFileName,
    setWood,
    setBit,
    setDimensions,
    setUploadedModel,
  } = useCncStore();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUploadedModel(objectUrl, file.name);
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-[#E6DCD3] shadow-sm space-y-4">
      <h3 className="font-bold text-sm text-[#3D2414] border-b border-[#E6DCD3] pb-2">
        ⚙️ إعدادات الخامة، الماكينة، ورفع السكانر
      </h3>

      {/* رفع ملف سكانر 3D أو رسمة */}
      <div className="bg-[#FAF7F2] p-3 rounded-xl border border-dashed border-[#C68B59]">
        <label className="block text-xs font-bold text-[#5C3A21] mb-1">
          📡 رفع ملف سكانر 3D أو رسمة (STL, OBJ, DXF, SVG)
        </label>
        <input
          type="file"
          accept=".stl,.obj,.ply,.glb,.dxf,.svg,.png,.jpg"
          onChange={handleFileUpload}
          className="block w-full text-xs text-[#5C3A21] file:ml-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#5C3A21] file:text-white hover:file:bg-[#3D2414] cursor-pointer"
        />
        {uploadedFileName && (
          <p className="mt-1.5 text-[11px] font-bold text-[#065439]">
            ✅ تم تحميل الملف: {uploadedFileName}
          </p>
        )}
      </div>

      {/* اختيار نوع الخشب */}
      <div>
        <label className="block text-xs font-bold text-[#3D2414] mb-1.5">🪵 نوع الخشب</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(Object.keys(WOOD_SPECS) as WoodType[]).map((wKey) => {
            const spec = WOOD_SPECS[wKey];
            const active = wood === wKey;
            return (
              <button
                key={wKey}
                type="button"
                onClick={() => setWood(wKey)}
                className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                  active
                    ? "border-[#05C3A2] bg-[#05C3A2]/10 text-[#065439]"
                    : "border-[#E6DCD3] bg-white text-[#5C3A21] hover:bg-[#FAF7F2]"
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full shrink-0 border border-black/20"
                  style={{ backgroundColor: spec.colorHex }}
                />
                <span className="truncate">{spec.nameAr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* اختيار البنطة */}
      <div>
        <label className="block text-xs font-bold text-[#3D2414] mb-1.5">🔩 نوع البنطة (Router Bit)</label>
        <select
          value={bit}
          onChange={(e) => setBit(e.target.value as RouterBitType)}
          className="w-full p-2.5 rounded-xl border border-[#D8C7B4] bg-[#FAF7F2] text-xs font-bold text-[#3D2414]"
        >
          {(Object.keys(ROUTER_BITS) as RouterBitType[]).map((bKey) => (
            <option key={bKey} value={bKey}>
              {ROUTER_BITS[bKey].nameAr} — {ROUTER_BITS[bKey].usageAr}
            </option>
          ))}
        </select>
      </div>

      {/* الأبعاد والعمق */}
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-[11px] font-bold text-[#5C3A21] mb-1">العرض (مم)</label>
          <input
            type="number"
            min={100}
            max={3000}
            value={widthMm}
            onChange={(e) => setDimensions(Number(e.target.value) || 100, heightMm, depthMm)}
            className="w-full p-2 rounded-xl border border-[#D8C7B4] text-xs font-bold text-center"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#5C3A21] mb-1">الارتفاع (مم)</label>
          <input
            type="number"
            min={100}
            max={3000}
            value={heightMm}
            onChange={(e) => setDimensions(widthMm, Number(e.target.value) || 100, depthMm)}
            className="w-full p-2 rounded-xl border border-[#D8C7B4] text-xs font-bold text-center"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#5C3A21] mb-1">عمق الحفر (مم)</label>
          <input
            type="number"
            min={2}
            max={50}
            value={depthMm}
            onChange={(e) => setDimensions(widthMm, heightMm, Number(e.target.value) || 2)}
            className="w-full p-2 rounded-xl border border-[#D8C7B4] text-xs font-bold text-center"
          />
        </div>
      </div>
    </div>
  );
}