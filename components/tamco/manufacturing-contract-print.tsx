"use client";

import React, { useState } from "react";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { TamcoUniversalPrintWrapper } from "./tamco-universal-print";

export const ManufacturingContractPrint: React.FC = () => {
  const { isAuthenticated } = usePiAuth();
  const [clientName, setClientName] = useState("شركة / عميل تصنيع");
  const [clientPhone, setClientPhone] = useState("01000000000");
  const [projectDetails, setProjectDetails] = useState("تصنيع طقم أثاث كامل حسب التصميم");
  const [woodType, setWoodType] = useState("زان أحمر روماني مجفف + كونتر طبيعي");
  const [finishType, setFinishType] = useState("دهان دوكو فرن / أستر مط");
  const [basePiCost, setBasePiCost] = useState<number>(5);

  return (
    <div dir="rtl" className="p-4 bg-[#FAF7F2] border-t-2 border-[#C88A4B] space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-2 print:hidden">
        <h3 className="text-sm font-bold text-[#3D2414]">
          📋 بيانات عقد ومقايسة التصنيع للغير
        </h3>
        <span className="text-[11px] font-bold text-[#065439] bg-white px-2.5 py-1 rounded border border-[#D8C7B4]">
          {isAuthenticated ? "تسعير أعضاء شبكة Pi" : "تسعير نقدي (كاش) بالعملات اليومية"}
        </span>
      </div>

      {/* حقول إدخال مواصفات التصنيع (تختفي عند الطباعة) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 print:hidden">
        <input
          type="text"
          placeholder="اسم العميل / الشركة"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          className="p-2 border border-[#D8C7B4] rounded bg-white text-xs"
        />
        <input
          type="text"
          placeholder="رقم الهاتف / واتساب"
          value={clientPhone}
          onChange={(e) => setClientPhone(e.target.value)}
          className="p-2 border border-[#D8C7B4] rounded bg-white text-xs"
          dir="ltr"
        />
        <input
          type="text"
          placeholder="وصف المشروع / القطع"
          value={projectDetails}
          onChange={(e) => setProjectDetails(e.target.value)}
          className="p-2 border border-[#D8C7B4] rounded bg-white text-xs"
        />
        <input
          type="text"
          placeholder="نوع الأخشاب"
          value={woodType}
          onChange={(e) => setWoodType(e.target.value)}
          className="p-2 border border-[#D8C7B4] rounded bg-white text-xs"
        />
        <input
          type="text"
          placeholder="نوع التشطيب والدهان"
          value={finishType}
          onChange={(e) => setFinishType(e.target.value)}
          className="p-2 border border-[#D8C7B4] rounded bg-white text-xs"
        />
        <div className="flex items-center gap-2 bg-white px-2.5 border border-[#D8C7B4] rounded">
          <span className="text-[11px] text-[#6B5344] shrink-0">وحدات المقايسة:</span>
          <input
            type="number"
            min={1}
            value={basePiCost}
            onChange={(e) => setBasePiCost(Math.max(1, Number(e.target.value)))}
            className="w-full p-1.5 text-xs font-bold text-[#065439] outline-none"
            dir="ltr"
          />
        </div>
      </div>

      {/* مكون الطباعة الرسمي الموحد */}
      <TamcoUniversalPrintWrapper
        section="workshop"
        documentTitle="عقد ومقايسة تصنيع للغير - TAMCO"
        documentSubtitle="قسم التصنيع والمقاولات والورش - دمياط الجديدة"
        basePiPrice={basePiCost}
        clientInfo={{
          clientName,
          clientPhone,
          woodType,
          finishType,
          deliveryDays: 30,
        }}
      >
        <table className="w-full border-collapse text-xs mb-3">
          <thead>
            <tr className="bg-[#FAF7F2]">
              <th className="border border-[#D8C7B4] p-2">بيان المشروع / التصنيع</th>
              <th className="border border-[#D8C7B4] p-2">نوع الأخشاب</th>
              <th className="border border-[#D8C7B4] p-2">التشطيب</th>
              <th className="border border-[#D8C7B4] p-2">مدة التنفيذ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-[#D8C7B4] p-2 font-bold text-center">{projectDetails}</td>
              <td className="border border-[#D8C7B4] p-2 text-center">{woodType}</td>
              <td className="border border-[#D8C7B4] p-2 text-center">{finishType}</td>
              <td className="border border-[#D8C7B4] p-2 text-center font-bold">30 يوم عمل</td>
            </tr>
          </tbody>
        </table>
      </TamcoUniversalPrintWrapper>
    </div>
  );
};