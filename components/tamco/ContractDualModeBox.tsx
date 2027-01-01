"use client";
import React from "react";
import { Banknote, Wallet } from "lucide-react";

interface Props {
  clientMode: "cash" | "pi";
  setClientMode: (m: "cash" | "pi") => void;
  shortfallOption: "cash_diff" | "app_cover";
  setShortfallOption: (o: "cash_diff" | "app_cover") => void;
  disabled: boolean;
}

export function ContractDualModeBox({
  clientMode,
  setClientMode,
  shortfallOption,
  setShortfallOption,
  disabled,
}: Props) {
  return (
    <div className="space-y-3 print:hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#F9F6F0] border border-[#B48A3E]/40">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setClientMode("cash")}
          className={`p-3 rounded-lg border text-right flex items-center gap-2.5 transition ${
            clientMode === "cash"
              ? "bg-[#754E1A] text-[#F9E7A0] border-[#5C3A21] font-bold shadow"
              : "bg-white text-[#4A300D] border-stone-300"
          }`}
        >
          <Banknote className="w-5 h-5 shrink-0" />
          <div>
            <p className="text-xs font-bold">عميل خارجي (الدفع كاش ج.م)</p>
            <p className="text-[11px] opacity-80">سداد نقدي بالمراحل بدون أي معاملات Pi</p>
          </div>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => setClientMode("pi")}
          className={`p-3 rounded-lg border text-right flex items-center gap-2.5 transition ${
            clientMode === "pi"
              ? "bg-[#754E1A] text-[#F9E7A0] border-[#5C3A21] font-bold shadow"
              : "bg-white text-[#4A300D] border-stone-300"
          }`}
        >
          <Wallet className="w-5 h-5 shrink-0" />
          <div>
            <p className="text-xs font-bold">عميل شبكة Pi Network</p>
            <p className="text-[11px] opacity-80">سداد بعملة Pi مع تغطية نقص الرصيد</p>
          </div>
        </button>
      </div>

      {clientMode === "pi" && (
        <div className="p-3 rounded-xl bg-amber-50 border border-[#B48A3E]/50 text-xs space-y-2">
          <p className="font-bold text-[#5C3A21]">في حال عدم كفاية رصيد Pi لدى العميل:</p>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="shortfall"
                checked={shortfallOption === "app_cover"}
                onChange={() => setShortfallOption("app_cover")}
                className="accent-[#754E1A]"
              />
              <span>تغطية الفرق عبر محفظة التطبيق / المنصات بالسعر العالمي</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="shortfall"
                checked={shortfallOption === "cash_diff"}
                onChange={() => setShortfallOption("cash_diff")}
                className="accent-[#754E1A]"
              />
              <span>سداد الفرق المتبقي نقداً (كاش ج.م)</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}