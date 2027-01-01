"use client";
import React, { useState, useEffect } from "react";

type ComplaintItem = {
  id: string;
  customer: string;
  issue: string;
  step: "استلام الشكوى" | "فحص فني بالورشة" | "تنفيذ الإصلاح/التعويض" | "تم الإغلاق برضا العميل";
};

const STEPS: ComplaintItem["step"][] = [
  "استلام الشكوى",
  "فحص فني بالورشة",
  "تنفيذ الإصلاح/التعويض",
  "تم الإغلاق برضا العميل",
];

export function ReviewsComplaintsPanel({ onStatus }: { onStatus: (msg: string) => void }) {
  const [complaints, setComplaints] = useState<ComplaintItem[]>([
    { id: "CMP-01", customer: "أ. وائل الجمال", issue: "خدش بسيط في جانب التسريحة أثناء النقل", step: "تنفيذ الإصلاح/التعويض" },
    { id: "CMP-02", customer: "م. نهى فؤاد", issue: "تأخر 48 ساعة في موعد تسليم الستائر", step: "تم الإغلاق برضا العميل" },
  ]);
  const [customer, setCustomer] = useState("");
  const [issue, setIssue] = useState("");

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_complaints"); if (s) setComplaints(JSON.parse(s)); } catch {}
  }, []);

  const addComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || !issue.trim()) return;
    const next: ComplaintItem[] = [
      { id: `CMP-${String(complaints.length + 1).padStart(2, "0")}`, customer: customer.trim(), issue: issue.trim(), step: "استلام الشكوى" },
      ...complaints,
    ];
    setComplaints(next);
    setCustomer(""); setIssue("");
    try { localStorage.setItem("tamco_complaints", JSON.stringify(next)); } catch {}
    onStatus("تم تسجيل الشكوى وبدء خطوات الحل.");
  };

  const advanceStep = (id: string) => {
    const next = complaints.map((c) => {
      if (c.id !== id) return c;
      const nextStep = STEPS[(STEPS.indexOf(c.step) + 1) % STEPS.length];
      onStatus(`تحديث خطوة حل الشكوى ${id} إلى: ${nextStep}`);
      return { ...c, step: nextStep };
    });
    setComplaints(next);
    try { localStorage.setItem("tamco_complaints", JSON.stringify(next)); } catch {}
  };

  const metrics = [
    { label: "جودة الأخشاب والتصنيع", pct: 96 },
    { label: "الالتزام بمواعيد التسليم", pct: 91 },
    { label: "سرعة حل الشكاوى", pct: 94 },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm space-y-2.5">
        <h3 className="text-sm font-bold text-[#754E1A]">مؤشرات ورسوم بيانية لأداء الجودة ورضا العملاء</h3>
        {metrics.map((m) => (
          <div key={m.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>{m.label}</span>
              <span className="text-[#754E1A]">{m.pct}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFE6D5]">
              <div className="h-full rounded-full bg-[#754E1A]" style={{ width: `${m.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={addComplaint} className="space-y-2.5 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">تسجيل شكوى ومتابعة خطوات الحل</h3>
        <div className="grid gap-2.5 sm:grid-cols-3">
          <input type="text" placeholder="اسم العميل" value={customer} onChange={(e) => setCustomer(e.target.value)} className="rounded-xl px-3 py-2" required />
          <input type="text" placeholder="وصف الشكوى" value={issue} onChange={(e) => setIssue(e.target.value)} className="rounded-xl px-3 py-2 sm:col-span-2" required />
        </div>
        <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-xs font-bold text-[#F9E7A0]">فتح ملف شكوى</button>
      </form>

      <div className="space-y-2 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        {complaints.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3">
            <div>
              <p className="text-xs font-bold text-[#4A300D]"><span className="text-[#754E1A]">[{c.id}]</span> {c.customer}: {c.issue}</p>
              <p className="text-[11px] text-emerald-800 mt-0.5">الخطوة الحالية: {c.step}</p>
            </div>
            <button type="button" onClick={() => advanceStep(c.id)} className="rounded-lg bg-[#754E1A] px-3 py-1 text-[11px] text-[#F9E7A0]">
              الخطوة التالية ←
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}