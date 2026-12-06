"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Printer, CheckCircle2 } from "lucide-react";
import { ContractMilestones } from "./contract-milestones";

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
  const [woodType, setWoodType] = useState<string>("خشب زان أحمر روماني");
  const [finishing, setFinishing] = useState<string>("مطفي (Matte)");
  const [dimensions, setDimensions] = useState<string>("200×100×75 سم");
  const [color, setColor] = useState<string>("بلوط طبيعي");
  const [shippingCity, setShippingCity] = useState<string>("دمياط");
  const [contractTotal] = useState<number>(60);
  const [isDownPaymentPaid, setIsDownPaymentPaid] = useState<boolean>(false);

  const downPaymentAmount = Number((contractTotal * 0.5).toFixed(2));

  const handlePayDownPayment = () => {
    onExecutePayment(
      downPaymentAmount,
      `دفعة مقدمة 50% عقد تصنيع تامكو (${woodType} - ${shippingCity})`,
      {
        type: "smart_contract_downpayment",
        woodType,
        finishing,
        dimensions,
        color,
        shippingCity,
      },
      () => {
        setIsDownPaymentPaid(true);
        onOrderCreated(`عقد تصنيع (مقدم 50%): ${woodType} (${dimensions})`);
      }
    );
  };

  const handleApproveStage = (stageTitle: string, stageAmount: number) => {
    onExecutePayment(
      stageAmount,
      `تصديق وخصم ${stageTitle} - عقد تامكو`,
      { type: "smart_contract_milestone", stageTitle, stageAmount },
      () => {
        onOrderCreated(`تم تصديق ${stageTitle} (${stageAmount} Pi)`);
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="rounded-xl border border-[#5C3A21]/20 bg-white p-6 shadow-sm space-y-4">
        {/* ترويسة رسمية تظهر فقط عند الطباعة */}
        <div className="hidden print:flex items-center justify-between border-b-2 border-[#5C3A21] pb-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-[#5C3A21]">
              TAMCO - تامكو للأثاث والتصميم
            </h1>
            <p className="text-xs text-stone-600">
              عقد تصنيع ذكي موثق ومعتمد إلكترونيًا
            </p>
          </div>
          <div className="text-left text-xs text-stone-600">
            <p>تاريخ الطباعة: {new Date().toLocaleDateString("ar-EG")}</p>
            <p className="font-bold text-emerald-700">الحالة: معتمد ومفعّل</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[#5C3A21]">
            عقد التصنيع الذكي (50% مقدم + مراحل موثقة)
          </h2>
          {/* أزرار الاستوديو والترقية تختفي عند الطباعة */}
          <div className="flex items-center gap-2 print:hidden">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#05C3A2] px-3 py-1.5 text-xs font-bold text-white hover:opacity-90"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>فتح استوديو التصميم 3D</span>
            </Link>
            {!isPro && (
              <button
                type="button"
                onClick={onUpgradePro}
                className="rounded-lg bg-[#5C3A21] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
              >
                ترقية استوديو 3D الاحترافي (10 Pi)
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">نوع الخشب</label>
            <select
              disabled={isDownPaymentPaid}
              value={woodType}
              onChange={(e) => setWoodType(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm disabled:opacity-80"
            >
              <option value="خشب زان أحمر روماني">خشب زان أحمر روماني</option>
              <option value="خشب أرو طبيعي">خشب أرو طبيعي</option>
              <option value="خشب سويد مجفف">خشب سويد مجفف</option>
              <option value="MDF إسباني معالج">MDF إسباني معالج</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              التشطيب والدهان
            </label>
            <select
              disabled={isDownPaymentPaid}
              value={finishing}
              onChange={(e) => setFinishing(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm disabled:opacity-80"
            >
              <option value="مطفي (Matte)">مطفي (Matte)</option>
              <option value="نصف لامع (Satin)">نصف لامع (Satin)</option>
              <option value="لامع (High Gloss)">لامع (High Gloss)</option>
              <option value="أستر طبيعي">أستر طبيعي</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">الأبعاد</label>
            <input
              dir="ltr"
              disabled={isDownPaymentPaid}
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm disabled:opacity-80"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">اللون</label>
            <input
              disabled={isDownPaymentPaid}
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm disabled:opacity-80"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-1">
              مدينة الشحن
            </label>
            <input
              disabled={isDownPaymentPaid}
              value={shippingCity}
              onChange={(e) => setShippingCity(e.target.value)}
              className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2 text-sm disabled:opacity-80"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#5C3A21]/10">
          <div>
            <div className="text-xs text-muted-foreground">
              السعر النهائي الإجمالي للعقد:{" "}
              <strong dir="ltr">{contractTotal} Pi</strong>
            </div>
            <div className="text-sm font-bold text-[#065439]">
              الدفعة المقدمة المطلوبة الآن (50%):{" "}
              <span dir="ltr">{downPaymentAmount} Pi</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isDownPaymentPaid}
              onClick={handlePayDownPayment}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5C3A21] disabled:bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              {isDownPaymentPaid && <CheckCircle2 className="w-4 h-4" />}
              <span>
                {isDownPaymentPaid
                  ? "تم سداد المقدم (50%) وتفعيل العقد"
                  : `توقيع العقد وسداد 50% (${downPaymentAmount} Pi)`}
              </span>
            </button>

            {/* زر الطباعة يظهر فقط بعد الاعتماد وسداد المقدم */}
            {isDownPaymentPaid && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#5C3A21] bg-white px-4 py-2.5 text-sm font-bold text-[#5C3A21] hover:bg-[#F9F6F0] print:hidden"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة العقد</span>
              </button>
            )}
          </div>
        </div>

        <ContractMilestones
          totalAmount={contractTotal}
          isDownPaymentPaid={isDownPaymentPaid}
          onApproveStage={handleApproveStage}
        />
      </div>
    </div>
  );
}