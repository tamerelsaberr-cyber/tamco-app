"use client";

import React, { useState } from "react";
import { TamcoLogo, TamcoWatermark } from "./TamcoBrand";

export function AdminLogin({
  onSuccess,
}: {
  onSuccess: (secret: string, isSuperAdmin: boolean) => void;
}) {
  const [secret, setSecret] = useState("");
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "gate", pass: secret.trim(), staffName: "المدير العام" }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        onSuccess(secret.trim(), Boolean(data.isSuperAdmin));
      } else {
        setStatus(data?.error || "رمز الدخول غير صحيح.");
      }
    } catch {
      setStatus("تعذر الاتصال بالخادم.");
    } finally {
      setBusy(false);
    }
  };

  return (
<main dir="rtl" className="relative flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_center,_#c59b27_0%,_#8a6510_55%,_#4a3505_100%)] p-4">
      <TamcoWatermark />
      <form onSubmit={handleLogin} className="relative z-10 w-full max-w-sm space-y-4 rounded-2xl border border-[#d4b16a]/30 bg-[#fffdf9]/95 p-6 shadow-2xl backdrop-blur-sm">
        <div className="flex flex-col items-center text-center">
          <TamcoLogo size="md" />
          <h1 className="mt-3 text-base font-bold text-[#754E1A]]">بوابة إدارة TAMCO FURNITURE</h1>
          <p className="text-[11px] text[#1C120C]/60">نظام الإدارة المعتمد • شبكة Pi Network</p>
        </div>

        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="رمز المدير العام أو الموظفين..."
            required
            className="w-full rounded-xl border border-white/10 bg-[#f7f3eb] py-2.5 pl-16 pr-3 text-sm text[#1C120C] focus:border-[#f9e7a0] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded bg-[#fffdf9] px-2.5 py-1 text-[11px] font-bold text-[#754E1A]]"
          >
            {show ? "إخفاء" : "إظهار"}
          </button>
        </div>
        <button
          type="submit"
          disabled={busy}
          style={{ backgroundColor: "#754E1A", color: "#FFFDF9" }}
          className="w-full rounded-full py-3.5 text-sm font-extrabold shadow-lg transition hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "جاري التحقق..." : "دخول النظام"}
        </button>
        {status && <p className="text-center text-sm font-bold text-red-300">{status}</p>}
      </form>
    </main>
  );
}