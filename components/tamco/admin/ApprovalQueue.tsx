"use client";

import React from "react";

export interface PendingAction {
  id: string;
  staff: string;
  section: string;
  details: string;
  time: string;
}

export function ApprovalQueue({
  items,
  isSuperAdmin,
  onApprove,
  onReject,
}: {
  items: PendingAction[];
  isSuperAdmin: boolean;
  onApprove: (item: PendingAction) => void;
  onReject: (item: PendingAction) => void;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-[#d4b16a]/30 bg-[#fffdf9] p-4 text-sm font-bold">
      <h3 className="font-bold text-[#754E1A]]">
        طلبات التعديل بانتظار موافقة المدير العام ({items.length})
      </h3>

      {items.length === 0 ? (
        <p className="text[#1C120C]/50">لا توجد تعديلات معلقة بانتظار المراجعة حالياً.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#f7f3eb] p-3">
              <div>
                <p className="font-bold text[#1C120C]">[{item.section}] — {item.details}</p>
                <p className="mt-0.5 text-[11px] text[#1C120C]/60">بواسطة: {item.staff} • الوقت: {item.time}</p>
              </div>
              {isSuperAdmin && (
                <div className="flex gap-2">
                  <button type="button" onClick={() => onApprove(item)} className="rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text[#1C120C]">موافقة ورفع</button>
                  <button type="button" onClick={() => onReject(item)} className="rounded-lg bg-red-900/80 px-3 py-1.5 font-bold text-red-200">رفض</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}