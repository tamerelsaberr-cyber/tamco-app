"use client";

import React, { useState, useEffect } from "react";

const LOGO_SRC = "/logo.png";

type LogoProps = {
  size?: "sm" | "md" | "lg" | string;
};

type HeaderProps = {
  roleLabel?: string;
  onLogout?: () => void;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
};

export function TamcoWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.08] mix-blend-multiply"
      style={{
        backgroundImage: `url("${LOGO_SRC}")`,
        backgroundSize: "190px 190px",
        backgroundRepeat: "repeat",
        backgroundPosition: "center",
        filter: "contrast(160%) brightness(85%)",
      }}
    />
  );
}

export function TamcoLogo({ size = "md" }: LogoProps) {
  const dimension =
    size === "lg"
      ? "h-24 w-24"
      : size === "sm"
      ? "h-10 w-10"
      : "h-16 w-16";

  return (
    <div className="mx-auto flex items-center justify-center">
      <div
        className={`flex ${dimension} shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#d4af37] bg-[#0B2218] p-1 shadow-[0_0_25px_rgba(212,175,55,0.3)]`}
      >
        <img
          src={LOGO_SRC}
          alt="شعار تامكو للأثاث"
          className="h-full w-full rounded-full object-cover"
        />
      </div>
    </div>
  );
}

export function AdminTopHeader({
  roleLabel = "المدير العام",
  onLogout,
  searchQuery = "",
  onSearchChange,
}: HeaderProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = now
    ? now.toLocaleDateString("ar-EG", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const timeStr = now
    ? now.toLocaleTimeString("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "";

  return (
    <header className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#d4af37]/60 bg-[#131A26] px-5 py-3.5 shadow-xl">
      {/* يمين: الشعار والاسم */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#d4af37] bg-[#0B2218] p-0.5 shadow-[0_0_12px_rgba(212,175,55,0.3)]">
          <img
            src={LOGO_SRC}
            alt="TAMCO"
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold text[#1C120C]">TAMCO ADMIN</h1>
            <span className="rounded-full bg-[#d4af37] px-2.5 py-0.5 text-[11px] font-bold text-[#131A26]">
              {roleLabel}
            </span>
          </div>
          <p className="text-sm font-bold text-[#d4af37]">
            تامكو للأثاث والديكور • شبكة Pi
          </p>
        </div>
      </div>

      {/* وسط: شريط البحث السريع */}
      <div className="min-w-[220px] max-w-md flex-1">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="بحث سريع في الأقسام، الطلبات، أو المنتجات..."
          className="w-full rounded-full border border-[#d4af37]/40 bg-[#0B0F17]/80 px-4 py-2 text-sm font-bold text[#1C120C] placeholder-gray-400 outline-none transition focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]"
        />
      </div>

      {/* يسار: الساعة والتاريخ وزر الخروج */}
      <div className="flex items-center gap-3">
        <div className="text-left">
          <div className="text-sm font-bold font-bold text-[#d4af37]" dir="ltr">
            {timeStr}
          </div>
          <div className="text-[11px] text-gray-300">{dateStr}</div>
        </div>
        {onLogout && (
          <button
            onClick={onLogout}
            className="rounded-full border border-red-500/50 bg-red-950/60 px-3.5 py-1.5 text-sm font-bold font-bold text-red-200 transition hover:bg-red-600 hover:text[#1C120C]"
          >
            خروج
          </button>
        )}
      </div>
    </header>
  );
}