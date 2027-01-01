"use client";
import React, { useState, useEffect } from "react";
import { StaffMember, INITIAL_STAFF } from "./staff-types";
import { SupportTicketsPanel } from "./SupportTicketsPanel";

export function StaffRolesSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [staffList, setStaffList] = useState<StaffMember[]>(INITIAL_STAFF);
  const [view, setView] = useState<"staff" | "tickets">("staff");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("الأقسام والمنتجات");

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_staff_list"); if (s) setStaffList(JSON.parse(s)); } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("tamco_staff_list", JSON.stringify(staffList)); } catch {}
  }, [staffList]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim()) return;
    const item: StaffMember = { id: `st-${Date.now()}`, name, role, department, code: `TAMCO-${Math.floor(1000 + Math.random() * 9000)}`, active: true };
    setStaffList([item, ...staffList]);
    setName(""); setRole("");
    onStatus(`تمت إضافة الموظف (${item.name}) بكود: ${item.code}`);
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <div className="flex gap-2">
        <button type="button" onClick={() => setView("staff")} className={`rounded-xl px-4 py-2 text-xs ${view === "staff" ? "bg-[#754E1A] text-[#F9E7A0]" : "border border-[#C5A059] bg-[#FFFDF9]"}`}>
          الموظفون والصلاحيات ({staffList.length})
        </button>
        <button type="button" onClick={() => setView("tickets")} className={`rounded-xl px-4 py-2 text-xs ${view === "tickets" ? "bg-[#754E1A] text-[#F9E7A0]" : "border border-[#C5A059] bg-[#FFFDF9]"}`}>
          تذاكر الدعم الفني
        </button>
      </div>

      {view === "tickets" ? (
        <SupportTicketsPanel staffList={staffList} onStatus={onStatus} />
      ) : (
        <>
          <form onSubmit={handleAdd} className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
            <h3 className="text-sm font-bold text-[#754E1A]">إضافة موظف وتحديد صلاحياته</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <input type="text" placeholder="اسم الموظف" value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl px-3 py-2" required />
              <input type="text" placeholder="المسمى الوظيفي" value={role} onChange={(e) => setRole(e.target.value)} className="rounded-xl px-3 py-2" required />
              <select value={department} onChange={(e) => setDepartment(e.target.value)} className="rounded-xl px-3 py-2">
                <option value="الأقسام والمنتجات">المنتجات والأسعار</option>
                <option value="معارض دمياط">معارض دمياط</option>
                <option value="الطلبات ومدفوعات Pi">الطلبات ومدفوعات Pi</option>
                <option value="المحاسبة والعملات">المحاسبة والعملات</option>
                <option value="استوديو 3D و CNC">استوديو 3D و CNC</option>
              </select>
            </div>
            <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-xs font-bold text-[#F9E7A0]">حفظ وإصدار الكود</button>
          </form>

          <div className="space-y-2 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
            {staffList.map((st) => (
              <div key={st.id} className="flex items-center justify-between rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3">
                <div>
                  <p>{st.name} — <span className="text-[#754E1A]">{st.role}</span></p>
                  <p className="text-xs text-[#7A624D]">{st.department} • كود: {st.code}</p>
                </div>
                <button type="button" onClick={() => setStaffList((p) => p.map((x) => (x.id === st.id ? { ...x, active: !x.active } : x)))} className={`rounded-full px-3 py-1 text-xs ${st.active ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}>
                  {st.active ? "نشط" : "موقوف"}
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}