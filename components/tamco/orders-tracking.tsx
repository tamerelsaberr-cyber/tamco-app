"use client";

import { useState } from "react";
import { FileCheck2, CheckCircle2, Circle, Truck, ShieldAlert } from "lucide-react";

interface Milestone {
  id: string;
  label: string;
  percent: string;
  status: "completed" | "active" | "escrow_hold";
  note: string;
}

const DEFAULT_MILESTONES: Milestone[] = [
  {
    id: "m1",
    label: "اعتماد التصميم والمقاسات (دفعة مقدمة)",
    percent: "50%",
    status: "completed",
    note: "تم استلام الدفعة وبدء تجهيز الخشب الزان في دمياط",
  },
  {
    id: "m2",
    label: "المرحلة الأولى: النجارة والأويما",
    percent: "20%",
    status: "active",
    note: "قيد التنفيذ — تُدفع بعد رفع صور وفيديو الهيكل الخشبي",
  },
  {
    id: "m3",
    label: "المرحلة الثانية: التنجيد والدهان النهائي",
    percent: "20%",
    status: "escrow_hold",
    note: "تُدفع عند اكتمال التشطيب وفحص الجودة قبل التغليف",
  },
  {
    id: "m4",
    label: "تأمين الشحن والاستلام النهائي (ضمان محجوز)",
    percent: "10%",
    status: "escrow_hold",
    note: "محجوزة في العقد الذكي لحين وصول الشحنة واستلامها سليمة",
  },
];

export function OrdersTracking() {
  const [milestones, setMilestones] = useState<Milestone[]>(DEFAULT_MILESTONES);
  const [confirmedDelivery, setConfirmedDelivery] = useState(false);

  const handleConfirmDelivery = () => {
    setConfirmedDelivery(true);
    setMilestones((prev) =>
      prev.map((m) => ({ ...m, status: "completed" }))
    );
  };

  return (
    <section className="mb-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <FileCheck2 className="w-5 h-5 text-[#C88A4B]" />
          <h2 className="text-lg font-bold text-[#3D2414]">تتبع العقد الذكي ومراحل الدفع</h2>
        </div>
        <span className="text-[11px] font-bold bg-[#EFE6DD] text-[#3D2414] px-2.5 py-0.5 rounded-full">
          عقد #TM-2026
        </span>
      </div>

      <div className="bg-white border border-[#E6DCD3] rounded-2xl p-4 shadow-sm">
        <div className="space-y-3 mb-4">
          {milestones.map((m) => (
            <div
              key={m.id}
              className={`p-3 rounded-xl border flex items-start justify-between gap-2 ${
                m.status === "completed"
                  ? "bg-emerald-50/60 border-emerald-200"
                  : m.status === "active"
                  ? "bg-amber-50/70 border-amber-300"
                  : "bg-[#FAF7F4] border-[#E6DCD3]"
              }`}
            >
              <div className="flex items-start gap-2">
                {m.status === "completed" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : m.id === "m4" ? (
                  <ShieldAlert className="w-4 h-4 text-[#C88A4B] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-[#8C6D59] shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="text-xs font-bold text-[#3D2414]">{m.label}</h3>
                  <p className="text-[11px] text-[#6B5344] mt-0.5">{m.note}</p>
                </div>
              </div>

              <span className="shrink-0 text-xs font-extrabold px-2 py-1 rounded-lg bg-white border border-[#E6DCD3] text-[#3D2414]">
                {m.percent}
              </span>
            </div>
          ))}
        </div>

        {!confirmedDelivery ? (
          <button
            type="button"
            onClick={handleConfirmDelivery}
            className="w-full py-2.5 rounded-xl bg-[#3D2414] hover:bg-[#2C1810] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
          >
            <Truck className="w-4 h-4 text-[#C88A4B]" />
            <span>تأكيد استلام الشحنة وتحرير ضمان الـ 10%</span>
          </button>
        ) : (
          <div className="text-center text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 py-2.5 rounded-xl">
            تم تأكيد الاستلام السليم وتحرير الدفعة النهائية بنجاح ✓
          </div>
        )}
      </div>
    </section>
  );
}
