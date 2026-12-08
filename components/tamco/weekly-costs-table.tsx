"use client";

import React, { useState, useEffect } from "react";
import {
  CostItem,
  getWeeklyRealCosts,
  saveWeeklyRealCosts,
  calculateCustomerFinalPrice,
} from "@/lib/tamco-pricing-engine";

export function WeeklyCostsTable() {
  const [items, setItems] = useState<CostItem[]>([]);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    setItems(getWeeklyRealCosts());
  }, []);

  const handleCostChange = (id: string, newVal: number) => {
    const today = new Date().toISOString().split("T")[0];
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, realCost: newVal, updatedAt: today } : item
      )
    );
  };

  const handleSave = () => {
    saveWeeklyRealCosts(items);
    setSavedMsg("تم تحديث الأسعار الأسبوعية وإعادة احتساب الأسعار النهائية للعملاء (+100%).");
    setTimeout(() => setSavedMsg(""), 4000);
  };

  const categoryLabels: Record<CostItem["category"], string> = {
    materials: "خامات وأخشاب",
    workshops: "مصنعية الورش",
    accessories: "إكسسوارات وتنجيد",
  };

  return (
    <div className="bg-[#faf7f4] p-4 rounded-xl border border-[#e6dcd3] mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-base font-bold text-[#3d2414]">
            جدول الأسعار الحقيقية الأسبوعي (خامات + ورش + إكسسوارات)
          </h2>
          <p className="text-xs text-[#6b5344]">
            سري للأدمن فقط — يُضاف 100% تلقائياً ليظهر للعميل السعر النهائي فقط.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="bg-[#065439] hover:bg-[#043d29] text-white px-4 py-2 rounded-lg text-xs font-bold transition"
        >
          حفظ وتحديث أسعار السوق
        </button>
      </div>

      {savedMsg && (
        <div className="mb-3 p-2.5 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold">
          {savedMsg}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs border-collapse bg-white rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-[#efe8e2] text-[#3d2414] border-b border-[#d5c7be]">
              <th className="p-2.5">البند</th>
              <th className="p-2.5">الفئة</th>
              <th className="p-2.5">الوحدة</th>
              <th className="p-2.5">التكلفة الحقيقية (Pi)</th>
              <th className="p-2.5 text-[#065439]">السعر النهائي للعميل (+100%)</th>
              <th className="p-2.5">آخر تحديث</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-[#eadfd8]">
                <td className="p-2.5 font-bold">{item.name}</td>
                <td className="p-2.5">{categoryLabels[item.category]}</td>
                <td className="p-2.5">{item.unit}</td>
                <td className="p-2.5">
                  <input
                    type="number"
                    step="0.5"
                    value={item.realCost}
                    onChange={(e) =>
                      handleCostChange(item.id, Number(e.target.value) || 0)
                    }
                    className="w-24 p-1 border border-[#d5c7be] rounded text-center font-bold"
                  />
                </td>
                <td className="p-2.5 font-extrabold text-[#065439]" dir="ltr">
                  {calculateCustomerFinalPrice(item.realCost, 0, 0)} Pi
                </td>
                <td className="p-2.5 text-gray-500 font-mono">{item.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}