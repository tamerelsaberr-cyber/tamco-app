"use client";

import React, { useState } from "react";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { TamcoUniversalPrintWrapper } from "./tamco-universal-print";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

export interface ShowroomCardItem {
  id: string;
  title: string;
  showroomName: string;
  location?: string;
  dimensions: string;
  woodType: string;
  finishType: string;
  basePiPrice: number;
  imageUrl?: string;
  hasAnnualDiscount?: boolean;
}

interface ShowroomAdCardProps {
  item: ShowroomCardItem;
}

export const ShowroomAdCard: React.FC<ShowroomAdCardProps> = ({ item }) => {
  const { isAuthenticated } = usePiAuth();
  const [showPrintContract, setShowPrintContract] = useState(false);
  const [applyAnnual50Discount, setApplyAnnual50Discount] = useState(true);
  const [clientName, setClientName] = useState("عميل المعرض");
  const [clientPhone, setClientPhone] = useState("01000000000");

  const cfg = getPiMarketConfig();

  // حساب السعر النهائي بعد خصم الـ 50% السنوي (إن وجد)
  const finalPiPrice = applyAnnual50Discount
    ? Number((item.basePiPrice * 0.5).toFixed(2))
    : item.basePiPrice;

  // السعر الكاش بالجنيه المصري للعميل الخارجي
  const baseEgpCash = Math.round(
    item.basePiPrice * cfg.internalNetworkRateUsd * cfg.usdToEgpRate
  );
  const discountedEgpCash = Math.round(
    finalPiPrice * cfg.internalNetworkRateUsd * cfg.usdToEgpRate
  );

  return (
    <div
      dir="rtl"
      className="bg-white border border-[#D8C7B4] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
    >
      {/* صورة الغرفة / المعرض */}
      {item.imageUrl && (
        <div className="relative h-48 w-full bg-[#FAF7F2]">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 right-3 bg-[#3D2414]/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            {item.showroomName}
          </span>
          <span className="absolute bottom-3 left-3 bg-[#065439] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            خصم 50% مع الباقة السنوية
          </span>
        </div>
      )}

      {/* تفاصيل القطعة */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-base font-bold text-[#3D2414]">{item.title}</h3>
          <div className="text-xs text-[#6B5344] mt-1 flex flex-wrap gap-2">
            <span>
              • الخشب: <strong>{item.woodType}</strong>
            </span>
            <span>
              • التشطيب: <strong>{item.finishType}</strong>
            </span>
          </div>
          <div className="text-xs text-[#6B5344] mt-0.5">
            • المقاسات:{" "}
            <span dir="ltr" className="font-semibold">
              {item.dimensions}
            </span>
          </div>
        </div>

        {/* عرض السعر المعزول حسب نوع المستخدم */}
        <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#D8C7B4] flex justify-between items-center">
          <div>
            <span className="text-[11px] text-[#6B5344] block">
              {isAuthenticated
                ? "السعر المعتمد لأعضاء Pi:"
                : "السعر النقدي (كاش):"}
            </span>
            {isAuthenticated ? (
              <div className="flex items-baseline gap-2">
                <strong dir="ltr" className="text-lg text-[#065439]">
                  {finalPiPrice} Pi
                </strong>
                {applyAnnual50Discount && (
                  <span dir="ltr" className="text-xs line-through text-[#6B5344]">
                    {item.basePiPrice} Pi
                  </span>
                )}
              </div>
            ) : (
              <div className="flex items-baseline gap-2">
                <strong className="text-lg text-[#065439]">
                  {discountedEgpCash.toLocaleString("en-US")} ج.م
                </strong>
                {applyAnnual50Discount && (
                  <span className="text-xs line-through text-[#6B5344]">
                    {baseEgpCash.toLocaleString("en-US")} ج.م
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowPrintContract(!showPrintContract)}
            className="px-3.5 py-2 bg-[#3D2414] text-white text-xs font-bold rounded-lg hover:bg-[#52321D] transition cursor-pointer"
          >
            {showPrintContract ? "✕ إغلاق العقد" : "🖨️ تعاقد وطباعة"}
          </button>
        </div>

        {/* نافذة العقد والطباعة الفورية للغرفة */}
        {showPrintContract && (
          <div className="mt-4 pt-4 border-t-2 border-[#C88A4B] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 print:hidden">
              <input
                type="text"
                placeholder="اسم العميل / المعرض"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="p-2 border border-[#D8C7B4] rounded text-xs"
              />
              <input
                type="text"
                placeholder="رقم الواتساب"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="p-2 border border-[#D8C7B4] rounded text-xs"
                dir="ltr"
              />
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#065439] bg-[#F3FAF7] p-2 rounded border border-[#065439]/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={applyAnnual50Discount}
                  onChange={(e) => setApplyAnnual50Discount(e.target.checked)}
                />
                تطبيق خصم الباقة السنوية (50%)
              </label>
            </div>

            <TamcoUniversalPrintWrapper
              section="showroom"
              documentTitle={`عقد ومقايسة: ${item.title}`}
              documentSubtitle={`معرض: ${item.showroomName} • قسم المعارض والتعاقدات`}
              basePiPrice={finalPiPrice}
              clientInfo={{
                clientName,
                clientPhone,
                woodType: item.woodType,
                finishType: item.finishType,
                deliveryDays: 25,
              }}
            >
              <table className="w-full border-collapse text-xs mb-3">
                <thead>
                  <tr className="bg-[#FAF7F2]">
                    <th className="border border-[#D8C7B4] p-2">القطعة / الغرفة</th>
                    <th className="border border-[#D8C7B4] p-2">المقاسات</th>
                    <th className="border border-[#D8C7B4] p-2">نوع الخشب</th>
                    <th className="border border-[#D8C7B4] p-2">الخصم المطبق</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-[#D8C7B4] p-2 font-bold text-center">
                      {item.title}
                    </td>
                    <td className="border border-[#D8C7B4] p-2 text-center" dir="ltr">
                      {item.dimensions}
                    </td>
                    <td className="border border-[#D8C7B4] p-2 text-center">
                      {item.woodType}
                    </td>
                    <td className="border border-[#D8C7B4] p-2 text-center font-bold text-[#065439]">
                      {applyAnnual50Discount
                        ? "خصم 50% (الباقة السنوية)"
                        : "السعر الأساسي"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </TamcoUniversalPrintWrapper>
          </div>
        )}
      </div>
    </div>
  );
};