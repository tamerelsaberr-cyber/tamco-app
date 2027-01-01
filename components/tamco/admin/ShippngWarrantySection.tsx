"use client";
import React, { useState } from "react";
import { Truck, Hammer, MapPin, CheckCircle2 } from "lucide-react";
import WorkshopsPortalSection from "./WorkshopsPortalSection";

const SHIPPING_ZONES = [
  { id: "damietta", zone: "داخل دمياط ودمياط الجديدة", cost: 450, days: "1-2 يوم" },
  { id: "cairo", zone: "القاهرة والجيزة والدلتا", cost: 1800, days: "3-5 أيام" },
  { id: "upper", zone: "الصعيد والمحافظات الحدودية", cost: 3200, days: "5-7 أيام" },
];

export function ShippingWarrantySection(_props: any) {
  const [activeView, setActiveView] = useState<"menu" | "workshops" | "shipping">("menu");
  const [zones, setZones] = useState(SHIPPING_ZONES);
  const [savedMsg, setSavedMsg] = useState(false);

  return (
    <section className="space-y-4 p-4 rounded-2xl bg-[#120F0A] border border-[#B48A3E]/50 text-amber-50" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <button
          onClick={() => setActiveView("workshops")}
          className={`p-4 rounded-xl border text-right transition flex items-start gap-3 ${
            activeView === "workshops" ? "bg-[#B48A3E]/25 border-[#D4AF37]" : "bg-[#1A1610] border-[#B48A3E]/40 hover:border-[#D4AF37]"
          }`}
        >
          <Hammer className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-[#D4AF37]">بوابة الورشة (Workshops)</h4>
            <p className="text-xs text-amber-200/70">متابعة مراحل النجارة والتنجيد والتشطيب والصرف كاش</p>
          </div>
        </button>

        <button
          onClick={() => setActiveView("shipping")}
          className={`p-4 rounded-xl border text-right transition flex items-start gap-3 ${
            activeView === "shipping" ? "bg-[#B48A3E]/25 border-[#D4AF37]" : "bg-[#1A1610] border-[#B48A3E]/40 hover:border-[#D4AF37]"
          }`}
        >
          <Truck className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-[#D4AF37]">إدارة الشحن والضمان (Shipping)</h4>
            <p className="text-xs text-amber-200/70">ضبط مناطق وتكاليف الشحن والتوصيل وشروط الضمان</p>
          </div>
        </button>
      </div>

      {activeView === "workshops" && <WorkshopsPortalSection />}

      {activeView === "shipping" && (
        <div className="p-4 rounded-xl bg-[#1A1610] border border-[#B48A3E]/40 space-y-3 text-xs">
          <h4 className="font-bold text-[#D4AF37] flex items-center gap-1.5">
            <MapPin className="w-4 h-4" /> تعريفة مناطق الشحن والتغليف المعتمدة:
          </h4>
          {zones.map((z, idx) => (
            <div key={z.id} className="flex flex-wrap justify-between items-center gap-2 p-2.5 rounded-lg bg-[#120F0A] border border-[#B48A3E]/30">
              <span className="font-semibold">{z.zone} ({z.days})</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={z.cost}
                  onChange={(e) => {
                    const copy = [...zones];
                    copy[idx].cost = Number(e.target.value);
                    setZones(copy);
                    setSavedMsg(false);
                  }}
                  className="w-24 p-1.5 rounded bg-[#1E1912] border border-[#B48A3E] text-center font-bold text-[#D4AF37]"
                />
                <span>ج.م</span>
              </div>
            </div>
          ))}
          <button
            onClick={() => setSavedMsg(true)}
            className="px-4 py-2 rounded-lg bg-[#B48A3E] text-black font-bold flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" /> اعتماد أسعار الشحن
          </button>
          {savedMsg && <p className="text-emerald-400">✓ تم تحديث تعريفة مناطق الشحن والضمان بنجاح.</p>}
        </div>
      )}
    </section>
  );
}

export default ShippingWarrantySection;