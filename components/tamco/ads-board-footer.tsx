"use client";

import { Building2, PlusCircle, CheckCircle2 } from "lucide-react";

interface AdsBoardFooterProps {
  onEnterShowroom: () => void;
  onAddShowroom: () => void;
  statusMsg: string;
}

export function AdsBoardFooter({
  onEnterShowroom,
  onAddShowroom,
  statusMsg,
}: AdsBoardFooterProps) {
  return (
    <div>
      <div className="pt-2 border-t border-white/15 flex items-center gap-2">
        <button
          type="button"
          onClick={onEnterShowroom}
          className="flex-1 py-2 px-2.5 rounded-xl bg-white text-[#3D2414] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#F9F6F0]"
        >
          <Building2 className="w-3.5 h-3.5 text-[#C88A4B]" />
          <span>دخول المعرض</span>
        </button>
        <button
          type="button"
          onClick={onAddShowroom}
          className="flex-1 py-2 px-2.5 rounded-xl bg-[#C88A4B] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>إضافة معرض</span>
        </button>
      </div>

      {statusMsg && (
        <div className="mt-2 p-2 rounded-lg bg-emerald-900/75 border border-emerald-400/40 text-[11px] text-emerald-100 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}
    </div>
  );
}
