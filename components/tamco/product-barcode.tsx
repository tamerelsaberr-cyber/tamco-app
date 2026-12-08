"use client";

import { useState } from "react";
import { QrCode, X, Printer, Copy, Check, FileSpreadsheet, Hammer } from "lucide-react";

interface ProductBarcodeProps {
  sku: string;
  name: string;
  wood?: string;
  pricePer?: number;
  dimensions?: string;
}

export function ProductBarcode({
  sku,
  name,
  wood = "خشب زان أحمر طبيعي 100%",
  pricePer = 0,
  dimensions = "حسب المقاس المعتمد بالعقد",
}: ProductBarcodeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const refCode = `TM-2026-${sku.padStart(4, "0")}`;
  const priceEgp = Math.round(pricePer * 15000);
  const downPaymentPi = Number((pricePer * 0.5).toFixed(4));
  const stagesPi = Number((pricePer * 0.4).toFixed(4));
  const holdPi = Number((pricePer * 0.1).toFixed(4));

  const qrPayload = encodeURIComponent(
    `REF:${refCode}|ITEM:${name}|WOOD:${wood}|PI:${pricePer}|EGP:${priceEgp}|ESCROW:50-40-10`
  );
  const qrUrl = `https://qrserver.com{qrPayload}&color=3D2414`;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(refCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        title="الباركود المرجعي للورشة والمحاسبة والفاتورة"
        className="absolute bottom-2 left-2 z-10 flex items-center gap-1 bg-white/95 hover:bg-white text-[#3D2414] border border-[#E6DCD3] px-2 py-1 rounded-lg shadow-xs text-[10px] font-extrabold transition"
      >
        <QrCode className="w-3.5 h-3.5 text-[#C88A4B]" />
        <span dir="ltr">{refCode}</span>
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-sm rounded-2xl p-5 border border-[#E6DCD3] shadow-xl relative text-right"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="إغلاق"
              className="absolute top-3.5 left-3.5 p-1 rounded-lg text-[#6B5344] hover:bg-[#FAF7F4]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-3">
              <span className="text-[11px] font-bold text-[#C88A4B]">
                مرجع التصنيع والورش والمحاسبة
              </span>
              <h3 className="text-sm font-extrabold text-[#3D2414] mt-0.5">{name}</h3>
            </div>

            <div className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-3 flex items-center justify-between gap-3 mb-3">
              <img src={qrUrl} alt={`باركود ${refCode}`} className="w-24 h-24 rounded-lg bg-white p-1 border border-[#E6DCD3]" />
              <div className="flex-1 space-y-1.5">
                <div className="text-[11px] text-[#8C6D59]">الكود المرجعي للفاتورة:</div>
                <div className="text-xs font-extrabold text-[#3D2414] tracking-wider" dir="ltr">
                  {refCode}
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-[#EFE6DD] text-[#3D2414] border border-[#E6DCD3] px-2.5 py-1 rounded-lg transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#C88A4B]" />}
                  <span>{copied ? "تم النسخ للفاتورة" : "نسخ الكود"}</span>
                </button>
              </div>
            </div>

            <div className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-2.5 mb-2.5 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#3D2414] mb-1">
                <Hammer className="w-3.5 h-3.5 text-[#C88A4B]" />
                <span>بيانات أمر التشغيل (ورش دمياط):</span>
              </div>
              <div className="flex justify-between text-[#6B5344]">
                <span>الخامة المعتمدة:</span>
                <strong className="text-[#3D2414]">{wood}</strong>
              </div>
              <div className="flex justify-between text-[#6B5344]">
                <span>المقاسات:</span>
                <strong className="text-[#3D2414]">{dimensions}</strong>
              </div>
            </div>

            <div className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-2.5 mb-3 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#3D2414] mb-1">
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#05C3A2]" />
                <span>القيد المحاسبي وتوزيع الفاتورة:</span>
              </div>
              <div className="flex justify-between text-[#6B5344]">
                <span>إجمالي القيمة:</span>
                <strong className="text-[#3D2414]">{pricePer} Pi ({priceEgp.toLocaleString()} ج.م)</strong>
              </div>
              <div className="flex justify-between text-[#6B5344]">
                <span>مقدم التصميم (50%):</span>
                <strong className="text-[#05C3A2]">{downPaymentPi} Pi</strong>
              </div>
              <div className="flex justify-between text-[#6B5344]">
                <span>مراحل الورشة (40%):</span>
                <strong className="text-[#3D2414]">{stagesPi} Pi (20% + 20%)</strong>
              </div>
              <div className="flex justify-between text-[#6B5344]">
                <span>ضمان الشحن المحجوز (10%):</span>
                <strong className="text-[#C88A4B]">{holdPi} Pi</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-xl bg-[#3D2414] hover:bg-[#2C1810] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Printer className="w-4 h-4 text-[#C88A4B]" />
              <span>طباعة ملصق الورشة والفاتورة</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
