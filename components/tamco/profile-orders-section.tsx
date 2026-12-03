"use client";

import React from "react";
import Link from "next/link";
import { OrderTrackingItem } from "../../app/tamcoData";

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
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between rounded-xl border border-[#5C3A21]/20 bg-white p-5">
        <div>
          <h2 className="text-lg font-bold text-[#5C3A21]">
            Order & Shipment Tracking
          </h2>
          <p className="text-xs text-muted-foreground">
            Pi Network Profit Split Active (70% App / 30% Network)
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-lg border border-[#5C3A21]/30 px-3 py-1.5 text-xs font-semibold text-[#5C3A21] hover:bg-[#F9F6F0]"
        >
          Admin Panel
        </Link>
      </div>

      <div className="space-y-3">
        {orders.map((order, idx) => (
          <div
            key={order.id || idx}
            className="rounded-xl border border-[#5C3A21]/15 bg-white p-4 flex items-center justify-between"
          >
            <div>
              <div className="font-semibold text-sm text-[#5C3A21]">
                {(order as any).productName ||
                  (order as any).title ||
                  order.id}
              </div>
              <div dir="ltr" className="text-xs text-muted-foreground">
                ID: {order.id}
              </div>
            </div>
            <span className="rounded-full bg-[#5C3A21]/10 px-3 py-1 text-xs font-semibold text-[#5C3A21]">
              {String((order as any).status || (order as any).Status || "Active")}
            </span>
          </div>
        ))}
      </div>

      {cartCount > 0 && (
        <div className="rounded-xl border border-[#5C3A21]/20 bg-white p-4 flex items-center justify-between">
          <span className="text-sm font-medium text-[#5C3A21]">
            Pending Cart Total:{" "}
            <strong dir="ltr">{totalCartAmount.toFixed(2)} Pi</strong>
          </span>
          <button
            onClick={onCheckoutCart}
            className="rounded-lg bg-[#5C3A21] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
          >
            Pay Cart with Pi
          </button>
        </div>
      )}
    </div>
  );
}
