"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AdminLogin } from "@/components/tamco/admin/AdminLogin";
import { AdminTabsContent } from "@/components/tamco/admin/AdminTabsContent";
import { ALL_ADMIN_TABS as TABS } from "@/components/tamco/admin/admin-tabs-data";
import { useAdminSession } from "@/components/tamco/admin/useAdminSession";

export default function AdminPage() {
  const [status, setStatus] = useState("");
  const {
    secret, auth, isSuper, tab, selectTab, piReady, unlocked, setUnlocked,
    logs, addLog, pending, setPending, messages, setMessages, nowTime, login, logout
  } = useAdminSession();

  if (!auth) return <AdminLogin onSuccess={login} />;

  const sender = isSuper ? "المدير العام" : Object.values(unlocked)[0] || "موظف";
  const alerts = pending.length + messages.filter((m) => !m.read).length;

  return (
    <div dir="rtl" className="tamco-admin-theme min-h-screen bg-[#F7F3EB] p-4 text-right text-[#2B1E16]">
      <div className="mx-auto max-w-5xl space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-l from-[#5C3D14] via-[#754E1A] to-[#5C3D14] p-3.5 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#F9E7A0] bg-[#3B260B] p-0.5 shadow-[0_0_15px_rgba(249,231,160,0.4)]">
              <img src="/logo.png" alt="شعار تامكو TAMCO" className="h-full w-full rounded-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-[#F9E7A0]">TAMCO ADMIN</p>
                <span className="rounded-full bg-[#F9E7A0] px-2.5 py-0.5 text-[10px] font-bold text-[#4A300D]">
                  {isSuper ? "المدير العام" : "بوابة الموظفين"}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#F5E6C8]">
                تامكو للأثاث والديكور • {piReady ? "Pi SDK متصل" : "وضع المتصفح"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Link href="/" className="rounded-full bg-[#F9E7A0] px-4 py-1.5 font-bold text-[#4A300D] transition hover:bg-white">
              المتجر
            </Link>
            <button onClick={logout} className="rounded-full border border-red-300/50 bg-red-950/70 px-4 py-1.5 font-bold text-red-100 transition hover:bg-red-700 hover:text-white">
              خروج
            </button>
          </div>
        </header>

        <nav className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-3 text-xs shadow-sm">
          {TABS.map((t) => {
            const isActive = tab === t.id;
            const isUnlocked = unlocked[t.id];
            return (
              <button
                key={t.id}
                onClick={() => selectTab(t.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 font-bold transition ${
                  isActive
                    ? "bg-[#754E1A] text-[#F9E7A0] shadow-md ring-1 ring-[#D4AF37]"
                    : "border border-[#C5A059]/40 bg-[#F7F3EB] text-[#4A300D] hover:border-[#754E1A] hover:bg-[#EFE6D5]"
                }`}
              >
                <span>{t.label}</span>
                {t.id === "dashboard" && alerts > 0 && (
                  <span className="mr-1 rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] text-white">{alerts}</span>
                )}
              </button>
            );
          })}
        </nav>

        {status && (
          <p className="rounded-xl border border-[#D4AF37] bg-[#FFFDF9] p-3 text-xs font-bold text-[#2B1E16] shadow-sm">
            {status}
          </p>
        )}

        <AdminTabsContent
          tab={tab}
          tabsList={TABS}
          setTab={selectTab}
          secret={secret}
          isSuperAdmin={isSuper}
          unlocked={unlocked}
          onUnlock={(id, lbl, stf, role) => {
            setUnlocked((p) => ({ ...p, [id]: `${stf} (${role})` }));
            addLog(stf, lbl, "فتح القسم");
          }}
          onAction={(lbl, msg) => {
            if (isSuper) {
              setStatus(`اعتماد مباشر: ${msg}`);
              addLog("المدير العام", lbl, msg);
            } else {
              setPending((p) => [{ id: `${Date.now()}`, staff: sender, section: lbl, details: msg, time: nowTime() }, ...p]);
              setStatus("أُرسل للمدير للموافقة.");
            }
          }}
          pending={pending}
          onApprove={(item) => { setPending((p) => p.filter((x) => x.id !== item.id)); setStatus("تمت الموافقة."); addLog("المدير العام", item.section, `وافق: ${item.details}`); }}
          onReject={(item) => { setPending((p) => p.filter((x) => x.id !== item.id)); setStatus("تم الرفض."); }}
          messages={messages}
          sender={sender}
          onSend={(sub, body) => { setMessages((p) => [{ id: `${Date.now()}`, sender, section: "البريد", subject: sub, body, time: nowTime(), read: isSuper }, ...p]); setStatus("تم الإرسال."); }}
          onRead={(id) => setMessages((p) => p.map((m) => (m.id === id ? { ...m, read: true } : m)))}
          onReply={(id, txt) => setMessages((p) => p.map((m) => (m.id === id ? { ...m, read: true, reply: txt } : m)))}
          logs={logs}
        />
      </div>
    </div>
  );
}