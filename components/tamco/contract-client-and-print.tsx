"use client";

import React, { useState, useEffect } from "react";
import { ElectronicSignaturePad } from "./electronic-signature-pad";
import { printOfficialTamcoContract } from "../../lib/tamco-contract-printer";

export interface ClientContractDetails {
  fullName: string;
  phone: string;
  cityAndAddress: string;
  nationalIdOrTax: string;
  paymentMethod: "pi" | "cash";
}

interface ContractClientAndPrintProps {
  contractTitle: string;
  totalPriceDisplay: string;
  contractItems: { label: string; value: string }[];
  clauses: string[];
  defaultUserName?: string;
  defaultPaymentMethod?: "pi" | "cash";
  onContractReadyToPay?: (client: ClientContractDetails, signatureHash: string) => void;
}

export function ContractClientAndPrint({
  contractTitle,
  totalPriceDisplay,
  contractItems,
  clauses,
  defaultUserName = "",
  defaultPaymentMethod = "cash",
  onContractReadyToPay,
}: ContractClientAndPrintProps) {
  const [client, setClient] = useState<ClientContractDetails>({
    fullName: defaultUserName,
    phone: "",
    cityAndAddress: "دمياط - جمهورية مصر العربية",
    nationalIdOrTax: "",
    paymentMethod: defaultPaymentMethod,
  });

  const [signature, setSignature] = useState<{
    signerName: string;
    signedAt: string;
    signatureHash: string;
    canvasDataUrl: string;
  } | null>(null);

  const [contractNumber, setContractNumber] = useState<string>("TAMCO-CTR-PENDING");

  useEffect(() => {
    setContractNumber(
      `TAMCO-CTR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`
    );
  }, []);

  useEffect(() => {
    setClient((prev) => ({
      ...prev,
      fullName: defaultUserName || prev.fullName,
      paymentMethod: defaultPaymentMethod,
    }));
  }, [defaultUserName, defaultPaymentMethod]);

  const paymentMethodLabel =
    client.paymentMethod === "pi"
      ? "شبكة Pi Network (عقد ذكي رقمي)"
      : "دفع نقدي (كاش / تحويل بنكي خارجي)";

  const finalItems = [
    ...contractItems,
    { label: "طريقة الدفع المعتمدة", value: paymentMethodLabel },
  ];

  return (
    <div className="bg-white rounded-2xl p-4 border border-[#D8C7B4] shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DCD3] pb-3">
        <div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#3D2414] text-amber-200">
            {contractNumber}
          </span>
          <h3 className="text-sm font-extrabold text-[#3D2414] mt-1">📜 {contractTitle}</h3>
        </div>
        <button
          type="button"
          onClick={() =>
            printOfficialTamcoContract({
              contractNumber,
              contractTitle,
              totalPriceDisplay,
              client,
              contractItems: finalItems,
              clauses,
              signature,
            })
          }
          className="px-4 py-2 rounded-xl bg-[#5C3A21] hover:bg-[#3D2414] text-white text-xs font-bold cursor-pointer"
        >
          🖨️ طباعة العقد الرسمي (PDF)
        </button>
      </div>

      {/* اختيار طريقة الدفع */}
      <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E6DCD3]">
        <label className="block text-xs font-extrabold text-[#3D2414] mb-2">
          💳 حدد طريقة الدفع في العقد:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setClient({ ...client, paymentMethod: "pi" })}
            className={`p-2.5 rounded-xl border text-xs font-bold text-right transition cursor-pointer ${
              client.paymentMethod === "pi"
                ? "border-[#05C3A2] bg-[#05C3A2]/15 text-[#065439]"
                : "border-[#D8C7B4] bg-white text-[#5C3A21]"
            }`}
          >
            🟣 عميل شبكة Pi Network (الدفع بعملة Pi)
          </button>
          <button
            type="button"
            onClick={() => setClient({ ...client, paymentMethod: "cash" })}
            className={`p-2.5 rounded-xl border text-xs font-bold text-right transition cursor-pointer ${
              client.paymentMethod === "cash"
                ? "border-[#05C3A2] bg-[#05C3A2]/15 text-[#065439]"
                : "border-[#D8C7B4] bg-white text-[#5C3A21]"
            }`}
          >
            💵 عميل خارجي (الدفع كاش / السعر العالمي USD - EGP)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="text"
          value={client.fullName}
          onChange={(e) => setClient({ ...client, fullName: e.target.value })}
          placeholder="الاسم بالكامل *"
          className="p-2.5 rounded-xl border border-[#D8C7B4] bg-[#FAF7F2] text-xs font-bold"
        />
        <input
          type="tel"
          value={client.phone}
          onChange={(e) => setClient({ ...client, phone: e.target.value })}
          placeholder="رقم الهاتف / واتساب *"
          className="p-2.5 rounded-xl border border-[#D8C7B4] bg-[#FAF7F2] text-xs font-bold"
        />
        <input
          type="text"
          value={client.cityAndAddress}
          onChange={(e) => setClient({ ...client, cityAndAddress: e.target.value })}
          placeholder="العنوان ومدينة الشحن *"
          className="p-2.5 rounded-xl border border-[#D8C7B4] bg-[#FAF7F2] text-xs font-bold"
        />
        <input
          type="text"
          value={client.nationalIdOrTax}
          onChange={(e) => setClient({ ...client, nationalIdOrTax: e.target.value })}
          placeholder="الرقم القومي أو السجل"
          className="p-2.5 rounded-xl border border-[#D8C7B4] bg-[#FAF7F2] text-xs font-bold"
        />
      </div>

      <div className="rounded-xl border border-[#E6DCD3] overflow-hidden">
        <table className="w-full text-xs text-right">
          <tbody>
            {finalItems.map((row, idx) => (
              <tr key={idx} className="border-b border-[#E6DCD3]">
                <th className="bg-[#FAF7F2] p-2 font-bold text-[#5C3A21] w-1/3">{row.label}</th>
                <td className="p-2 font-bold text-[#3D2414]">{row.value}</td>
              </tr>
            ))}
            <tr className="bg-[#065439]/10">
              <th className="p-2 font-extrabold text-[#065439]">الإجمالي المستحق</th>
              <td className="p-2 font-black text-sm text-[#065439]">{totalPriceDisplay}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="space-y-1 bg-[#FAF7F2] p-3 rounded-xl border border-[#E6DCD3] text-[11px] text-[#5C3A21]">
        {clauses.map((clause, i) => (
          <li key={i}>
            <strong>بند ({i + 1}):</strong> {clause}
          </li>
        ))}
      </ul>

      <ElectronicSignaturePad
        signerName={client.fullName}
        contractTitle={contractTitle}
        onSignConfirm={(sig) => {
          setSignature(sig);
          if (onContractReadyToPay) onContractReadyToPay(client, sig.signatureHash);
        }}
      />
    </div>
  );
}