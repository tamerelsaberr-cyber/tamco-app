"use client";
import React, { useState, useEffect } from "react";
import { StaffMember, SupportTicket, INITIAL_TICKETS } from "./staff-types";

export function SupportTicketsPanel({ staffList, onStatus }: { staffList: StaffMember[]; onStatus: (msg: string) => void }) {
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [customerName, setCustomerName] = useState("");
  const [clientType, setClientType] = useState<"pi" | "cash">("pi");
  const [subject, setSubject] = useState("");
  const [assignedTo, setAssignedTo] = useState(staffList[0]?.name || "الإدارة");

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_support_tickets"); if (s) setTickets(JSON.parse(s)); } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("tamco_support_tickets", JSON.stringify(tickets)); } catch {}
  }, [tickets]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !subject.trim()) return;
    const item: SupportTicket = {
      id: `TCK-${Math.floor(200 + Math.random() * 800)}`,
      customerName: customerName.trim(),
      clientType,
      subject: subject.trim(),
      assignedTo,
      status: "open",
      createdAt: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
    };
    setTickets([item, ...tickets]);
    setCustomerName("");
    setSubject("");
    onStatus(`تم فتح تذكرة (${item.id}) وإسنادها إلى ${assignedTo}`);
  };

  const nextStatus = (id: string) => {
    const order: SupportTicket["status"][] = ["open", "in_progress", "resolved"];
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: order[(order.indexOf(t.status) + 1) % 3] } : t))
    );
    onStatus(`تم تحديث حالة التذكرة ${id}`);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">فتح تذكرة دعم جديدة</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <input type="text" placeholder="اسم العميل" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="rounded-xl px-3 py-2" required />
          <select value={clientType} onChange={(e) => setClientType(e.target.value as "pi" | "cash")} className="rounded-xl px-3 py-2">
            <option value="pi">عميل شبكة Pi</option>
            <option value="cash">عميل خارجي (كاش)</option>
          </select>
          <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="rounded-xl px-3 py-2">
            {staffList.filter((s) => s.active).map((st) => (
              <option key={st.id} value={st.name}>{st.name}</option>
            ))}
          </select>
        </div>
        <input type="text" placeholder="تفاصيل الطلب أو الشكوى..." value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-xl px-3 py-2" required />
        <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-xs font-bold text-[#F9E7A0]">تسجيل التذكرة</button>
      </form>

      <div className="space-y-2 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">تذاكر الدعم ({tickets.length})</h3>
        {tickets.map((t) => (
          <div key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3">
            <div>
              <p className="text-xs font-bold text-[#4A300D]">
                <span className="text-[#754E1A]">[{t.id}]</span> {t.customerName} ({t.clientType === "pi" ? "Pi" : "كاش"})
              </p>
              <p className="text-xs text-[#7A624D]">{t.subject} — المسؤول: {t.assignedTo}</p>
            </div>
            <button type="button" onClick={() => nextStatus(t.id)} className="rounded-full bg-[#754E1A] px-3 py-1 text-[11px] font-bold text-[#F9E7A0]">
              {t.status === "resolved" ? "تم الحل ✓" : t.status === "in_progress" ? "قيد المتابعة" : "مفتوحة"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}