import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { QRCodeSVG } from "qrcode.react";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

export interface ClientAndSpecsInfo {
  clientName: string;
  clientPhone: string;
  clientAddress?: string;
  woodType: string;       // مثال: خشب زان أحمر روماني
  finishType: string;     // مثال: دهان دوكو فرن / أستر مط
  deliveryDays: number;   // مدة التسليم بالأيام
}

export interface TamcoDocumentProps {
  title: string;
  subtitle: string;
  referenceId?: string;
  issuedAt?: Date;
  verificationUrl: string; // رابط التحقق من الفاتورة أو رابط الدفع عبر Pi
  internalPiAmount: number;
  clientInfo: ClientAndSpecsInfo;
  includeFooter?: boolean;
  children: React.ReactNode; // جدول البنود والمقايسة
}

export const TamcoOfficialDocument: React.FC<TamcoDocumentProps> = ({
  title,
  subtitle,
  referenceId,
  issuedAt = new Date(),
  verificationUrl,
  internalPiAmount,
  clientInfo,
  includeFooter = true,
  children,
}) => {
  const printRef = useRef<HTMLDivElement>(null);

  // توليد رقم مرجعي تلقائي إذا لم يتم تمريره
  const docRefId =
    referenceId ||
    `TAMCO-${issuedAt.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  // تنسيق التاريخ والوقت (بتوقيت مصر)
  const formattedDate = issuedAt.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = issuedAt.toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // حساب العملات بأمان
  const cfg = getPiMarketConfig();
  const safePiAmount = Number.isFinite(internalPiAmount) ? internalPiAmount : 0;
  const baseUsd = Number((safePiAmount * cfg.internalNetworkRateUsd).toFixed(2));
  const externalGlobalPi =
    cfg.globalExchangeRateUsd > 0
      ? Number((baseUsd / cfg.globalExchangeRateUsd).toFixed(2))
      : 0;
  const totalEgp = Math.round(baseUsd * cfg.usdToEgpRate).toLocaleString("en-US");

  // دالة الطباعة المباشرة
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${title} - ${docRefId}`,
  });

  return (
    <div dir="rtl" className="w-full">
      {/* زر الطباعة (يختفي تلقائياً أثناء الطباعة) */}
      <div className="mb-4 flex justify-end print:hidden">
        <button
          onClick={() => handlePrint()}
          className="px-5 py-2.5 bg-[#3D2414] text-white font-bold rounded-lg shadow hover:bg-[#52321D] transition cursor-pointer"
        >
          🖨️ طباعة المستند / حفظ PDF
        </button>
      </div>

      {/* منطقة الطباعة الفعلية */}
      <div
        ref={printRef}
        className="relative bg-white text-[#3D2414] p-6 mx-auto max-w-[210mm] border border-[#D8C7B4] shadow-sm print:shadow-none print:border-none print:p-0"
        style={{
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        {/* إعدادات هوامش الصفحة للطباعة */}
        <style>{`
          @media print {
            @page { margin: 12mm; size: A4; }
            .no-break { break-inside: avoid; page-break-inside: avoid; }
          }
        `}</style>

        {/* العلامة المائية في الخلفية */}
        <div className="fixed inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none z-0">
          <img src="/logo.png" alt="Watermark" width={400} />
        </div>

        <div className="relative z-10">
          {/* 1. الترويسة + الرقم المرجعي + QR Code */}
          <div className="flex justify-between items-center border-b-2 border-[#3D2414] pb-3 mb-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="TAMCO Logo"
                width={58}
                height={58}
                className="rounded-full border-[1.5px] border-[#C88A4B] object-cover"
              />
              <div>
                <h2 className="m-0 text-base font-bold text-[#3D2414]">
                  TAMCO Furniture & 3D Studio
                </h2>
                <small className="text-[#6B5344] font-bold block">{subtitle}</small>
                <div className="mt-1 text-[11px] text-[#065439] font-semibold">
                  رقم المرجع: <span dir="ltr">{docRefId}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* بيانات الشركة والتوقيت */}
              <div className="text-[11px] leading-relaxed text-left text-[#3D2414]">
                <div>العنوان: دمياط الجديدة، مصر</div>
                <div>هاتف / واتساب: <span dir="ltr">01002983878</span></div>
                <div className="text-[#6B5344] mt-0.5">
                  تاريخ الإصدار: {formattedDate} ({formattedTime})
                </div>
              </div>

              {/* رمز الاستجابة السريعة QR Code */}
              <div className="flex flex-col items-center p-1.5 border border-[#D8C7B4] rounded bg-[#FAF7F2]">
                <QRCodeSVG
                  value={verificationUrl}
                  size={56}
                  fgColor="#3D2414"
                  bgColor="#FAF7F2"
                />
                <span className="text-[8px] text-[#6B5344] mt-1 font-bold">
                  امسح للتحقق / الدفع
                </span>
              </div>
            </div>
          </div>

          {/* 2. قسم بيانات العميل ومواصفات الخامات */}
          <div className="no-break grid grid-cols-2 gap-3 mb-4 p-3 rounded-lg border border-[#D8C7B4] bg-[#FAF7F2] text-xs">
            <div className="space-y-1 border-l border-[#D8C7B4] pl-3">
              <div className="font-bold text-[#3D2414] border-b border-[#D8C7B4] pb-1 mb-1">
                بيانات العميل:
              </div>
              <div>
                <span className="text-[#6B5344]">الاسم:</span>{" "}
                <strong>{clientInfo.clientName}</strong>
              </div>
              <div>
                <span className="text-[#6B5344]">رقم الهاتف:</span>{" "}
                <strong dir="ltr">{clientInfo.clientPhone}</strong>
              </div>
              {clientInfo.clientAddress && (
                <div>
                  <span className="text-[#6B5344]">العنوان:</span>{" "}
                  <span>{clientInfo.clientAddress}</span>
                </div>
              )}
            </div>

            <div className="space-y-1 pr-1">
              <div className="font-bold text-[#3D2414] border-b border-[#D8C7B4] pb-1 mb-1">
                المواصفات الفنية والتنفيذ:
              </div>
              <div>
                <span className="text-[#6B5344]">نوع الأخشاب:</span>{" "}
                <strong>{clientInfo.woodType}</strong>
              </div>
              <div>
                <span className="text-[#6B5344]">التشطيب والدهان:</span>{" "}
                <strong>{clientInfo.finishType}</strong>
              </div>
              <div>
                <span className="text-[#6B5344]">مدة التنفيذ المتوقعة:</span>{" "}
                <strong>{clientInfo.deliveryDays} يوم عمل</strong>
              </div>
            </div>
          </div>

          {/* 3. محتوى المستند (جدول البنود والكميات) */}
          <div className="my-3">{children}</div>

          {/* 4. صندوق ملخص الأسعار متعدد العملات */}
          <div className="no-break mt-4 p-3.5 border-[1.5px] border-[#065439] rounded-xl bg-[#F3FAF7]">
            <div className="text-xs font-bold text-[#065439] mb-1.5">
              السعر النهائي المعتمد (شامل الخامات والمصنعية والتشطيب):
            </div>
            <div className="flex flex-wrap justify-between gap-2.5 text-[13px]">
              <div>
                • لأعضاء شبكة Pi (السعر الداخلي):{" "}
                <strong dir="ltr" className="text-[#3D2414]">
                  {safePiAmount.toLocaleString("en-US")} Pi
                </strong>
              </div>
              <div>
                • السعر العالمي (دولار أمريكي):{" "}
                <strong dir="ltr" className="text-[#065439]">
                  ${baseUsd.toLocaleString("en-US")} USD
                </strong>{" "}
                <small dir="ltr">({externalGlobalPi} Pi عالمي)</small>
              </div>
              <div>
                • الدفع النقدي (جنيه مصري):{" "}
                <strong className="text-[#065439]">{totalEgp} ج.م</strong>
              </div>
            </div>
            <div className="text-[10px] text-[#6B5344] mt-1.5">
              * عرض السعر بالعملات الخارجية مثبت لمدة 24 ساعة من تاريخ ووقت الإصدار أعلاه وفقاً لسعر الصرف العالمي.
            </div>
          </div>

          {/* 5. تذييل التوقيعات */}
          {includeFooter && (
            <div className="no-break mt-4 px-3.5 py-2.5 border border-[#D8C7B4] rounded-lg bg-[#FAF7F2] flex justify-between text-[11px] text-[#3D2414]">
              <span>توقيع العميل: ...........................</span>
              <span>المسؤول المختص: ...........................</span>
              <span>اعتماد إدارة تامكو - دمياط: ...........................</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};