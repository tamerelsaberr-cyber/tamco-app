"use client";
import React, { useState, useEffect } from "react";

type Designer = {
  id: string;
  name: string;
  specialty: string;
  portfolio: string[];
  commissionPi: string;
  status: "approved" | "pending";
};

const INITIAL_DESIGNERS: Designer[] = [
  {
    id: "ds-1",
    name: "م. سارة عبد الرحمن",
    specialty: "تصميم غرف نوم مودرن و 3D",
    portfolio: ["غرفة نوم ماستر لؤلؤي (GLB)", "دريسنج روم كلاسيك (3D)"],
    commissionPi: "145.50",
    status: "approved",
  },
  {
    id: "ds-2",
    name: "م. أحمد الجندي",
    specialty: "تصميمات CNC وزخارف كلاسيك",
    portfolio: ["برواز صالون أويمة (DXF)", "واجهة سرير أرابيسك (STL)"],
    commissionPi: "62.00",
    status: "pending",
  },
];

export function DesignersSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [designers, setDesigners] = useState<Designer[]>(INITIAL_DESIGNERS);
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [workTitle, setWorkTitle] = useState("");

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_designers_list"); if (s) setDesigners(JSON.parse(s)); } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("tamco_designers_list", JSON.stringify(designers)); } catch {}
  }, [designers]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const item: Designer = {
      id: `ds-${Date.now()}`,
      name: name.trim(),
      specialty: specialty.trim() || "تصميم أثاث وديكور",
      portfolio: workTitle.trim() ? [workTitle.trim()] : [],
      commissionPi: "0.00",
      status: "approved",
    };
    setDesigners([item, ...designers]);
    setName(""); setSpecialty(""); setWorkTitle("");
    onStatus(`تمت إضافة واعتماد المصمم: ${item.name}`);
  };

  const approveDesigner = (id: string) => {
    setDesigners((prev) => prev.map((d) => (d.id === id ? { ...d, status: "approved" } : d)));
    onStatus("تم اعتماد المصمم وتفعيل صلاحية رفع التصميمات.");
  };

  const addPortfolioWork = (id: string) => {
    const title = prompt("أدخل اسم التصميم أو المشروع لإضافته لسابقة الأعمال:");
    if (!title?.trim()) return;
    setDesigners((prev) =>
      prev.map((d) => (d.id === id ? { ...d, portfolio: [title.trim(), ...d.portfolio] } : d))
    );
    onStatus("تمت إضافة العمل إلى سابقة أعمال المصمم.");
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <form onSubmit={handleAdd} className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">إضافة مصمم وتسجيل سابقة أعماله</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <input type="text" placeholder="اسم المصمم" value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl px-3 py-2" required />
          <input type="text" placeholder="التخصص (3D / CNC / كلاسيك)" value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="rounded-xl px-3 py-2" />
          <input type="text" placeholder="نموذج من سابقة الأعمال (اختياري)" value={workTitle} onChange={(e) => setWorkTitle(e.target.value)} className="rounded-xl px-3 py-2" />
        </div>
        <button type="submit" className="rounded-xl bg-[#754E1A] px-5 py-2 text-xs font-bold text-[#F9E7A0] hover:bg-[#5C3D14]">
          اعتماد وإضافة للقائمة
        </button>
      </form>

      <div className="space-y-2.5 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">المصممون المعتمدون وسابقة الأعمال ({designers.length})</h3>
        {designers.map((ds) => (
          <div key={ds.id} className="space-y-2 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[#4A300D]">{ds.name} — <span className="text-xs text-[#754E1A]">{ds.specialty}</span></p>
                <p className="text-xs text-[#7A624D]">الأعمال: {ds.portfolio.length} • المستحقات: <strong dir="ltr">{ds.commissionPi} Pi</strong></p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => addPortfolioWork(ds.id)} className="rounded-lg border border-[#754E1A] px-2.5 py-1 text-[11px] font-bold text-[#754E1A] hover:bg-[#EFE6D5]">
                  + عمل جديد
                </button>
                <span className={`rounded-full px-3 py-1 text-xs ${ds.status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                  {ds.status === "approved" ? "معتمد" : "قيد المراجعة"}
                </span>
                {ds.status === "pending" && (
                  <button type="button" onClick={() => approveDesigner(ds.id)} className="rounded-lg bg-[#754E1A] px-3 py-1 text-xs text-[#F9E7A0]">
                    اعتماد
                  </button>
                )}
              </div>
            </div>
            {ds.portfolio.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {ds.portfolio.map((work, idx) => (
                  <span key={idx} className="rounded-md border border-[#C5A059]/40 bg-[#FFFDF9] px-2 py-0.5 text-[11px] text-[#4A300D]">
                    🎨 {work}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}