"use client";

import React from "react";
import { OrderTrackingItem } from "../../app/tamcoData";
import { TamcoUniversalPrintWrapper } from "./tamco-universal-print";

interface StatementPrintProps {
  orders: OrderTrackingItem[];
  totalAmount: number;
  isAuthenticated: boolean;
  username: string | null;
}

export const ProfileStatementPrint: React.FC<StatementPrintProps> = ({
  orders,
  totalAmount,
  isAuthenticated,
  username,
}) => {
  return (
    <div className="pt-4 border-t-2 border-[#C88A4B]">
      <TamcoUniversalPrintWrapper
        section="contract"
        documentTitle="كشف معاملات وعقود عميل - TAMCO"
        documentSubtitle="قسم الحسابات والعقود الرسمية - دمياط الجديدة"
        basePiPrice={totalAmount > 0 ? totalAmount : 5}
        clientInfo={{
          clientName:
            isAuthenticated && username
              ? `عضو شبكة Pi (${username})`
              : "عميل / معرض خارجي",
          clientPhone: "مسجل بالنظام",
          woodType: "حسب بنود التعاقد",
          finishType: "حسب بنود التعاقد",
          deliveryDays: 30,
        }}
      >
        <table className="w-full border-collapse text-xs mb-3">
          <thead>
            <tr className="bg-[#FAF7F2]">
              <th className="border border-[#D8C7B4] p-2">رقم الطلب / العقد</th>
              <th className="border border-[#D8C7B4] p-2">البيان</th>
              <th className="border border-[#D8C7B4] p-2">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((ord, i) => (
                <tr key={ord.id || i}>
                  <td className="border border-[#D8C7B4] p-2 text-center" dir="ltr">
                    {ord.id}
                  </td>
                  <td className="border border-[#D8C7B4] p-2 text-center font-bold">
                    {(ord as any).productName || (ord as any).title || "تعاقد أثاث"}
                  </td>
                  <td className="border border-[#D8C7B4] p-2 text-center">
                    {String((ord as any).status || "نشط")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="border border-[#D8C7B4] p-2 text-center">
                  كشف حساب ومعاملات نشط لدى TAMCO Furniture & 3D Studio
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </TamcoUniversalPrintWrapper>
    </div>
  );
};