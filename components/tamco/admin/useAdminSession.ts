"use client";
import { useState, useEffect } from "react";
import { AuditEntry } from "./SectionLock";
import { PendingAction } from "./ApprovalQueue";
import { InboxMessage } from "./AdminInbox";
import { ALL_ADMIN_TABS as TABS, AdminTabId as TabId } from "./admin-tabs-data";

export function useAdminSession() {
  const [secret, setSecret] = useState("");
  const [auth, setAuth] = useState(false);
  const [isSuper, setIsSuper] = useState(false);
  const [tab, setTab] = useState<TabId>("dashboard");
  const [piReady, setPiReady] = useState(false);
  const [unlocked, setUnlocked] = useState<Record<string, string>>({});
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [pending, setPending] = useState<PendingAction[]>([]);
  const [messages, setMessages] = useState<InboxMessage[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ((window as { Pi?: unknown }).Pi) setPiReady(true);
    try {
      const l = localStorage.getItem("tamco_admin_logs");
      const m = localStorage.getItem("tamco_admin_messages");
      const p = localStorage.getItem("tamco_admin_pending");
      if (l) setLogs(JSON.parse(l));
      if (m) setMessages(JSON.parse(m));
      if (p) setPending(JSON.parse(p));

      const sess = sessionStorage.getItem("tamco_admin_session");
      if (sess) {
        const parsed = JSON.parse(sess);
        if (parsed.auth) {
          setAuth(true);
          setSecret(parsed.secret || "");
          setIsSuper(Boolean(parsed.isSuper));
          if (parsed.unlocked) setUnlocked(parsed.unlocked);
          if (parsed.tab) setTab(parsed.tab);
        }
      }
    } catch {}
  }, []);

  useEffect(() => { try { localStorage.setItem("tamco_admin_logs", JSON.stringify(logs)); } catch {} }, [logs]);
  useEffect(() => { try { localStorage.setItem("tamco_admin_messages", JSON.stringify(messages)); } catch {} }, [messages]);
  useEffect(() => { try { localStorage.setItem("tamco_admin_pending", JSON.stringify(pending)); } catch {} }, [pending]);

  const nowTime = () => new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const addLog = (staff: string, section: string, action: string) =>
    setLogs((prev) => [{ staff, section, action, time: nowTime() }, ...prev].slice(0, 100));

  const login = (sec: string, superAdmin: boolean) => {
    setSecret(sec);
    setAuth(true);
    setIsSuper(superAdmin);
    addLog(superAdmin ? "المدير العام" : "موظف", "البوابة", "تسجيل دخول ناجح إلى لوحة الإدارة");
    const all: Record<string, string> = {};
    if (superAdmin) {
      TABS.forEach((t) => { if (t.id !== "dashboard") all[t.id] = "المدير العام"; });
      setUnlocked(all);
    }
    try {
      sessionStorage.setItem("tamco_admin_session", JSON.stringify({ auth: true, secret: sec, isSuper: superAdmin, unlocked: all, tab }));
    } catch {}
  };

  const selectTab = (newTab: TabId) => {
    setTab(newTab);
    try {
      const raw = sessionStorage.getItem("tamco_admin_session");
      const current = raw ? JSON.parse(raw) : {};
      sessionStorage.setItem("tamco_admin_session", JSON.stringify({ ...current, tab: newTab }));
    } catch {}
  };

  const logout = () => {
    setAuth(false);
    setUnlocked({});
    try { sessionStorage.removeItem("tamco_admin_session"); } catch {}
  };

  return {
    secret, auth, isSuper, tab, selectTab, piReady, unlocked, setUnlocked,
    logs, addLog, pending, setPending, messages, setMessages, nowTime, login, logout
  };
}