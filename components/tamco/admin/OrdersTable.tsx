"use client";
import React, { useState } from "react";
import { OrderRecord, ClientChannel } from "./orders-data";

const STAGES: OrderRecord["stage"][] = [
  "مراجعة العقد",
  "التصنيع والنجارة",
  "التغليف والشحن",
  "تم التسليم",
];

export function OrdersTable({
  orders,
  onAdvanceStage,
}: {
  orders: OrderRecord[];
  onAdvanceStage: (id: string, nextStage: OrderRecord["stage"]) => void;
}) {
  const [filter, setFilter] = useState<"all" | ClientChannel>("all");
  const filtered = filter === "all" ? orders : orders.filter((o) => o.channel === filter);

  return (
    <div className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-[#754E1A]">جدول الطلبات والمشتريات ({filtered.length})</h3>
        <div className="flex gap-1.5 text-xs">
          {(["all", "pi", "cash"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1 font-bold ${
                filter === f ? "bg-[#754E1A] text-[#F9E7A0]" : "border border-[#C5A059]/50 bg-[#F7F3EB] text-[#4A300D]"
              }`}
            >
              {f === "all" ? "الكل" : f === "pi" ? "عملاء Pi" : "عملاء كاش"}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-[#C5A059]/40 bg-[#F7F3EB] text-[#754E1A]">
              <th className="p-2.5">رقم الطلب</th>
              <th className="p-2.5">العميل</th>
              <th className="p-2.5">نوع العميل</th>
              <th className="p-2.5">المنتج</th>
              <th className="p-2.5">القيمة</th>
              <th className="p-2.5">المرحلة</th>
              <th className="p-2.5">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C5A059]/25">
            {filtered.map((o) => {
              const nextIdx = (STAGES.indexOf(o.stage) + 1) % STAGES.length;
              return (
                <tr key={o.id} className="hover:bg-[#F7F3EB]/60">
                  <td className="p-2.5 font-mono font-bold text-[#754E1A]">{o.id}</td>
                  <td className="p-2.5 font-bold text-[#2B1E16]">{o.customer}</td>
                  <td className="p-2.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        o.channel === "pi" ? "bg-purple-100 text-purple-800" : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {o.channel === "pi" ? "شبكة Pi" : "خارجي (كاش)"}
                    </span>
                  </td>
                  <td className="p-2.5 text-[#4A300D]">{o.product}</td>
                  <td className="p-2.5 font-bold text-[#2B1E16]">{o.amount}</td>
                  <td className="p-2.5">
                    <span className="rounded-md bg-[#F7F3EB] px-2 py-1 text-[11px] font-bold text-[#754E1A]">
                      {o.stage}
                    </span>
                  </td>
                  <td className="p-2.5">
                    <button
                      type="button"
                      onClick={() => onAdvanceStage(o.id, STAGES[nextIdx])}
                      className="rounded-lg bg-[#754E1A] px-2.5 py-1 text-[11px] font-bold text-[#F9E7A0] hover:bg-[#5C3D14]"
                    >
                      نقل للمرحلة التالية
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}