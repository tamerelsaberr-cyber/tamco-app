"use client";

import React from "react";
import {
  getPiMarketConfig,
  resolvePiContractSettlement,
} from "../../lib/pi-liquidity-router";

interface MultiCurrencyBoxProps {
  isPiMember: boolean;
  baseAmount: number;
  clientPiBalance?: number;
  payCashIfNoPi?: boolean;
}

export const MultiCurrencyPrintBox: React.FC<MultiCurrencyBoxProps> = ({
  isPiMember,
  baseAmount,
  clientPiBalance = 0,
  payCashIfNoPi = false,
}) => {
  const cfg = getPiMarketConfig();

  // المسار 1: العميل أو المعرض الخارجي (عملات دولية ومحلية فقط بدون ذكر Pi)
  if (!isPiMember) {
    const totalUsd = Number((baseAmount / cfg.dailyRates.EGP).toFixed(2));
    const totalSar = Math.round(totalUsd * cfg.dailyRates.SAR).toLocaleString("en-US");
    const totalAed = Math.round(totalUsd * cfg.dailyRates.AED).toLocaleString("en-US");
    const totalEur = Number((totalUsd * cfg.dailyRates.EUR).toFixed(2)).toLocaleString("en-US");

    return (
      <div className="no-break mt-4 p-3.5 border-[1.5px] border-[#3D2414] rounded-xl bg-[#FAF7F2]">
        <div className="text-xs font-bold text-[#3D2414] mb-2">
          القيمة التعاقدية المعتمدة بالعملات المحلية والدولية (وفق سعر صرف الدولار اليومي):
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs text-center">
          <div className="p-2 bg-white rounded border border-[#D8C7B4]">
            <div className="text-[#6B5344] text-[10px]">مصر (جنيه مصري)</div>
            <strong className="text-[#065439] text-sm">
              {Math.round(baseAmount).toLocaleString("en-US")} ج.م
            </strong>
          </div>
          <div className="p-2 bg-white rounded border border-[#D8C7B4]">
            <div className="text-[#6B5344] text-[10px]">السعر الدولي (دولار)</div>
            <strong dir="ltr" className="text-[#3D2414] text-sm">
              ${totalUsd.toLocaleString("en-US")} USD
            </strong>
          </div>
          <div className="p-2 bg-white rounded border border-[#D8C7B4]">
            <div className="text-[#6B5344] text-[10px]">السعودية (ريال)</div>
            <strong className="text-[#3D2414] text-sm">{totalSar} ر.س</strong>
          </div>
          <div className="p-2 bg-white rounded border border-[#D8C7B4]">
            <div className="text-[#6B5344] text-[10px]">الإمارات (درهم)</div>
            <strong className="text-[#3D2414] text-sm">{totalAed} د.إ</strong>
          </div>
          <div className="p-2 bg-white rounded border border-[#D8C7B4]">
            <div className="text-[#6B5344] text-[10px]">أوروبا (يورو)</div>
            <strong dir="ltr" className="text-[#3D2414] text-sm">€{totalEur}</strong>
          </div>
        </div>
        <div className="text-[10px] text-[#6B5344] mt-2">
          * الأسعار بالعملات الأجنبية محسوبة وفق سعر صرف الدولار الرسمي اليومي ومثبتة لمدة 24 ساعة.
        </div>
      </div>
    );
  }

  // المسار 2: مشترك شبكة Pi المعتمد (حساب التوجيه الذكي للمحفظة + العملات الدولية)
  const settlement = resolvePiContractSettlement(
    baseAmount,
    clientPiBalance,
    payCashIfNoPi
  );

  return (
    <div className="no-break mt-4 p-3.5 border-[1.5px] border-[#065439] rounded-xl bg-[#F3FAF7]">
      <div className="flex flex-wrap justify-between items-center border-b border-[#065439]/30 pb-1.5 mb-2 gap-1">
        <span className="text-xs font-bold text-[#065439]">
          بيان التسوية المالية المعتمد (شبكة Pi + أسعار العملات اليومية):
        </span>
        <span className="text-[10px] font-bold bg-white text-[#065439] px-2 py-0.5 rounded border border-[#065439]">
          {settlement.methodTitleAr}
        </span>
      </div>

      {/* تفاصيل تسعير الـ Pi حسب حالة المحفظة */}
      <div className="p-2.5 bg-white rounded-lg border border-[#065439]/40 mb-2.5 flex flex-wrap justify-between items-center text-xs">
        <div>
          <span className="text-[#6B5344]">المطلوب بعملة Pi: </span>
          <strong dir="ltr" className="text-base text-[#065439]">
            {settlement.piRequired} Pi
          </strong>
        </div>
        <div>
          <span className="text-[#6B5344]">سعر الصرف المطبق للـ Pi: </span>
          <strong dir="ltr" className="text-[#3D2414]">
            1 Pi = ${settlement.appliedPiRateUsd} USD
          </strong>
        </div>
        <div>
          <span className="text-[#6B5344]">آلية التنفيذ: </span>
          <strong className="text-[#065439]">
            {settlement.method === "INTERNAL_PI_WALLET" && "خصم من رصيد Pi"}
            {settlement.method === "APP_TREASURY_SWAP" && "توفير من محفظة التطبيق (كاش)"}
            {settlement.method === "EXTERNAL_EXCHANGE_BUY" && "شراء فوري من المنصات (كاش)"}
          </strong>
        </div>
      </div>

      {/* المعادل اليومي بالعملات في كل دولة */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs text-center">
        <div className="p-1.5 bg-white rounded border border-[#D8C7B4]">
          <div className="text-[#6B5344] text-[10px]">مصر (جنيه)</div>
          <strong className="text-[#3D2414]">{settlement.currenciesBreakdown.egp} ج.م</strong>
        </div>
        <div className="p-1.5 bg-white rounded border border-[#D8C7B4]">
          <div className="text-[#6B5344] text-[10px]">دولار أمريكي</div>
          <strong dir="ltr" className="text-[#3D2414]">${settlement.totalUsd} USD</strong>
        </div>
        <div className="p-1.5 bg-white rounded border border-[#D8C7B4]">
          <div className="text-[#6B5344] text-[10px]">السعودية (ريال)</div>
          <strong className="text-[#3D2414]">{settlement.currenciesBreakdown.sar} ر.س</strong>
        </div>
        <div className="p-1.5 bg-white rounded border border-[#D8C7B4]">
          <div className="text-[#6B5344] text-[10px]">الإمارات (درهم)</div>
          <strong className="text-[#3D2414]">{settlement.currenciesBreakdown.aed} د.إ</strong>
        </div>
        <div className="p-1.5 bg-white rounded border border-[#D8C7B4]">
          <div className="text-[#6B5344] text-[10px]">أوروبا (يورو)</div>
          <strong dir="ltr" className="text-[#3D2414]">€{settlement.currenciesBreakdown.eur}</strong>
        </div>
      </div>
    </div>
  );
};