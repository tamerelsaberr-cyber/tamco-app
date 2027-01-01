"use client";

import React, { useState } from "react";

type CustomOrder = {
  id: string;
  clientName: string;
  projectType: string;
  woodType: string;
  dimensions: string;
  quotePi: string;
  status: "review" | "in_workshop" | "delivered";
};

const INITIAL_CUSTOM: CustomOrder[] = [
  {
    id: "cst-1",
    clientName: "أ. طارق المنصوري",
    projectType: "غرفة نوم كاملة بتصميم خاص",
    woodType: "زان أحمر روماني",
    dimensions: "دولاب 280×240 سم + سرير 180 سم",
    quotePi: "450",
    status: "in_workshop",
  },
  {
    id: "cst-2",
    clientName: "شركة النيل للفنادق",
    projectType: "تجهيز 15 جناح فندقي (مقاولات)",
    woodType: "زان طبيعي + قشرة أرو",
    dimensions: "حسب المخطط الهندسي المرفق",
    quotePi: "3200",
    status: "review",
  },
];

export function CustomOrdersSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [orders, setOrders] = useState<CustomOrder[]>(INITIAL_CUSTOM);
  const [clientName, setClientName] = useState("");
  const [projectType, setProjectType] = useState("");
  const [woodType, setWoodType] = useState("خشب زان طبيعي");
  const [dimensions, setDimensions] = useState("");
  const [quotePi, setQuotePi] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !projectType.trim()) return;
    const item: CustomOrder = {
      id: `cst-${Date.now()}`,
      clientName,
      projectType,
      woodType,
      dimensions: dimensions || "مقاسات قياسية",
      quotePi: quotePi || "0",
      status: "review",
    };
    setOrders([item, ...orders]);
    setClientName("");
    setProjectType("");
    setDimensions("");
    setQuotePi("");
    onStatus(`تم تسجيل طلب تصنيع خاص للعميل: ${item.clientName}`);
  };

  const updateStage = (id: string, next: CustomOrder["status"], label: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: next } : o)));
    onStatus(`تم تحديث مرحلة التنفيذ إلى: ${label}`);
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-3"
      >
        <h3 className="text-sm font-bold text-[#754E1A]">
          تسجيل طلب تصنيع حسب الطلب أو مقاولة جديدة
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="اسم العميل أو الشركة"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
            required
          />
          <input
            type="text"
            placeholder="نوع القطعة أو المشروع المطلوب"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
            required
          />
          <input
            type="text"
            placeholder="نوع الخشب والخامات"
            value={woodType}
            onChange={(e) => setWoodType(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          />
          <input
            type="text"
            placeholder="المقاسات والتفاصيل الفنية"
            value={dimensions}
            onChange={(e) => setDimensions(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          />
          <input
            type="text"
            placeholder="عرض السعر التقديري بعملة Pi"
            value={quotePi}
            onChange={(e) => setQuotePi(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-amber-900 text-amber-50 hover:bg-amber-800 px-5 py-2.5 font-bold text-[#F9E7A0] transition hover:bg-[#5C3D14]"
        >
          حفظ وإرسال عرض السعر
        </button>
      </form>

      <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-[#754E1A]">
          طلبات التصنيع والمقاولات الجارية ({orders.length})
        </h3>
        <div className="space-y-2.5">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3.5"
            >
              <div>
                <p className="font-bold text-sm text-[#4A300D]">
                  {ord.projectType} — <span className="text-[#754E1A]">{ord.clientName}</span>
                </p>
                <p className="text-[#7A624D] mt-0.5">
                  الخامة: {ord.woodType} • المقاس: {ord.dimensions} • السعر: <strong>{ord.quotePi} Pi</strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 font-bold ${
                    ord.status === "delivered"
                      ? "bg-emerald-100 text-emerald-800"
                      : ord.status === "in_workshop"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {ord.status === "delivered" ? "تم التسليم" : ord.status === "in_workshop" ? "قيد التنفيذ بالورشة" : "قيد التسعير"}
                </span>

                {ord.status === "review" && (
                  <button
                    type="button"
                    onClick={() => updateStage(ord.id, "in_workshop", "قيد التنفيذ بالورشة")}
                    className="rounded-lg bg-amber-900 text-amber-50 hover:bg-amber-800 px-3 py-1.5 font-bold text-[#F9E7A0] hover:bg-[#5C3D14]"
                  >
                    تحويل للورشة
                  </button>
                )}
                {ord.status === "in_workshop" && (
                  <button
                    type="button"
                    onClick={() => updateStage(ord.id, "delivered", "تم التسليم")}
                    className="rounded-lg bg-emerald-700 px-3 py-1.5 font-bold text[#1C120C] hover:bg-emerald-800"
                  >
                    تأكيد التسليم
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}