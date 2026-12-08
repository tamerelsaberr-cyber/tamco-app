import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { QRCodeSVG } from "qrcode.react";
import { getPiMarketConfig } from "../../lib/pi-liquidity-router";
import { ClientAndSpecsInfo } from "./tamco-official-document";

export interface ExternalDocumentProps {
  title: string;
  subtitle: string;
  referenceId: string;
  verificationUrl: string;
  totalEgpAmount: number;
  clientInfo: ClientAndSpecsInfo;
  children: React.ReactNode;
}

export const TamcoExternalDocument: React.FC<ExternalDocumentProps> = ({
  title,
  subtitle,
  referenceId,
  verificationUrl,
  totalEgpAmount,
  clientInfo,
  children,
}) => {
  const printRef = useRef<HTMLDivElement>(null);
  const issuedAt = new Date();

  const cfg = getPiMarketConfig();
  const totalUsd =
    cfg.usdToEgpRate > 0
      ? Number((totalEgpAmount / cfg.usdToEgpRate).toFixed(2))
      : 0;

  const formattedDate = issuedAt.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${title} - ${referenceId}`,
  });

  return (
    <div dir="rtl" className="w-full">
      <div className="mb-4 flex justify-end print:hidden">
        <button
          onClick={() => handlePrint()}
          className="px-5 py-2.5 bg-[#3D2414] text-white font-bold rounded-lg shadow hover:bg-[#52321D] transition cursor-pointer"
        >
          🖨️ طباعة العقد الرسمي (نسخة المعارض والعملاء)
        </button>
      </div>

      <div
        ref={printRef}
        className="relative bg-white text-[#3D2414] p-6 mx-auto max-w-[210mm] border border-[#D8C7B4] shadow-sm print:shadow-none print:border-none print:p-0"
        style={{
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        <style>{`
          @media print {
            @page { margin: 12mm; size: A4; }
            .no-break { break-inside: avoid; page-break-inside: avoid; }
          }
        `}</style>

        {/* العلامة المائية */}
        <div className="fixed inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none z-0">
          <img src="/logo.png" alt="Watermark" width={400} />
        </div>

        <div className="relative z-10">
          {/* الترويسة */}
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
                <div className="mt-1 text-[11px] text-[#3D2414] font-semibold">
                  رقم العقد المرجعي: <span dir="ltr">{referenceId}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-[11px] leading-relaxed text-left text-[#3D2414]">
                <div>العنوان: دمياط الجديدة، مصر</div>
                <div>هاتف / واتساب: <span dir="ltr">01002983878</span></div>
                <div className="text-[#6B5344] mt-0.5">تاريخ التحرير: {formattedDate}</div>
              </div>

              <div className="flex flex-col items-center p-1.5 border border-[#D8C7B4] rounded bg-[#FAF7F2]">
                <QRCodeSVG value={verificationUrl} size={54} fgColor="#3D2414" bgColor="#FAF7F2" />
                <span className="text-[8px] text-[#6B5344] mt-1 font-bold">رمز توثيق العقد</span>
              </div>
            </div>
          </div>

          {/* بيانات الطرف الثاني (المعرض أو العميل) */}
          <div className="no-break grid grid-cols-2 gap-3 mb-4 p-3 rounded-lg border border-[#D8C7B4] bg-[#FAF7F2] text-xs">
            <div className="space-y-1 border-l border-[#D8C7B4] pl-3">
              <div className="font-bold text-[#3D2414] border-b border-[#D8C7B4] pb-1 mb-1">
                بيانات الطرف الثاني (العميل / المعرض):
              </div>
              <div>الاسم التجاري / الشخصي: <strong>{clientInfo.clientName}</strong></div>
              <div>رقم التواصل: <strong dir="ltr">{clientInfo.clientPhone}</strong></div>
              <div>العنوان: <span>{clientInfo.clientAddress}</span></div>
            </div>

            <div className="space-y-1 pr-1">
              <div className="font-bold text-[#3D2414] border-b border-[#D8C7B4] pb-1 mb-1">
                المواصفات الفنية للتصنيع:
              </div>
              <div>نوع الأخشاب: <strong>{clientInfo.woodType}</strong></div>
              <div>التشطيب والدهان: <strong>{clientInfo.finishType}</strong></div>
              <div>مدة التسليم: <strong>{clientInfo.deliveryDays} يوم عمل</strong></div>
            </div>
          </div>

          {/* جدول البنود */}
          <div className="my-3">{children}</div>

          {/* ملخص القيمة المالية (جنيه مصري ودولار فقط) */}
          <div className="no-break mt-4 p-3.5 border-[1.5px] border-[#3D2414] rounded-xl bg-[#FAF7F2]">
            <div className="text-xs font-bold text-[#3D2414] mb-1.5">
              إجمالي القيمة التعاقدية المعتمدة (شامل الخامات والمصنعية والتشطيب):
            </div>
            <div className="flex flex-wrap justify-between gap-4 text-sm">
              <div>
                • الإجمالي بالجنيه المصري:{" "}
                <strong className="text-[#065439] text-base">
                  {Math.round(totalEgpAmount).toLocaleString("en-US")} ج.م
                </strong>
              </div>
              <div>
                • ما يعادله للتعاقدات الدولية:{" "}
                <strong dir="ltr" className="text-[#3D2414]">
                  ${totalUsd.toLocaleString("en-US")} USD
                </strong>
              </div>
            </div>
          </div>

          {/* التوقيعات */}
          <div className="no-break mt-4 px-3.5 py-2.5 border border-[#D8C7B4] rounded-lg bg-[#FAF7F2] flex justify-between text-[11px] text-[#3D2414]">
            <span>توقيع الطرف الثاني (العميل / المعرض): ...........................</span>
            <span>اعتماد إدارة تامكو - دمياط: ...........................</span>
          </div>
        </div>
      </div>
    </div>
  );
};