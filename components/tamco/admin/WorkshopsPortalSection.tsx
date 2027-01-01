"use client";
import React, { useState } from "react";
import { Hammer, FileImage, MessageSquare, Banknote, LogOut, CheckCircle } from "lucide-react";
import { WorkshopAuthLogin } from "./WorkshopAuthLogin";

const MOCK_DESIGNS = [
  { id: "JOB-301", title: "صالون كلاسيك زان أحمر - 5 قطع", stage: "تقطيع وتجميع (مرحلة 1)", cashStage: 6500 },
  { id: "JOB-302", title: "غرفة سفرة مودرن دمياطي", stage: "تشطيب وصنفرة (مرحلة 2)", cashStage: 4200 },
];

export function WorkshopsPortalSection(_props: any) {
  const [workshop, setWorkshop] = useState<{ code: string; phone: string; name: string } | null>(null);
  const [msg, setMsg] = useState("");
  const [sentNote, setSentNote] = useState(false);

  if (!workshop) {
    return (
      <section className="p-4 rounded-2xl bg-[#120F0A] border border-[#B48A3E]/50" dir="rtl">
        <WorkshopAuthLogin onSuccess={(data) => setWorkshop(data)} />
      </section>
    );
  }

  return (
    <section className="space-y-4 p-4 rounded-2xl bg-[#120F0A] border border-[#B48A3E]/50 text-amber-50" dir="rtl">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#B48A3E]/30 pb-3">
        <div className="flex items-center gap-2">
          <Hammer className="w-6 h-6 text-[#D4AF37]" />
          <div>
            <h3 className="font-bold text-[#D4AF37]">14. {workshop.name}</h3>
            <p className="text-xs text-amber-200/70">الهاتف: {workshop.phone} | نظام الصرف: كاش بالمراحل</p>
          </div>
        </div>
        <button onClick={() => setWorkshop(null)} className="px-3 py-1 rounded-lg bg-red-900/50 border border-red-500/40 text-xs flex items-center gap-1">
          <LogOut className="w-3.5 h-3.5" /> خروج
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {MOCK_DESIGNS.map((job) => (
          <div key={job.id} className="p-3 rounded-xl bg-[#1A1610] border border-[#B48A3E]/40 space-y-2">
            <div className="flex justify-between font-bold text-[#D4AF37]">
              <span><FileImage className="w-4 h-4 inline ml-1" /> {job.title}</span>
              <span>#{job.id}</span>
            </div>
            <p className="text-amber-200/80">المرحلة الحالية: {job.stage}</p>
            <div className="flex justify-between items-center pt-2 border-t border-[#B48A3E]/20">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Banknote className="w-4 h-4" /> مستحق المرحلة: {job.cashStage} ج.م كاش
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 border border-emerald-500/30">
                <CheckCircle className="w-3 h-3 inline ml-1" /> معتمد للصرف
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-[#1A1610] border border-[#B48A3E]/30 space-y-2 text-xs">
        <label className="font-bold text-[#D4AF37] flex items-center gap-1">
          <MessageSquare className="w-4 h-4" /> تواصل مباشر مع إدارة TAMCO (استفسار خامات / تسليم مرحلة):
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={msg}
            onChange={(e) => { setMsg(e.target.value); setSentNote(false); }}
            placeholder="اكتب رسالتك للإدارة هنا..."
            className="flex-1 p-2 rounded-lg bg-[#120F0A] border border-[#B48A3E] text-amber-50"
          />
          <button
            onClick={() => { if (msg.trim()) { setSentNote(true); setMsg(""); } }}
            className="px-4 py-2 rounded-lg bg-[#B48A3E] text-black font-bold"
          >
            إرسال
          </button>
        </div>
        {sentNote && <p className="text-emerald-400">✓ تم إرسال رسالتك للإدارة برقم كود الورشة {workshop.code}.</p>}
      </div>
    </section>
  );
}

export default WorkshopsPortalSection;