"use client";

import React, { useState } from "react";

type CncPackage = {
  id: string;
  name: string;
  duration: string;
  pricePi: string;
  priceEgp: string;
  active: boolean;
};

const INITIAL_PACKAGES: CncPackage[] = [
  { id: "pkg-day", name: "الباقة اليومية (تجريبية)", duration: "24 ساعة", pricePi: "1.5", priceEgp: "150", active: true },
  { id: "pkg-month", name: "الباقة الشهرية للورش", duration: "30 يوم", pricePi: "12", priceEgp: "1200", active: true },
  { id: "pkg-half", name: "باقة نصف سنة (توفير 20%)", duration: "180 يوم", pricePi: "55", priceEgp: "5500", active: true },
  { id: "pkg-year", name: "الباقة السنوية الاحترافية", duration: "365 يوم", pricePi: "95", priceEgp: "9500", active: true },
];

export function CncPackagesSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [packages, setPackages] = useState<CncPackage[]>(INITIAL_PACKAGES);

  const updatePrice = (id: string, field: "pricePi" | "priceEgp", value: string) => {
    setPackages((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const toggleActive = (id: string) => {
    setPackages((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const next = !p.active;
        onStatus(`تم ${next ? "تفعيل" : "إيقاف"} ${p.name}`);
        return { ...p, active: next };
      })
    );
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#754E1A]">
            إدارة باقات اشتراك CNC والعقود الذكية
          </h3>
          <button
            type="button"
            onClick={() => onStatus("تم حفظ واعتماد أسعار باقات CNC الجديدة في المتجر.")}
            className="rounded-xl bg-amber-900 text-amber-50 hover:bg-amber-800 px-4 py-2 font-bold text-[#F9E7A0] hover:bg-[#5C3D14]"
          >
            اعتماد جميع الأسعار
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#4A300D]">{pkg.name}</p>
                  <p className="text-[#7A624D]">المدة: {pkg.duration}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleActive(pkg.id)}
                  className={`rounded-full px-3 py-1 font-bold ${
                    pkg.active ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                  }`}
                >
                  {pkg.active ? "مفعّلة" : "موقوفة"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-bold text-[#754E1A]">السعر بعملة Pi</label>
                  <input
                    type="text"
                    value={pkg.pricePi}
                    onChange={(e) => updatePrice(pkg.id, "pricePi", e.target.value)}
                    className="w-full rounded-lg border border-[#C5A059]/50 bg-[#FFFDF9] px-3 py-1.5 font-bold outline-none focus:border-[#754E1A]"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-bold text-[#754E1A]">المعادل بالجنيه (EGP)</label>
                  <input
                    type="text"
                    value={pkg.priceEgp}
                    onChange={(e) => updatePrice(pkg.id, "priceEgp", e.target.value)}
                    className="w-full rounded-lg border border-[#C5A059]/50 bg-[#FFFDF9] px-3 py-1.5 font-bold outline-none focus:border-[#754E1A]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}