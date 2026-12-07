"use client";

import React from "react";
import { ArrowLeft, Compass, Loader2, ShieldCheck } from "lucide-react";

interface FloatingActionsProps {
  isLoading: boolean;
  isPiBrowser: boolean;
  primaryLabel: string;
  onPiLogin: () => void;
  onGuestBrowse: () => void;
}

export const AuthFloatingActions: React.FC<FloatingActionsProps> = ({
  isLoading,
  isPiBrowser,
  primaryLabel,
  onPiLogin,
  onGuestBrowse,
}) => {
  return (
    <div className="space-y-3 pt-2">
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-l from-[#3D2414] to-[#5C3A21] text-[#F9F6F0] text-xs font-extrabold shadow-[0_10px_25px_-5px_rgba(61,36,20,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>{primaryLabel}</span>}
        {!isLoading && <ArrowLeft className="w-4 h-4 text-[#C88A4B]" />}
      </button>

      {isPiBrowser && (
        <button
          type="button"
          disabled={isLoading}
          onClick={onPiLogin}
          className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-l from-[#065439] to-[#0A7550] text-white text-xs font-extrabold shadow-[0_10px_25px_-5px_rgba(6,84,57,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 text-[#F5D77F]" />
          <span>توثيق رسمي عبر محفظة Pi</span>
        </button>
      )}

      <button
        type="button"
        onClick={onGuestBrowse}
        className="w-full py-3 px-5 rounded-2xl bg-white border border-[#D8C7B4] text-[#3D2414] text-xs font-bold shadow-[0_6px_18px_-4px_rgba(61,36,20,0.12)] hover:-translate-y-0.5 hover:border-[#C88A4B] active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <Compass className="w-4 h-4 text-[#C88A4B]" />
        <span>تصفح كزائر</span>
      </button>
    </div>
  );
};