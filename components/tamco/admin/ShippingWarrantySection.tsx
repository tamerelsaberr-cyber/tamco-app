"use client";

import React, { useState } from "react";

type ShipmentWarranty = {
  id: string;
  invoiceNo: string;
  clientName: string;
  destination: string;
  trackingCode: string;
  warrantyYears: string;
  status: "packing" | "shipped" | "delivered";
};

const INITIAL_RECORDS: ShipmentWarranty[] = [
  {
    id: "sw-1",
    invoiceNo: "INV-2026-104",
    clientName: "م. خالد الدسوقي",
    destination: "القاهرة - التجمع الخامس",
    trackingCode: "TAMCO-EG-8821",
    warrantyYears: "10 سنوات (ضمان هيكلي)",
    status: "shipped",
  },
  {
    id: "sw-2",
    invoiceNo: "INV-2026-109",
    clientName: "أ. فهد القحطاني",
    destination: "المملكة العربية السعودية - الرياض (شحن دولي)",
    trackingCode: "TAMCO-INT-9940",
    warrantyYears: "10 سنوات + شهادة جودة دمياط",
    status: "packing",
  },
];

export function ShippingWarrantySection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [records, setRecords] = useState<ShipmentWarranty[]>(INITIAL_RECORDS);
  const [invoiceNo, setInvoiceNo] = useState("");
  const [clientName, setClientName] = useState("");
  const [destination, setDestination] = useState("");

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceNo.trim() || !clientName.trim()) return;
    const item: ShipmentWarranty = {
      id: `sw-${Date.now()}`,
      invoiceNo,
      clientName,
      destination: destination || "شحن داخلي",
      trackingCode: `TAMCO-${Math.floor(1000 + Math.random() * 9000)}`,
      warrantyYears: "10 سنوات (ضمان هيكلي معتمد)",
      status: "packing",
    };
    setRecords([item, ...records]);
    setInvoiceNo("");
    setClientName("");
    setDestination("");
    onStatus(`تم إصدار شهادة الضمان وبوليصة الشحن للفاتورة: ${item.invoiceNo}`);
  };

  const advanceStatus = (id: string, next: ShipmentWarranty["status"], label: string) => {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status: next } : r)));
    onStatus(`تم تحديث حالة الشحنة إلى: ${label}`);
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      {/* إصدار شهادة ضمان وبوليصة شحن */}
      <form
        onSubmit={handleIssue}
        className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-3"
      >
        <h3 className="text-sm font-bold text-[#754E1A]">
          إصدار شهادة ضمان هيكلي (10 سنوات) وبوليصة شحن
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            placeholder="رقم الفاتورة (مثال: INV-2026-115)"
            value={invoiceNo}
            onChange={(e) => setInvoiceNo(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
            required
          />
          <input
            type="text"
            placeholder="اسم العميل المستلم"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
            required
          />
          <input
            type="text"
            placeholder="وجهة الشحن (محلي أو دولي)"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] px-3.5 py-2.5 outline-none focus:border-[#754E1A]"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-amber-900 text-amber-50 hover:bg-amber-800 px-5 py-2.5 font-bold text-[#F9E7A0] transition hover:bg-[#5C3D14]"
        >
          إصدار الشهادة وبوليصة الشحن
        </button>
      </form>

      {/* قائمة الشحنات والشهادات */}
      <div className="rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-[#754E1A]">
          سجل الشحنات وشهادات الجودة والضمان ({records.length})
        </h3>
        <div className="space-y-2.5">
          {records.map((rec) => (
            <div
              key={rec.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] p-3.5"
            >
              <div>
                <p className="font-bold text-sm text-[#4A300D]">
                  {rec.clientName} — <span className="text-[#754E1A]" dir="ltr">{rec.invoiceNo}</span>
                </p>
                <p className="text-[#7A624D] mt-0.5">
                  الوجهة: {rec.destination} • التتبع: <strong dir="ltr">{rec.trackingCode}</strong> • {rec.warrantyYears}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 font-bold ${
                    rec.status === "delivered"
                      ? "bg-emerald-100 text-emerald-800"
                      : rec.status === "shipped"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {rec.status === "delivered" ? "تم التسليم" : rec.status === "shipped" ? "جاري الشحن" : "تجهيز وتغليف"}
                </span>
                {rec.status === "packing" && (
                  <button
                    type="button"
                    onClick={() => advanceStatus(rec.id, "shipped", "جاري الشحن")}
                    className="rounded-lg bg-amber-900 text-amber-50 hover:bg-amber-800 px-3 py-1.5 font-bold text-[#F9E7A0] hover:bg-[#5C3D14]"
                  >
                    بدء الشحن
                  </button>
                )}
                {rec.status === "shipped" && (
                  <button
                    type="button"
                    onClick={() => advanceStatus(rec.id, "delivered", "تم التسليم")}
                    className="rounded-lg bg-emerald-700 px-3 py-1.5 font-bold text[#1C120C] hover:bg-emerald-800"
                  >
                    تأكيد الاستلام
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