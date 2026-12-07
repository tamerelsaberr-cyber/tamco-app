"use client";

import React from "react";
import { useCncStore } from "../../hooks/use-cnc-store";
import { buildCncAccountingAndContract } from "../../lib/cnc/cnc-integration-engine";

export function CncContractPrintBox() {
  const { selectedDesign, uploadedFileName, wood, bit, widthMm, heightMm, depthMm, quote } = useCncStore();
  const designTitle = uploadedFileName || selectedDesign.titleAr;

  const { ledger, milestones, woodNameAr, bitNameAr } = buildCncAccountingAndContract({
    designTitle,
    wood,
    bit,
    widthMm,
    heightMm,
    depthMm,
    quote,
  });

  const handlePrintWorkOrder = () => {
    const printWindow = window.open("", "_blank", "width=800,height=700");
    if (!printWindow) return;

    printWindow.document.write(`
      <html dir="rtl" lang="ar">
        <head>
          <title>أمر شغل CNC - ${ledger.workOrderId}</title>
          <style>
            body { font-family: Tahoma, Arial, sans-serif; padding: 24px; color: #222; }
            .header { border-bottom: 2px solid #3D2414; padding-bottom: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; }
            table { width: 100%; border-collapse: collapse; margin-top: 12px; }
            th, td { border: 1px solid #ccc; padding: 10px; text-align: right; font-size: 13px; }
            th { background: #FAF7F2; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h2>منصة تامكو للأثاث والتصنيع الرقمي (TAMCO CNC)</h2>
              <p>أمر تشغيل ماكينة راوتر / ليزر وقائمة تقطيع هندسية</p>
            </div>
            <div>
              <strong>رقم الأمر: ${ledger.workOrderId}</strong><br/>
              <span>التاريخ: ${new Date().toLocaleDateString("ar-EG")}</span>
            </div>
          </div>
          <table>
            <tr><th>اسم التصميم / الملف</th><td>${designTitle}</td></tr>
            <tr><th>نوع الخشب المطلوب</th><td>${woodNameAr}</td></tr>
            <tr><th>الأبعاد وعمق الحفر</th><td>${widthMm} × ${heightMm} مم | العمق: ${depthMm} مم</td></tr>
            <tr><th>البنطة المعتمدة (Router Bit)</th><td>${bitNameAr}</td></tr>
            <tr><th>وقت التشغيل المقدر</th><td>${quote.estimatedMinutes} دقيقة</td></tr>
            <tr><th>إجمالي قيمة العقد الذكي</th><td><strong>${ledger.netTotalPi} Pi</strong></td></tr>
          </table>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-[#E6DCD3] shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DCD3] pb-2">
        <h3 className="font-bold text-sm text-[#3D2414]">
          📑 العقد الذكي، التوزيع المحاسبي، وطباعة أمر الشغل
        </h3>
        <button
          type="button"
          onClick={handlePrintWorkOrder}
          className="px-3 py-1.5 rounded-xl bg-[#5C3A21] hover:bg-[#3D2414] text-white text-xs font-bold transition cursor-pointer"
        >
          🖨️ طباعة أمر الشغل (Work Order)
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#E6DCD3]">
          <p className="text-[10px] text-[#5C3A21]">حصة الورشة المنفذة</p>
          <p className="text-xs font-extrabold text-[#065439]">{ledger.workshopSharePi} Pi</p>
        </div>
        <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#E6DCD3]">
          <p className="text-[10px] text-[#5C3A21]">حقوق المصمم (Royalty)</p>
          <p className="text-xs font-extrabold text-[#3D2414]">{ledger.designerRoyaltyPi} Pi</p>
        </div>
        <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#E6DCD3]">
          <p className="text-[10px] text-[#5C3A21]">عمولة منصة تامكو</p>
          <p className="text-xs font-extrabold text-amber-800">{ledger.platformFeePi} Pi</p>
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#3D2414]">🛡️ مراحل الضمان في العقد الذكي ({ledger.workOrderId}):</p>
        {milestones.map((m) => (
          <div
            key={m.step}
            className="flex items-center justify-between text-[11px] bg-[#FAF7F2] px-3 py-2 rounded-xl border border-[#E6DCD3]"
          >
            <span>
              <strong>المرحلة {m.step}:</strong> {m.titleAr}
            </span>
            <span className="font-bold text-[#065439]">
              {m.percentage}% ({m.amountPi} Pi)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}