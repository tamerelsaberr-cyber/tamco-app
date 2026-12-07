"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Printer, FileText } from "lucide-react";
import { OrderTrackingItem } from "../../app/tamcoData";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { OrdersTracking } from "./orders-tracking";
import { PaymentMethodsSection } from "./payment-methods-section";
import { ProfileStatementPrint } from "./profile-statement";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

interface ProfileOrdersSectionProps {
  orders: OrderTrackingItem[];
  cartCount: number;
  totalCartAmount: number;
  onCheckoutCart: () => void;
}

export function ProfileOrdersSection({
  orders,
  cartCount,
  totalCartAmount,
  onCheckoutCart,
}: ProfileOrdersSectionProps) {
  const { isAuthenticated, username } = usePiAuth();
  const [showStatementPrint, setShowStatementPrint] = useState(false);

  const cfg = getPiMarketConfig();
  const cashCartEgp = Math.round(
    totalCartAmount * cfg.internalNetworkRateUsd * cfg.usdToEgpRate
  );

  return (
    <div dir="rtl" className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#5C3A21]/20 bg-white p-5">
        <div>
          <h2 className="text-lg font-bold text-[#5C3A21]">
            المعاملات المالية، العقود، وتتبع الشحنات
          </h2>
          <p className="text-xs text-[#6B5344] mt-0.5">
            {isAuthenticated
              ? `عضو شبكة Pi المعتمد (${username}) • نظام التسوية اللحظية والعقود الذكية`
              : "نظام التعاقد المباشر والمعارض (التسويات النقدية بالعملات اليومية)"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowStatementPrint(!showStatementPrint)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3D2414] px-3 py-1.5 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
          >
            <Printer size={14} />
            {showStatementPrint ? "إغلاق الطباعة" : "طباعة كشف المعاملات"}
          </button>

          <Link
            href="/admin"
            className="rounded-lg border border-[#5C3A21]/30 px-3 py-1.5 text-xs font-semibold text-[#5C3A21] hover:bg-[#F9F6F0]"
          >
            لوحة الإدارة
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-[#C88A4B] bg-[#FAF7F2] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#3D2414]">
              بوابة العقود الرسمية واعتماد التصنيع
            </h3>
            <p className="text-xs text-[#6B5344] mt-0.5">
              {isAuthenticated
                ? "إصدار واعتماد عقود شبكة Pi بعد الموافقة على السعر اللحظي."
                : "إصدار عقود التصنيع والتوريد النقدية الرسمية للمعارض والعملاء."}
            </p>
          </div>

          <Link
            href="/smart-contract"
            className="inline-flex items-center gap-2 rounded-xl bg-[#065439] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-90"
          >
            <FileText size={15} />
            <span>
              {isAuthenticated
                ? "فتح عقد شبكة Pi المعتمد"
                : "فتح عقد التصنيع والتوريد (نقدي)"}
            </span>
          </Link>
        </div>

        {isAuthenticated && (
          <div className="pt-3 border-t border-[#D8C7B4]">
            <PaymentMethodsSection
              amount={totalCartAmount > 0 ? Number(totalCartAmount.toFixed(2)) : 5}
              memo="Tamco Smart Contract & Orders Settlement"
            />
          </div>
        )}
      </div>

      {cartCount > 0 && (
        <div className="rounded-xl border border-[#5C3A21]/20 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm font-medium text-[#5C3A21]">
                إجمالي السلة المعلقة:{" "}
                <strong dir="ltr" className="text-[#065439]">
                  {totalCartAmount.toFixed(2)} Pi
                </strong>
              </span>
              <button
                type="button"
                onClick={onCheckoutCart}
                className="rounded-lg bg-[#065439] px-4 py-2 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
              >
                اعتماد ودفع السلة بـ Pi
              </button>
            </>
          ) : (
            <>
              <span className="text-sm font-medium text-[#5C3A21]">
                إجمالي السلة النقدية:{" "}
                <strong className="text-[#065439]">
                  {cashCartEgp.toLocaleString("en-US")} ج.م
                </strong>
              </span>
              <button
                type="button"
                onClick={onCheckoutCart}
                className="rounded-lg bg-[#3D2414] px-4 py-2 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
              >
                تأكيد الطلب النقدي (كاش)
              </button>
            </>
          )}
        </div>
      )}

      <div className="rounded-xl border border-[#D8C7B4] bg-white overflow-hidden">
        <OrdersTracking />
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#3D2414]">سجل الطلبات والعقود:</h3>
        {orders.length === 0 ? (
          <div className="rounded-xl border border-[#D8C7B4] bg-white p-6 text-center text-xs text-[#6B5344]">
            لا توجد طلبات مسجلة حالياً.
          </div>
        ) : (
          orders.map((order, idx) => (
            <div
              key={order.id || idx}
              className="rounded-xl border border-[#5C3A21]/15 bg-white p-4 flex items-center justify-between"
            >
              <div>
                <div className="font-semibold text-sm text-[#5C3A21]">
                  {(order as any).productName || (order as any).title || order.id}
                </div>
                <div dir="ltr" className="text-xs text-[#6B5344]">
                  ID: {order.id}
                </div>
              </div>
              <span className="rounded-full bg-[#5C3A21]/10 px-3 py-1 text-xs font-semibold text-[#5C3A21]">
                {String((order as any).status || (order as any).Status || "نشط")}
              </span>
            </div>
          ))
        )}
      </div>

      {showStatementPrint && (
        <ProfileStatementPrint
          orders={orders}
          totalAmount={totalCartAmount}
          isAuthenticated={isAuthenticated}
          username={username}
        />
      )}
    </div>
  );
}