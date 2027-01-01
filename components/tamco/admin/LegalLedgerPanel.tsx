"use client";
import React from "react";

export type LegalLedgerEntry = {
  refCode: string;
  timestamp: string;
  section: string;
  clientType: string;
  grossEgp: number;
  netProfitEgp: number;
  totalPi: number;
  walletUsedPi: number;
  externalTopupPi: number;
  piNetworkSharePi: number;
};

export function LegalLedgerPanel({ entries }: { entries: LegalLedgerEntry[] }) {
  const handleExportCsv = () => {
    const headers = [
      "المرجع القانوني",
      "التوقيت",
      "القسم",
      "نوع العميل",
      "الإجمالي (ج.م)",
      "صافي الربح (ج.م)",
      "إجمالي Pi",
      "من محفظة التطبيق (Pi)",
      "شراء خارجي للفرق (Pi)",
      "حصة شبكة Pi 30% (Pi)",
    ];
    const rows = entries.map((e) => [
      e.refCode,
      e.timestamp,
      e.section,
      e.clientType,
      e.grossEgp,
      e.netProfitEgp,
      e.totalPi,
      e.walletUsedPi,
      e.externalTopupPi,
      e.piNetworkSharePi,
    ]);
    const csv = "\uFEFF" + [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tamco-legal-ledger-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="tamco-legal-ledger"
      className="relative overflow-hidden rounded-2xl border-2 border-[#B48A3E] bg-[#FFFDF9] p-4 shadow-md print:border-black print:bg-white"
    >
      {/* العلامة المائية الرسمية في الخلفية وعند الطباعة */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden items-center justify-center print:flex"
      >
        <div className="-rotate-30 select-none text-center opacity-15">
          <p className="text-5xl font-black tracking-widest text-[#754E1A]">TAMCO FURNITURE</p>
          <p className="mt-2 text-2xl font-bold text-[#754E1A]">سجل المعاملات القانوني الموحد • دمياط</p>
        </div>
      </div>

      {/* علامة مائية خفيفة داخل البطاقة على الشاشة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06] print:hidden"
      >
        <span className="-rotate-12 select-none text-4xl font-black tracking-widest text-[#754E1A]">
          TAMCO LEGAL LEDGER
        </span>
      </div>

      <div className="relative z-10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B48A3E]/40 pb-2.5">
          <div>
            <h4 className="text-sm font-bold text-[#5C3D14]">
              السجل القانوني الموحد للمعاملات (مرجع قانوني لكافة الأطراف)
            </h4>
            <p className="text-[11px] text-[#754E1A]/80">
              مؤسسة تامكو للأثاث والديكور — دمياط • موثق بالختم والعلامة المائية الرسمية
            </p>
          </div>
          <div className="flex gap-2 print:hidden">
            <button
              onClick={handleExportCsv}
              className="rounded-lg bg-[#754E1A] px-3 py-1.5 text-xs font-bold text-[#F9E7A0] hover:bg-[#5C3D14]"
            >
              تصدير CSV
            </button>
            <button
              onClick={() => window.print()}
              className="rounded-lg border border-[#754E1A] bg-[#F7F3EB] px-3 py-1.5 text-xs font-bold text-[#4A300D] hover:bg-[#EFE6D5]"
            >
              طباعة رسمية
            </button>
          </div>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full border-collapse text-right">
            <thead>
              <tr className="border-b border-[#B48A3E]/50 bg-[#F7F3EB] text-[#4A300D]">
                <th className="p-2">المرجع</th>
                <th className="p-2">التوقيت</th>
                <th className="p-2">القسم</th>
                <th className="p-2">العميل</th>
                <th className="p-2">الإجمالي</th>
                <th className="p-2">صافي الربح</th>
                <th className="p-2">تفاصيل Pi</th>
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-4 text-center text-[#754E1A]/70">
                    لا توجد معاملات مسجلة في السجل القانوني حتى الآن.
                  </td>
                </tr>
              ) : (
                entries.map((item) => (
                  <tr key={item.refCode} className="border-b border-[#B48A3E]/20">
                    <td className="p-2 font-mono font-bold text-[#754E1A]">{item.refCode}</td>
                    <td className="p-2">{item.timestamp}</td>
                    <td className="p-2 font-semibold">{item.section}</td>
                    <td className="p-2">{item.clientType}</td>
                    <td className="p-2 font-bold">{item.grossEgp} ج.م</td>
                    <td className="p-2 text-emerald-700 font-bold">{item.netProfitEgp} ج.م</td>
                    <td className="p-2">
                      {item.totalPi > 0
                        ? `${item.totalPi} Pi (محفظة: ${item.walletUsedPi} | حصة الشبكة: ${item.piNetworkSharePi})`
                        : "دفع كاش خارجي فقط"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LegalLedgerPanel;