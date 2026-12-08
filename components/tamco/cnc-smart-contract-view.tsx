"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { ContractClientAndPrint, ClientContractDetails } from "./contract-client-and-print";

interface CncContractViewProps {
  title: string;
  wood: string;
  dims: string;
  pricePi: number;
  priceUsd: number;
  priceEgp: number;
  isPiUser: boolean;
  username: string;
  onPayPi: (hash: string) => void;
  onConfirmCash: (hash: string) => void;
}

export function CncSmartContractView({
  title, wood, dims, pricePi, priceUsd, priceEgp, isPiUser, username, onPayPi, onConfirmCash,
}: CncContractViewProps) {
  const [signedHash, setSignedHash] = useState<string | null>(null);
  const [clientData, setClientData] = useState<ClientContractDetails | null>(null);
  const [cashDone, setCashDone] = useState(false);

  const isPiMode = clientData ? clientData.paymentMethod === "pi" : isPiUser;

  return (
    <div className="space-y-4">
      {cashDone && (
        <div className="rounded-xl border-2 border-[#05C3A2] bg-[#05C3A2]/10 p-3 flex items-center gap-2 text-[#065439] text-xs font-bold">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>✅ تم اعتماد العقد كاش بنجاح! يمكنك طباعة العقد الرسمي أعلاه الآن.</span>
        </div>
      )}

      <ContractClientAndPrint
        contractTitle={`عقد تشغيل وتنفيذ CNC: ${title}`}
        totalPriceDisplay={isPiUser ? `${pricePi} Pi` : `$${priceUsd} USD (${priceEgp.toLocaleString("en-US")} ج.م)`}
        defaultUserName={username}
        defaultPaymentMethod={isPiUser ? "pi" : "cash"}
        contractItems={[
          { label: "اسم التصميم", value: title },
          { label: "نوع الخشب", value: wood },
          { label: "المقاسات والعمق", value: dims },
          { label: "نوع الحساب", value: isPiUser ? `عضو Pi (${username})` : "عميل خارجي (USD / كاش)" },
        ]}
        clauses={[
          "يلتزم الطرف الأول (ورش تامكو - دمياط) بتنفيذ الحفر الرقمي CNC وفق المقاسات ونوع الخشب المحدد.",
          "يلتزم الطرف الثاني بسداد قيمة أمر الشغل بالطريقة المعتمدة (محفظة Pi الذكية أو الدفع كاش).",
          "يُعد التوقيع الإلكتروني المثبت أدناه ملزماً للطرفين ووثيقة رسمية قابلة للطباعة.",
        ]}
        onContractReadyToPay={(c, h) => { setClientData(c); setSignedHash(h); }}
      />

      <div className="rounded-2xl border-2 border-[#C88A4B] bg-[#FAF7F2] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#05C3A2]" />
          <p className="text-xs font-extrabold text-[#3D2414]">
            {signedHash ? `✅ جاهز للاعتماد (${isPiMode ? `${pricePi} Pi` : `$${priceUsd} USD`})` : "⚠️ وقّع العقد إلكترونياً أعلاه أولاً"}
          </p>
        </div>

        <button
          type="button"
          disabled={!signedHash}
          onClick={() => {
            if (!signedHash) return;
            if (isPiMode) onPayPi(signedHash);
            else { onConfirmCash(signedHash); setCashDone(true); }
          }}
          className={`px-5 py-2.5 rounded-xl text-white font-bold text-xs disabled:opacity-40 cursor-pointer ${
            isPiMode ? "bg-[#05C3A2] hover:bg-[#049E8A]" : "bg-[#065439] hover:bg-[#043d29]"
          }`}
        >
          {isPiMode ? `🟣 الدفع عبر محفظة Pi (${pricePi} Pi)` : `💵 اعتماد العقد كاش ($${priceUsd} USD)`}
        </button>
      </div>
    </div>
  );
}