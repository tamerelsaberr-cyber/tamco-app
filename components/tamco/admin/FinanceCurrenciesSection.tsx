"use client";
import React, { useState, useEffect } from "react";
import { DualWalletPanel } from "./DualWalletPanel";
import { LegalLedgerPanel, LegalLedgerEntry } from "./LegalLedgerPanel";

export function FinanceCurrenciesSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [piToUsd, setPiToUsd] = useState("40.00");
  const [piToEgp, setPiToEgp] = useState("2000.00");
  const [commissionRate, setCommissionRate] = useState("5");
  const [ledger, setLedger] = useState<LegalLedgerEntry[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tamco_finance_rates");
      if (saved) {
        const d = JSON.parse(saved);
        if (d.piToUsd) setPiToUsd(d.piToUsd);
        if (d.piToEgp) setPiToEgp(d.piToEgp);
        if (d.commissionRate) setCommissionRate(d.commissionRate);
      }
      const savedLedger = localStorage.getItem("tamco_legal_ledger");
      if (savedLedger) setLedger(JSON.parse(savedLedger));
    } catch {}
  }, []);

  const handleSaveRates = (e: React.FormEvent) => {
    e.preventDefault();
    try { localStorage.setItem("tamco_finance_rates", JSON.stringify({ piToUsd, piToEgp, commissionRate })); } catch {}
    onStatus(`تم اعتماد أسعار الصرف: 1 Pi = ${piToEgp} ج.م / ${piToUsd}$ (عمولة ${commissionRate}%)`);
  };

  const handleRecordEntry = (summary: string, details: Record<string, string | number>) => {
    const entry: LegalLedgerEntry = {
      refCode: `LEG-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toLocaleString("ar-EG"),
      section: String(details.section || ""),
      clientType: String(details.clientType || ""),
      grossEgp: Number(details.grossEgp || 0),
      netProfitEgp: Number(details.netProfitEgp || 0),
      totalPi: Number(details.totalPi || 0),
      walletUsedPi: Number(details.walletUsedPi || 0),
    externalTopupPi: Number(details.externalTopupPi || 0),
      piNetworkSharePi: Number(details.piNetworkSharePi || 0),
    };
    const next = [entry, ...ledger];
    setLedger(next);
    try { localStorage.setItem("tamco_legal_ledger", JSON.stringify(next)); } catch {}
    onStatus(`تم الترحيل للسجل القانوني (${entry.refCode}): ${summary}`);
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <form onSubmit={handleSaveRates} className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">أسعار الصرف المعتمدة ونسبة عمولة المنصة</h3>
        <div className="grid gap-3 sm:grid-cols-4">
          <input type="number" step="0.01" value={piToEgp} onChange={(e) => setPiToEgp(e.target.value)} placeholder="1 Pi بالجنيه" className="rounded-xl px-3 py-2" />
          <input type="number" step="0.01" value={piToUsd} onChange={(e) => setPiToUsd(e.target.value)} placeholder="1 Pi بالدولار" className="rounded-xl px-3 py-2" />
          <input type="number" step="0.5" value={commissionRate} onChange={(e) => setCommissionRate(e.target.value)} placeholder="العمولة %" className="rounded-xl px-3 py-2" />
          <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-xs font-bold text-[#F9E7A0] hover:bg-[#5C3D14]">اعتماد الأسعار</button>
        </div>
      </form>

      <DualWalletPanel piRateEgp={Number(piToEgp) || 2000} commissionPct={Number(commissionRate) || 5} onRecordEntry={handleRecordEntry} />
      <LegalLedgerPanel entries={ledger} />
    </div>
  );
}