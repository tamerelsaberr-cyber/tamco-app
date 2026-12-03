"use client";

import React, { useState } from "react";
import { DesignStudioSection } from "./design-studio-section";

interface SmartContractSectionProps {
  isPro: boolean;
  onUpgradePro: () => void;
  onExecutePayment: (
    amount: number,
    memo: string,
    metadata: Record<string, any>,
    onSuccess: () => void
  ) => void;
  onOrderCreated: (productName: string) => void;
}

export function SmartContractSection({
  isPro,
  onUpgradePro,
  onExecutePayment,
  onOrderCreated,
}: SmartContractSectionProps) {
  const [woodType, setWoodType] = useState<string>("خشب زان");
  const [finishing, setFinishing] = useState<string>("مطفي");
  const [dimensions, setDimensions] = useState<string>("200×100×75 سم");
  const [color, setColor] = useState<string>("بلوط طبيعي");
  const [shippingCity, setShippingCity] = useState<string>("دمياط");
  const [payMode, setPayMode] = useState<string>("دفع مجزأ 50%");
  const [contractTotal] = useState<number>(60);

  const handleActivateContract = () => {
    const dueAmount = payMode.includes("50%")
      ? Number((contractTotal * 0.5).toFixed(2))
      : contractTotal;

    onExecutePayment(
      dueAmount,
      `عقد تصنيع تامكو الذكي (${woodType} - ${shippingCity})`,
      {
        type: "smart_contract",
        woodType,
        finishing,
        dimensions,
        color,
        shippingCity,
        payMode,
      },
      () => {
        onOrderCreated(`تصنيع مخصص ${woodType} (${dimensions})`);
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <DesignStudioSection />

      <div className="rounded-xl border border-[#5C3A21]/20 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#5C3A21]">
            عقد التصنيع الذكي
          </h2>
          {!isPro && (
            <button
              onClick={onUpgradePro}
              className="rounded-lg bg-[#5C3A21] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
            >
              ترقية استوديو 3D الاحترافي (10 Pi)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">نوع الخشب</label>
            <input
              value={woodType}
              onChange={(e) => setWoodType(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              التشطيب والدهان
            </label>
            <input
              value={finishing}
              onChange={(e) => setFinishing(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">الأبعاد</label>
            <input
              dir="ltr"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">اللون</label>
            <input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              مدينة الشحن
            </label>
            <input
              value={shippingCity}
              onChange={(e) => setShippingCity(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              خطة الدفع
            </label>
            <select
              value={payMode}
              onChange={(e) => setPayMode(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm"
            >
              <option value="دفع مجزأ 50%">
                50% دفعة تصميم + 40% تصنيع + 10% ضمان استلام
              </option>
              <option value="دفع كامل 100%">دفع كامل 100%</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#5C3A21]/10">
          <div>
            <span className="text-xs text-muted-foreground">
              التكلفة التقديرية:{" "}
            </span>
            <span dir="ltr" className="font-bold text-lg text-[#5C3A21]">
              {contractTotal} Pi
            </span>
          </div>
          <button
            onClick={handleActivateContract}
            className="rounded-lg bg-[#5C3A21] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            توقيع العقد والدفع بعملة Pi
          </button>
        </div>
      </div>
    </div>
  );
}
