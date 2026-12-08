"use client";

import React, { useState } from "react";
import { resolvePiContractSettlement, getPiMarketConfig } from "../../lib/pi-liquidity-router";

interface PiLiveApprovalProps {
  contractId: string;
  itemName: string;
  piUsername: string;
  clientPhone: string;
  baseInternalPiPrice: number;
  hasPiWalletBalance: boolean;
  onApproved: (settlementDetails: {
    finalPiRequired: number;
    appliedRateUsd: number;
    methodTitle: string;
    egpEquivalent: string;
    approvedAt: string;
  }) => void;
}

export const PiLiveApprovalGate: React.FC<PiLiveApprovalProps> = ({
  contractId,
  itemName,
  piUsername,
  clientPhone,
  baseInternalPiPrice,
  hasPiWalletBalance,
  onApproved,
}) => {
  const [isApproved, setIsApproved] = useState(false);
  const [approvalTimestamp, setApprovalTimestamp] = useState("");
  const [confirmationMessage, setConfirmationMessage] = useState("");

  const cfg = getPiMarketConfig();
  const settlement = resolvePiContractSettlement(
    baseInternalPiPrice,
    hasPiWalletBalance ? baseInternalPiPrice : 0,
    !hasPiWalletBalance
  );

  // دالة تنفيذ الموافقة وتفعيل العقد وإرسال الرسالة
  const handleConfirmAndActivate = () => {
    const now = new Date();
    const timeStr = now.toLocaleString("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    // صياغة رسالة التأكيد الرسمية للعميل
    const msg = `✅ تم تفعيل واعتماد عقدك لدى TAMCO Furniture & 3D Studio
• رقم العقد: ${contractId}
• العضو المعتمد: ${piUsername}
• البند المتعاقد عليه: ${itemName}
• السعر اللحظي المعتمد: ${settlement.piRequired} Pi (بسعر صرف 1 Pi = $${settlement.appliedPiRateUsd})
• المعادل النقدي: ${settlement.currenciesBreakdown.egp} ج.م / $${settlement.totalUsd} USD
• آلية التنفيذ: ${settlement.methodTitleAr}
• توقيت الموافقة والتفعيل: ${timeStr}
شكراً لثقتكم في تامكو - دمياط الجديدة.`;

    setApprovalTimestamp(timeStr);
    setConfirmationMessage(msg);
    setIsApproved(true);

    // تمرير بيانات الاعتماد لتفعيل العقد والطباعة
    onApproved({
      finalPiRequired: settlement.piRequired,
      appliedRateUsd: settlement.appliedPiRateUsd,
      methodTitle: settlement.methodTitleAr,
      egpEquivalent: settlement.currenciesBreakdown.egp,
      approvedAt: timeStr,
    });
  };

  // إذا تمت الموافقة بالفعل، نعرض رسالة التفعيل وزر إرسالها للعميل
  if (isApproved) {
    const cleanPhone = clientPhone.replace(/\D/g, "");
    const whatsappUrl = `https://wa.me${cleanPhone.startsWith("2") ? cleanPhone : `2${cleanPhone}`}?text=${encodeURIComponent(confirmationMessage)}`;

    return (
      <div className="p-4 bg-[#F3FAF7] border-2 border-[#065439] rounded-xl space-y-3 print:hidden">
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#065439]/20 pb-2">
          <div className="flex items-center gap-2 text-[#065439] font-bold text-sm">
            <span>✅ تم اعتماد السعر اللحظي وتفعيل العقد بنجاح</span>
          </div>
          <span className="text-[11px] bg-white px-2.5 py-1 rounded border border-[#065439] text-[#3D2414]" dir="ltr">
            {approvalTimestamp}
          </span>
        </div>

        {/* نص رسالة التأكيد المرسلة للعميل */}
        <div className="bg-white p-3 rounded-lg border border-[#D8C7B4] text-xs text-[#3D2414] whitespace-pre-line leading-relaxed">
          {confirmationMessage}
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#065439] text-white text-xs font-bold rounded-lg hover:bg-[#086e4b] transition"
          >
            📲 إرسال نسخة الرسالة لواتساب العميل فوراً
          </a>
        </div>
      </div>
    );
  }

  // قبل الموافقة: رسالة السعر اللحظي وإيقاف الشراء حتى الموافقة
  return (
    <div className="p-5 bg-[#FFFDF9] border-2 border-[#C88A4B] rounded-xl shadow-md space-y-4 print:hidden">
      <div className="flex items-center justify-between border-b border-[#D8C7B4] pb-2.5">
        <h3 className="text-base font-bold text-[#3D2414]">
          ⏳ إشعار السعر اللحظي والموافقة قبل الشراء (شبكة Pi)
        </h3>
        <span className="text-[11px] font-bold bg-[#FAF7F2] text-[#C88A4B] px-2.5 py-1 rounded border border-[#C88A4B]">
          يتطلب موافقتك لتفعيل العقد
        </span>
      </div>

      {/* تفاصيل الرسالة اللحظية للعميل */}
      <div className="text-xs text-[#3D2414] space-y-2 leading-relaxed">
        <p>
          مرحباً <strong dir="ltr" className="text-[#065439]">{piUsername}</strong>، تم احتساب السعر اللحظي لبند{" "}
          <strong>({itemName})</strong> وفقاً لحالة محفظتك وأسعار الصرف الحالية:
        </p>

        <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#D8C7B4] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <span className="text-[#6B5344] block text-[11px]">الكمية اللحظية المطلوبة:</span>
            <strong dir="ltr" className="text-lg text-[#065439]">
              {settlement.piRequired} Pi
            </strong>
          </div>
          <div>
            <span className="text-[#6B5344] block text-[11px]">سعر الصرف اللحظي المطبق:</span>
            <strong dir="ltr" className="text-sm text-[#3D2414]">
              1 Pi = ${settlement.appliedPiRateUsd} USD
            </strong>
            <span className="block text-[10px] text-[#6B5344]">
              ({hasPiWalletBalance ? "سعر الشبكة الداخلي" : "سعر المنصات اليومي"})
            </span>
          </div>
          <div>
            <span className="text-[#6B5344] block text-[11px]">المعادل النقدي اليومي:</span>
            <strong className="text-sm text-[#3D2414]">
              {settlement.currenciesBreakdown.egp} ج.م
            </strong>
            <span className="block text-[10px] text-[#6B5344]" dir="ltr">
              (${settlement.totalUsd} USD)
            </span>
          </div>
        </div>

        {/* توضيح مصدر التغطية */}
        <div className="p-2.5 rounded bg-[#F3FAF7] border border-[#065439]/30 text-[#065439] font-semibold">
          ℹ️ آلية التنفيذ: {settlement.methodTitleAr}
          {!hasPiWalletBalance && (
            <span className="block text-[11px] font-normal mt-0.5 text-[#3D2414]">
              * نظراً لعدم توفر رصيد Pi كافٍ في محفظتك، سيقوم التطبيق بتغطية الكمية{" "}
              {cfg.appTreasuryPiBalance >= settlement.piRequired
                ? "من محفظة التطبيق مباشرة"
                : "عبر الشراء الفوري من المنصات العالمية"}{" "}
              مقابل السداد النقدي.
            </span>
          )}
        </div>
      </div>

      {/* زر الموافقة الصريحة لتفعيل الشراء والعقد */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8C7B4]">
        <span className="text-[11px] text-[#6B5344]">
          * لن يتم خصم أي مبلغ أو إصدار العقد النهائي إلا بعد ضغطك على زر الموافقة.
        </span>
        <button
          type="button"
          onClick={handleConfirmAndActivate}
          className="px-6 py-2.5 bg-[#065439] text-white text-xs sm:text-sm font-bold rounded-lg shadow hover:bg-[#086e4b] transition cursor-pointer"
        >
          ✓ أوافق على السعر اللحظي وأفعّل العقد الآن
        </button>
      </div>
    </div>
  );
};