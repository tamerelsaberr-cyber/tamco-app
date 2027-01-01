"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Printer, CheckCircle2 } from "lucide-react";
import { ContractMilestones } from "./contract-milestones";
import { ContractDualModeBox } from "./ContractDualModeBox";

interface SmartContractSectionProps {
  isPro: boolean;
  onUpgradePro: () => void;
  onExecutePayment: (amount: number, memo: string, metadata: Record<string, any>, onSuccess: () => void) => void;
  onOrderCreated: (productName: string) => void;
}

export function SmartContractSection({
  isPro,
  onUpgradePro,
  onExecutePayment,
  onOrderCreated,
}: SmartContractSectionProps) {
  const [clientMode, setClientMode] = useState<"cash" | "pi">("cash");
  const [shortfallOption, setShortfallOption] = useState<"cash_diff" | "app_cover">("app_cover");
  const [woodType, setWoodType] = useState("خشب زان أحمر روماني");
  const [finishing, setFinishing] = useState("مطفي (Matte)");
  const [dimensions, setDimensions] = useState("200×100×75 سم");
  const [color, setColor] = useState("بلوط طبيعي");
  const [shippingCity, setShippingCity] = useState("دمياط");
  const [isDownPaymentPaid, setIsDownPaymentPaid] = useState(false);

  const contractTotalPi = 60;
  const contractTotalEgp = 18000;
  const downPaymentPi = 30;
  const downPaymentEgp = 9000;

  const handlePayDownPayment = () => {
    if (clientMode === "cash") {
      setIsDownPaymentPaid(true);
      onOrderCreated(`عقد تصنيع كاش (مقدم 50% - ${downPaymentEgp} ج.م): ${woodType}`);
      return;
    }
    onExecutePayment(
      downPaymentPi,
      `دفعة مقدمة 50% عقد تصنيع تامكو (${woodType})`,
      { type: "smart_contract_downpayment", clientMode, shortfallOption, woodType, finishing, dimensions, color, shippingCity },
      () => {
        setIsDownPaymentPaid(true);
        onOrderCreated(`عقد تصنيع Pi (مقدم 50%): ${woodType}`);
      }
    );
  };

  const handleApproveStage = (stageTitle: string, stageAmount: number) => {
    if (clientMode === "cash") {
      const egpStage = Math.round((stageAmount / contractTotalPi) * contractTotalEgp);
      onOrderCreated(`تم اعتماد وسداد ${stageTitle} نقداً (${egpStage} ج.م)`);
      return;
    }
    onExecutePayment(
      stageAmount,
      `تصديق وخصم ${stageTitle} - عقد تامكو`,
      { type: "smart_contract_milestone", stageTitle, stageAmount, shortfallOption },
      () => onOrderCreated(`تم تصديق ${stageTitle} (${stageAmount} Pi)`)
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6" dir="rtl">
      <div className="rounded-xl border-2 border-[#B48A3E]/50 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[#5C3A21]">عقد التصنيع المعتمد (50% مقدم + مراحل موثقة)</h2>
          <div className="flex items-center gap-2 print:hidden">
            <Link href="/studio" className="inline-flex items-center gap-1.5 rounded-lg bg-[#05C3A2] px-3 py-1.5 text-xs font-bold text-white">
              <Compass className="w-3.5 h-3.5" />
              <span>استوديو التصميم 3D</span>
            </Link>
            {clientMode === "pi" && !isPro && (
              <button type="button" onClick={onUpgradePro} className="rounded-lg bg-[#5C3A21] px-3 py-1.5 text-xs font-semibold text-white">
                ترقية استوديو 3D (10 Pi)
              </button>
            )}
          </div>
        </div>

        <ContractDualModeBox
          clientMode={clientMode}
          setClientMode={setClientMode}
          shortfallOption={shortfallOption}
          setShortfallOption={setShortfallOption}
          disabled={isDownPaymentPaid}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-medium mb-1">نوع الخشب</label>
            <select disabled={isDownPaymentPaid} value={woodType} onChange={(e) => setWoodType(e.target.value)} className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2">
              <option value="خشب زان أحمر روماني">خشب زان أحمر روماني</option>
              <option value="خشب أرو طبيعي">خشب أرو طبيعي</option>
              <option value="خشب سويد مجفف">خشب سويد مجفف</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">التشطيب والدهان</label>
            <select disabled={isDownPaymentPaid} value={finishing} onChange={(e) => setFinishing(e.target.value)} className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2">
              <option value="مطفي (Matte)">مطفي (Matte)</option>
              <option value="نصف لامع (Satin)">نصف لامع (Satin)</option>
              <option value="أستر طبيعي">أستر طبيعي</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">الأبعاد</label>
            <input dir="ltr" disabled={isDownPaymentPaid} value={dimensions} onChange={(e) => setDimensions(e.target.value)} className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">اللون</label>
            <input disabled={isDownPaymentPaid} value={color} onChange={(e) => setColor(e.target.value)} className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-1">مدينة الشحن</label>
            <input disabled={isDownPaymentPaid} value={shippingCity} onChange={(e) => setShippingCity(e.target.value)} className="w-full rounded-lg border bg-[#F9F6F0]/50 px-3 py-2" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#5C3A21]/10">
          <div className="space-y-1">
            <div className="text-xs text-stone-600">
              طريقة الدفع: <strong className="text-[#5C3A21]">{clientMode === "cash" ? "دفع نقدي كاش / تحويل بنكي (ج.م فقط)" : "شبكة Pi Network"}</strong>
            </div>
            <div className="text-xs text-stone-600">
              الإجمالي: <strong>{clientMode === "cash" ? `${contractTotalEgp.toLocaleString()} ج.م` : `${contractTotalPi} Pi`}</strong>
            </div>
            <div className="text-sm font-bold text-[#065439]">
              المقدم المطلوب الآن (50%): <span>{clientMode === "cash" ? `${downPaymentEgp.toLocaleString()} ج.م كاش` : `${downPaymentPi} Pi`}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" disabled={isDownPaymentPaid} onClick={handlePayDownPayment} className="inline-flex items-center gap-1.5 rounded-lg bg-[#5C3A21] disabled:bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white">
              {isDownPaymentPaid && <CheckCircle2 className="w-4 h-4" />}
              <span>{isDownPaymentPaid ? "تم سداد المقدم (50%)" : clientMode === "cash" ? `اعتماد وسداد المقدم (${downPaymentEgp.toLocaleString()} ج.م)` : `توقيع وسداد 50% (${downPaymentPi} Pi)`}</span>
            </button>
            {isDownPaymentPaid && (
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg border border-[#5C3A21] bg-white px-4 py-2.5 text-sm font-bold text-[#5C3A21] print:hidden">
                <Printer className="w-4 h-4" />
                <span>طباعة العقد</span>
              </button>
            )}
          </div>
        </div>

        <ContractMilestones
          totalAmount={clientMode === "cash" ? contractTotalEgp : contractTotalPi}
          isDownPaymentPaid={isDownPaymentPaid}
          onApproveStage={handleApproveStage}
        />
      </div>
    </div>
  );
}