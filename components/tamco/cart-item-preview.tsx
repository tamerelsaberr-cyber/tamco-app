"use client";

import { X } from "lucide-react";
import { DEFAULT_RATES } from "../../lib/exchange-engine";

export function CartItemPreview({ item, onClose }: { item: any | null; onClose: () => void }) {
  if (!item) return null;
  const usdPrice = Number(((item.price || 0) * DEFAULT_RATES.piToUsd).toFixed(2));
  return (
    <div className="p-3.5 rounded-2xl bg-[#FAF7F4] border-2 border-[#C88A4B] space-y-2.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src={item.image || "/images/classic-sofa.jpg"} alt={item.name} className="w-20 h-20 rounded-xl object-cover border border-[#E6DCD3]" />
          <div>
            <span className="text-[10px] font-bold bg-[#3D2414] text-white px-2 py-0.5 rounded-full">SKU: TMC-{String(item.id).padStart(4, "0")}</span>
            <h4 className="text-sm font-extrabold text-[#3D2414] mt-1">{item.name}</h4>
            <div className="text-xs font-extrabold text-[#005C3B] mt-0.5">{item.price} Pi | ${usdPrice} USD</div>
          </div>
        </div>
        <button type="button" onClick={onClose} className="p-1 rounded-lg bg-white border border-[#E6DCD3] text-[#3D2414]"><X className="w-4 h-4" /></button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] bg-white p-2.5 rounded-xl border border-[#E6DCD3]">
        <div><span className="text-[#8C6D59] block">Wood:</span><span className="font-bold text-[#3D2414]">{item.woodType || "-"}</span></div>
        <div><span className="text-[#8C6D59] block">Size:</span><span className="font-bold text-[#3D2414]">{item.dimensions || "-"}</span></div>
        <div><span className="text-[#8C6D59] block">Finish:</span><span className="font-bold text-[#3D2414]">{item.finishing || "-"}</span></div>
        <div><span className="text-[#8C6D59] block">Color:</span><span className="font-bold text-[#3D2414]">{item.color || "-"}</span></div>
      </div>
    </div>
  );
}
