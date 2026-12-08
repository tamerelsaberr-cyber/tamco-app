"use client";

import React, { useState } from "react";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { TamcoOfficialDocument, ClientAndSpecsInfo } from "./tamco-official-document";
import { TamcoExternalDocument } from "./tamco-external-document";
import { MultiCurrencyPrintBox } from "./multi-currency-print-box";
import { PiLiveApprovalGate } from "./pi-live-approval-modal";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

export type AppSectionType = "showroom" | "studio3d" | "workshop" | "contract";

export interface UniversalPrintProps {
  section: AppSectionType;
  documentTitle: string;
  documentSubtitle: string;
  basePiPrice: number;
  clientInfo: ClientAndSpecsInfo;
  children: React.ReactNode;
}

export const TamcoUniversalPrintWrapper: React.FC<UniversalPrintProps> = ({
  section,
  documentTitle,
  documentSubtitle,
  basePiPrice,
  clientInfo,
  children,
}) => {
  const { isAuthenticated, username, hasPiWalletBalance, setHasPiWalletBalance } = usePiAuth();
  const [liveApprovalData, setLiveApprovalData] = useState<{
    finalPiRequired: number;
    appliedRateUsd: number;
    methodTitle: string;
    egpEquivalent: string;
    approvedAt: string;
  } | null>(null);

  const cfg = getPiMarketConfig();
  const cashEgpAmount = Math.round(basePiPrice * cfg.internalNetworkRateUsd * cfg.usdToEgpRate);

  const sectionCodes: Record<AppSectionType, string> = {
    showroom: "SHW",
    studio3d: "3DS",
    workshop: "WRK",
    contract: "CNT",
  };

  const prefix = isAuthenticated ? `PI-${sectionCodes[section]}` : `CASH-${sectionCodes[section]}`;
  const referenceId = `${prefix}-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
  const verificationUrl = `https://tamco-studio.com{referenceId}`;

  // 1. مسار العميل الخارجي (كاش فقط والعملات اليومية بدون أي ذكر لـ Pi)
  if (!isAuthenticated) {
    return (
      <TamcoExternalDocument
        title={documentTitle}
        subtitle={documentSubtitle}
        referenceId={referenceId}
        verificationUrl={verificationUrl}
        totalEgpAmount={cashEgpAmount}
        clientInfo={clientInfo}
      >
        {children}
        <MultiCurrencyPrintBox isPiMember={false} baseAmount={cashEgpAmount} />
      </TamcoExternalDocument>
    );
  }

  // 2. مسار مشترك شبكة Pi المعتمد (يتطلب الموافقة على السعر اللحظي أولاً)
  return (
    <div className="space-y-4">
      {!liveApprovalData && (
        <div className="p-3 bg-[#FAF7F2] border border-[#D8C7B4] rounded-lg flex flex-wrap justify-between items-center gap-2 text-xs print:hidden">
          <span className="font-bold text-[#3D2414]">
            حدد حالة محفظتك لحساب السعر اللحظي ({username}):
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setHasPiWalletBalance(true)}
              className={`px-3 py-1.5 rounded font-bold cursor-pointer ${
                hasPiWalletBalance
                  ? "bg-[#065439] text-white"
                  : "bg-white text-[#3D2414] border border-[#D8C7B4]"
              }`}
            >
              ✓ يوجد رصيد Pi في محفظتي
            </button>
            <button
              type="button"
              onClick={() => setHasPiWalletBalance(false)}
              className={`px-3 py-1.5 rounded font-bold cursor-pointer ${
                !hasPiWalletBalance
                  ? "bg-[#3D2414] text-white"
                  : "bg-white text-[#3D2414] border border-[#D8C7B4]"
              }`}
            >
              💵 سأدفع كاش (شراء Pi من محفظة التطبيق / المنصات)
            </button>
          </div>
        </div>
      )}

      <PiLiveApprovalGate
        contractId={referenceId}
        itemName={documentTitle}
        piUsername={username || "@Pioneer"}
        clientPhone={clientInfo.clientPhone}
        baseInternalPiPrice={basePiPrice}
        hasPiWalletBalance={hasPiWalletBalance}
        onApproved={(details) => setLiveApprovalData(details)}
      />

      {liveApprovalData && (
        <TamcoOfficialDocument
          title={documentTitle}
          subtitle={`${documentSubtitle} • معتمد لحظياً (${liveApprovalData.approvedAt})`}
          referenceId={referenceId}
          verificationUrl={verificationUrl}
          internalPiAmount={basePiPrice}
          clientInfo={{
            ...clientInfo,
            clientName: `${clientInfo.clientName} (${username})`,
          }}
        >
          {children}
          <MultiCurrencyPrintBox
            isPiMember={true}
            baseAmount={basePiPrice}
            clientPiBalance={hasPiWalletBalance ? basePiPrice : 0}
            payCashIfNoPi={!hasPiWalletBalance}
          />
        </TamcoOfficialDocument>
      )}
    </div>
  );
};