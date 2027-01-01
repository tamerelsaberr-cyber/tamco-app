"use client";
import React, { useState } from "react";
import { Store, FileSignature } from "lucide-react";
import ShowroomLiveEscrowPanel from "./ShowroomLiveEscrowPanel";

const DAMIETTA_SHOWROOMS = [
  { id: "sh-1", name: "معرض النخبة للأثاث الكلاسيكي - دمياط", district: "طريق بورسعيد" },
  { id: "sh-2", name: "جاليري مودرن دمياط", district: "دمياط الجديدة" },
  { id: "sh-3", name: "قصر الأثاث الدمياطي", district: "الشعراء" },
];

export function ShowroomsSection(_props: any) {
  const [selectedId, setSelectedId] = useState(DAMIETTA_SHOWROOMS[0].id);
  const [clientType, setClientType] = useState<"pi" | "cash">("cash");
  const [productSize, setProductSize] = useState<"room" | "piece" | "decor">("room");
  const [amount, setAmount] = useState<number>(45000);

  const currentShowroom =
    DAMIETTA_SHOWROOMS.find((s) => s.id === selectedId) || DAMIETTA_SHOWROOMS[0];

  return (
    <section
      className="space-y-4 p-4 rounded-2xl bg-[#120F0A] border border-[#B48A3E]/50 text-amber-50"
      dir="rtl"
    >
      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#B48A3E]/30 pb-3">
        <div className="flex items-center gap-2">
          <Store className="w-6 h-6 text-[#D4AF37]" />
          <div>
            <h3 className="text-lg font-bold text-[#D4AF37]">
              10. معارض دمياط والبث المباشر
            </h3>
            <p className="text-xs text-amber-200/70">
              إدارة العقود المزدوجة، جولات البث، وضمان تسليم الشحنات
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#B48A3E]/20 text-[#D4AF37] border border-[#B48A3E]">
          <FileSignature className="w-3.5 h-3.5 inline ml-1" /> العقد المزدوج نشط
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
        <div>
          <label className="block text-amber-200/80 mb-1">اختر المعرض:</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full p-2 rounded-lg bg-[#1E1912] border border-[#B48A3E] text-amber-50"
          >
            {DAMIETTA_SHOWROOMS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.district})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-amber-200/80 mb-1">نوع التعاقد (العميل):</label>
          <select
            value={clientType}
            onChange={(e) => setClientType(e.target.value as "pi" | "cash")}
            className="w-full p-2 rounded-lg bg-[#1E1912] border border-[#B48A3E] text-amber-50"
          >
            <option value="cash">عميل خارجي (كاش ج.م فقط)</option>
            <option value="pi">عميل شبكة Pi (رصيد Pi المتفق عليه)</option>
          </select>
        </div>

        <div>
          <label className="block text-amber-200/80 mb-1">حجم المنتج (يحدد النسبة):</label>
          <select
            value={productSize}
            onChange={(e) =>
              setProductSize(e.target.value as "room" | "piece" | "decor")
            }
            className="w-full p-2 rounded-lg bg-[#1E1912] border border-[#B48A3E] text-amber-50"
          >
            <option value="room">غرفة كاملة (نسبة 12%)</option>
            <option value="piece">قطعة أثاث كبيرة (نسبة 10%)</option>
            <option value="decor">إكسسوار / ديكور (نسبة 8%)</option>
          </select>
        </div>

        <div>
          <label className="block text-amber-200/80 mb-1">إجمالي قيمة التعاقد:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full p-2 rounded-lg bg-[#1E1912] border border-[#B48A3E] text-amber-50 font-bold"
          />
        </div>
      </div>

      <ShowroomLiveEscrowPanel
        showroomName={currentShowroom.name}
        productSize={productSize}
        clientType={clientType}
        totalAmount={amount}
      />
    </section>
  );
}

export default ShowroomsSection;