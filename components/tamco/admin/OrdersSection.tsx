"use client";
import React, { useState, useEffect } from "react";
import { OrderRecord, ClientChannel, INITIAL_ORDERS_LIST } from "./orders-data";
import { OrdersTable } from "./OrdersTable";

export function OrdersSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS_LIST);
  const [customer, setCustomer] = useState("");
  const [channel, setChannel] = useState<ClientChannel>("pi");
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_orders_list"); if (s) setOrders(JSON.parse(s)); } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("tamco_orders_list", JSON.stringify(orders)); } catch {}
  }, [orders]);

  const handleAddOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || !product.trim() || !amount.trim()) return;
    const item: OrderRecord = {
      id: `ORD-2027-${String(orders.length + 1).padStart(2, "0")}`,
      customer: customer.trim(),
      channel,
      product: product.trim(),
      amount: channel === "pi" && !amount.includes("Pi") ? `${amount.trim()} Pi` : amount.trim(),
      stage: "مراجعة العقد",
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders([item, ...orders]);
    setCustomer(""); setProduct(""); setAmount("");
    onStatus(`تم تسجيل الطلب (${item.id}) لعميل ${channel === "pi" ? "شبكة Pi" : "كاش"}.`);
  };

  const handleAdvance = (id: string, nextStage: OrderRecord["stage"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, stage: nextStage } : o)));
    onStatus(`تم تحديث مرحلة الطلب ${id} إلى: ${nextStage}`);
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <form onSubmit={handleAddOrder} className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
        <h3 className="text-sm font-bold text-[#754E1A]">تسجيل طلب جديد (تمييز عميل Pi عن الكاش)</h3>
        <div className="grid gap-3 sm:grid-cols-4">
          <input type="text" placeholder="اسم العميل أو @username" value={customer} onChange={(e) => setCustomer(e.target.value)} className="rounded-xl px-3 py-2" required />
          <select value={channel} onChange={(e) => setChannel(e.target.value as ClientChannel)} className="rounded-xl px-3 py-2">
            <option value="pi">عميل شبكة Pi (دفع Pi)</option>
            <option value="cash">عميل خارجي (دفع كاش فقط)</option>
          </select>
          <input type="text" placeholder="المنتج أو المواصفات" value={product} onChange={(e) => setProduct(e.target.value)} className="rounded-xl px-3 py-2" required />
          <input type="text" placeholder={channel === "pi" ? "السعر بـ Pi (مثال: 400)" : "السعر كاش (مثال: 25,000 ج.م)"} value={amount} onChange={(e) => setAmount(e.target.value)} className="rounded-xl px-3 py-2" required />
        </div>
        <button type="submit" className="rounded-xl bg-[#754E1A] px-5 py-2 text-xs font-bold text-[#F9E7A0] hover:bg-[#5C3D14]">
          إضافة الطلب للجدول
        </button>
      </form>

      <OrdersTable orders={orders} onAdvanceStage={handleAdvance} />
    </div>
  );
}