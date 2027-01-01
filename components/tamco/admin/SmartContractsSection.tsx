"use client";
import React, { useState, useEffect } from "react";
import { SmartContractRecord, INITIAL_CONTRACT } from "./smart-contract-data";

export function SmartContractsSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [contract, setContract] = useState<SmartContractRecord>(INITIAL_CONTRACT);
  const [changeDesc, setChangeDesc] = useState("");
  const [changeCost, setChangeCost] = useState("");
  const [addedDays, setAddedDays] = useState("3");
  const [bearer, setBearer] = useState<"client" | "app_error">("client");

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_smart_contract"); if (s) setContract(JSON.parse(s)); } catch {}
  }, []);

  const save = (next: SmartContractRecord) => {
    setContract(next);
    try { localStorage.setItem("tamco_smart_contract", JSON.stringify(next)); } catch {}
  };

  const approveMilestone = (id: string) => {
    const next = {
      ...contract,
      milestones: contract.milestones.map((m) =>
        m.id === id ? { ...m, clientApproved: true, paid: true } : m
      ),
    };
    save(next);
    onStatus("تم اعتماد موافقة العميل على الخامات/الإكسسوارات وصرف دفعة المرحلة.");
  };

  const handleAddChangeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!changeDesc.trim()) return;
    const cost = Math.max(0, Number(changeCost) || 0);
    const days = Math.max(0, Number(addedDays) || 0);

    const d = new Date(contract.deliveryDate);
    d.setDate(d.getDate() + days);
    const newDate = d.toISOString().slice(0, 10);

    const next: SmartContractRecord = {
      ...contract,
      totalEgp: bearer === "client" ? contract.totalEgp + cost : contract.totalEgp,
      deliveryDate: newDate,
      changeOrders: [
        {
          id: `CO-${contract.changeOrders.length + 1}`,
          description: changeDesc.trim(),
          costEgp: cost,
          bearer,
          addedDays: days,
          createdAt: new Date().toLocaleDateString("ar-EG"),
        },
        ...contract.changeOrders,
      ],
    };
    save(next);
    setChangeDesc(""); setChangeCost("");
    onStatus(
      `تم إصدار أمر تغيير: تحديث التسليم إلى ${newDate} (${
        bearer === "client" ? `تكلفة ${cost} ج.م على العميل` : `يتحملها التطبيق ${cost} ج.م`
      }).`
    );
  };

  return (
    <div className="space-y-4 text-xs font-bold text-[#4A300D]">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <div>
          <h3 className="text-sm text-[#754E1A]">العقد الذكي ({contract.id}) — {contract.clientName}</h3>
          <p className="text-[#7A624D]">إجمالي العقد: {contract.totalEgp.toLocaleString()} ج.م • موعد التسليم المحدّث: <strong className="text-[#754E1A]">{contract.deliveryDate}</strong></p>
        </div>
        <span className="rounded-full bg-[#754E1A] px-3 py-1 text-[#F9E7A0]">نظام 50% مقدم + 50% مراحل</span>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h4 className="text-sm text-[#754E1A]">مراحل التنفيذ وموافقة العميل على الخامات والإكسسوارات</h4>
        {contract.milestones.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3">
            <div>
              <p className="text-[#2B1E16]">{m.title} — <strong>({m.paymentPct}% = {((contract.totalEgp * m.paymentPct) / 100).toLocaleString()} ج.م)</strong></p>
              <p className="text-[11px] text-[#7A624D]">المواصفات: {m.materialSpecs}</p>
            </div>
            {m.clientApproved ? (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">معتمد من العميل ومسدد ✓</span>
            ) : (
              <button type="button" onClick={() => approveMilestone(m.id)} className="rounded-lg bg-[#754E1A] px-3 py-1.5 text-[#F9E7A0] hover:bg-[#5C3D14]">
                تسجيل موافقة العميل وصرف الدفعة
              </button>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleAddChangeOrder} className="space-y-2.5 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h4 className="text-sm text-[#754E1A]">إصدار أمر تغيير ديناميكي (تعديل المواصفات / التاريخ / التكلفة)</h4>
        <div className="grid gap-2.5 sm:grid-cols-4">
          <input type="text" placeholder="وصف التعديل المطلوب" value={changeDesc} onChange={(e) => setChangeDesc(e.target.value)} className="rounded-xl px-3 py-2" required />
          <input type="number" placeholder="التكلفة الإضافية (ج.م)" value={changeCost} onChange={(e) => setChangeCost(e.target.value)} className="rounded-xl px-3 py-2" />
          <input type="number" placeholder="أيام إضافية للتسليم" value={addedDays} onChange={(e) => setAddedDays(e.target.value)} className="rounded-xl px-3 py-2" />
          <select value={bearer} onChange={(e) => setBearer(e.target.value as "client" | "app_error")} className="rounded-xl px-3 py-2">
            <option value="client">يتحملها العميل (تُضاف للعقد)</option>
            <option value="app_error">يتحملها التطبيق (بسبب خطأ تنفيذي)</option>
          </select>
        </div>
        <button type="submit" className="rounded-xl bg-[#754E1A] px-4 py-2 text-[#F9E7A0] hover:bg-[#5C3D14]">اعتماد أمر التغيير وتحديث العقد</button>

        {contract.changeOrders.map((co) => (
          <div key={co.id} className="rounded-lg bg-[#F7F3EB] p-2.5 text-[11px]">
            <strong>[{co.id}]</strong> {co.description} • +{co.addedDays} أيام • {co.bearer === "client" ? `على العميل (+${co.costEgp} ج.م)` : `تحمّل التطبيق (${co.costEgp} ج.م)`}
          </div>
        ))}
      </form>
    </div>
  );
}