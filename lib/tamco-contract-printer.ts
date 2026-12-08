import {
  wrapWithTamcoOfficialDocument,
  getTamcoOfficialSealHtml,
} from "../components/print/tamco-print-brand";

export function printOfficialTamcoContract(params: {
  contractNumber: string;
  contractTitle: string;
  totalPriceDisplay: string;
  client: { fullName: string; phone: string; cityAndAddress: string; nationalIdOrTax: string };
  contractItems: { label: string; value: string }[];
  clauses: string[];
  signature: { signerName: string; signatureHash: string; canvasDataUrl: string } | null;
}) {
  const rowsHtml = params.contractItems
    .map((r) => `<tr><th style="width:32%;text-align:right;">${r.label}</th><td style="text-align:right;">${r.value}</td></tr>`)
    .join("");

  const clausesHtml = params.clauses
    .map((c, i) => `<li style="margin-bottom:4px;"><strong>بند (${i + 1}):</strong> ${c}</li>`)
    .join("");

  const signatureHtml = params.signature
    ? `<img src="${params.signature.canvasDataUrl}" style="max-height:65px;margin:4px auto;display:block;"/><small>${params.signature.signerName} (${params.signature.signatureHash})</small>`
    : `<p style="color:#777;margin:26px 0;font-size:11px;">بانتظار التوقيع الإلكتروني</p>`;

  const bodyHtml = `
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;">
      <span><strong>رقم العقد:</strong> ${params.contractNumber}</span>
      <span><strong>تاريخ التحرير:</strong> ${new Date().toLocaleDateString("ar-EG")}</span>
    </div>

    <h3 style="font-size:13px;background:#FAF7F2;padding:6px 10px;border-right:4px solid #05C3A2;margin:10px 0 6px;">
      أولاً: بيانات العميل / الطرف الثاني
    </h3>
    <table class="tbl">
      <tr><th style="width:32%;text-align:right;">الاسم الكامل / المعرف</th><td style="text-align:right;">${params.client.fullName || "—"}</td></tr>
      <tr><th style="text-align:right;">رقم الهاتف / واتساب</th><td style="text-align:right;">${params.client.phone || "—"}</td></tr>
      <tr><th style="text-align:right;">العنوان ومدينة الشحن</th><td style="text-align:right;">${params.client.cityAndAddress || "—"}</td></tr>
      <tr><th style="text-align:right;">الرقم القومي / السجل</th><td style="text-align:right;">${params.client.nationalIdOrTax || "—"}</td></tr>
    </table>

    <h3 style="font-size:13px;background:#FAF7F2;padding:6px 10px;border-right:4px solid #05C3A2;margin:14px 0 6px;">
      ثانياً: موضوع العقد (${params.contractTitle})
    </h3>
    <table class="tbl">
      ${rowsHtml}
      <tr><th style="text-align:right;">الإجمالي المستحق</th><td style="text-align:right;"><strong style="color:#065439;">${params.totalPriceDisplay}</strong></td></tr>
    </table>

    <h3 style="font-size:13px;background:#FAF7F2;padding:6px 10px;border-right:4px solid #05C3A2;margin:14px 0 6px;">
      ثالثاً: بنود العقد والشروط الملزمة للطرفين
    </h3>
    <ul style="font-size:12px;line-height:1.65;padding-right:18px;">${clausesHtml}</ul>

    <div class="no-break" style="display:flex;justify-content:space-between;margin-top:18px;border-top:2px dashed #C68B59;padding-top:12px;">
      <div style="width:46%;text-align:center;border:1px solid #E6DCD3;padding:8px;border-radius:10px;">
        <strong style="font-size:12px;">الطرف الأول (مؤسسة تامكو)</strong>
        ${getTamcoOfficialSealHtml(params.contractNumber)}
      </div>
      <div style="width:46%;text-align:center;border:1px solid #E6DCD3;padding:8px;border-radius:10px;">
        <strong style="font-size:12px;">الطرف الثاني (العميل)</strong><br/>
        ${signatureHtml}
      </div>
    </div>
  `;

  const fullHtml = wrapWithTamcoOfficialDocument(
    `عقد إلكتروني موثق - ${params.contractNumber}`,
    params.contractTitle,
    bodyHtml,
    false
  );

  const printWin = window.open("", "_blank", "width=880,height=920");
  if (!printWin) return;
  printWin.document.write(fullHtml);
  printWin.document.close();
}