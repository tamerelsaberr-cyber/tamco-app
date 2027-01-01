"use client";

import React, { useState } from "react";

export interface AuditEntry {
  staff: string;
  section: string;
  action: string;
  time: string;
}

export function SectionLock({
  sectionId,
  sectionLabel,
  unlockedBy,
  onUnlock,
  children,
}: {
  sectionId: string;
  sectionLabel: string;
  unlockedBy: string | null;
  onUnlock: (staffName: string, role: string) => void;
  children: React.ReactNode;
}) {
  const [staffName, setStaffName] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  if (unlockedBy) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-lg bg-[#f7f3eb] px-3 py-2 text-[11px] text-[#754E1A]]">
          <span>المسؤول النشط حالياً: <strong>{unlockedBy}</strong></span>
          <span>الصلاحية: <strong>{sectionLabel}</strong></span>
        </div>
        {children}
      </div>
    );
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: sectionId, pass: pass.trim(), staffName }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        onUnlock(staffName.trim(), data.role);
      } else {
        setErr(data?.error || "غير مصرح لك بدخول هذا القسم.");
      }
    } catch {
      setErr("خطأ في الاتصال بالخادم.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleVerify} className="mx-auto max-w-md space-y-3 rounded-xl border border-[#d4b16a]/30 bg-[#fffdf9] p-5">
      <h3 className="text-sm font-bold text-[#754E1A]]">قفل الحماية: {sectionLabel}</h3>
      <p className="text-[11px] text[#1C120C]/70">
        هذا القسم محمي بصلاحيات مستقلة. سجل اسمك وكلمة مرور القسم لإثبات المسؤولية.
      </p>

      <input
        type="text"
        value={staffName}
        onChange={(e) => setStaffName(e.target.value)}
        placeholder="اسم المسؤول الثلاثي..."
        required
        className="w-full rounded-lg bg-[#f7f3eb] px-3 py-2 text-sm font-bold text[#1C120C] focus:outline-none"
      />

      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="كلمة مرور القسم..."
          required
          className="w-full rounded-lg bg-[#f7f3eb] py-2 pl-14 pr-3 text-sm font-bold text[#1C120C] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-[#754E1A]]"
        >
          {show ? "إخفاء" : "إظهار"}
        </button>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full text-[#754E1A]] py-2 text-sm font-bold font-bold text-[#f7f3eb] disabled:opacity-50"
      >
        {busy ? "جارٍ التحقق..." : "فتح القسم وتسجيل الدخول"}
      </button>
      {err && <p className="text-sm font-bold text-red-300">{err}</p>}
    </form>
  );
}