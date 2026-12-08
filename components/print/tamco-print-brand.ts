import { getPiMarketConfig } from "../../lib/pi-liquidity-router";

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "'");
}

function getLogoFullUrl(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}/logo.png`;
  }
  return "/logo.png";
}

export function getTamcoPrintHeader(subtitle: string): string {
  const safeSubtitle = escapeHtml(subtitle);
  const logoUrl = getLogoFullUrl();
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #3D2414;padding-bottom:8px;margin-bottom:12px">
      <div style="display:flex;align-items:center;gap:12px">
        <img src="${logoUrl}" width="58" height="58" style="border-radius:50%;border:2px solid #C88A4B;object-fit:cover;background:#FAF7F2"/>
        <div>
          <h2 style="margin:0;font-size:16px;color:#3D2414">TAMCO Furniture & 3D Studio</h2>
          <small style="color:#6B5344;font-weight:bold">${safeSubtitle}</small>
        </div>
      </div>
      <div style="font-size:11px;line-height:1.6;text-align:left;color:#3D2414">
        <div>العنوان: دمياط الجديدة، مصر</div>
        <div>البريد والشكاوى: tamerelsaberr@gmail.com</div>
        <div>هاتف / واتساب: <span dir="ltr">01002983878</span></div>
      </div>
    </div>`;
}

export function getTamcoPrintFooter(): string {
  return `
    <div class="no-break" style="margin-top:14px;padding:8px 14px;border:1px solid #D8C7B4;border-radius:8px;background:#FAF7F2;display:flex;justify-content:space-between;font-size:11px;color:#3D2414">
      <span>توقيع العميل: ...........................</span>
      <span>المسؤول المختص: ...........................</span>
      <span>اعتماد إدارة تامكو - دمياط: ...........................</span>
    </div>`;
}

export function getMultiCurrencySummaryBox(internalPiAmount: number): string {
  const cfg = getPiMarketConfig();
  const safePiAmount = Number.isFinite(internalPiAmount) ? internalPiAmount : 0;

  const baseUsd = Number((safePiAmount * cfg.internalNetworkRateUsd).toFixed(2));
  const externalGlobalPi =
    cfg.globalExchangeRateUsd > 0
      ? Number((baseUsd / cfg.globalExchangeRateUsd).toFixed(2))
      : 0;
  const totalEgp = Math.round(baseUsd * cfg.usdToEgpRate).toLocaleString("en-US");

  return `
    <div class="no-break" style="margin-top:12px;padding:10px 14px;border:1.5px solid #065439;border-radius:10px;background:#F3FAF7">
      <div style="font-size:12px;font-weight:bold;color:#065439;margin-bottom:6px">
        السعر النهائي المعتمد (شامل الخامات والمصنعية والتشطيب):
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:13px">
        <div>• لأعضاء شبكة Pi (السعر الداخلي): <strong dir="ltr" style="color:#3D2414">${safePiAmount.toLocaleString("en-US")} Pi</strong></div>
        <div>• السعر العالمي (دولار أمريكي): <strong dir="ltr" style="color:#065439">$${baseUsd.toLocaleString("en-US")} USD</strong> <small dir="ltr">(${externalGlobalPi} Pi عالمي)</small></div>
        <div>• الدفع النقدي (جنيه مصري): <strong style="color:#065439">${totalEgp} ج.م</strong></div>
      </div>
      <div style="font-size:10px;color:#6B5344;margin-top:5px">
        * عرض السعر بالعملات الخارجية مثبت لمدة 24 ساعة من تاريخ الإصدار وفقاً لسعر الصرف العالمي.
      </div>
    </div>`;
}

export function wrapWithTamcoOfficialDocument(
  title: string,
  subtitle: string,
  bodyContentHtml: string,
  includeFooter = true
): string {
  const safeTitle = escapeHtml(title);
  const logoUrl = getLogoFullUrl();
  return `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8" />
        <title>${safeTitle}</title>
        <style>
          @page { margin: 12mm; }
          body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            color: #3D2414; 
            margin: 0; 
            position: relative;
            -webkit-print-color-adjust: exact; 
            print-color-adjust: exact; 
          }
          .wm { 
            position: fixed; 
            top: 0; left: 0; right: 0; bottom: 0; 
            display: flex; 
            flex-direction: column;
            align-items: center; 
            justify-content: center; 
            opacity: 0.08; 
            z-index: -1; 
            pointer-events: none; 
          }
          .wm-text {
            font-size: 28px;
            font-weight: 900;
            color: #3D2414;
            margin-top: 8px;
            letter-spacing: 2px;
          }
          .tbl { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
          .tbl th, .tbl td { border: 1px solid #D8C7B4; padding: 8px; text-align: center; }
          .tbl th { background: #FAF7F2; }
          .no-break { break-inside: avoid; page-break-inside: avoid; }
        </style>
      </head>
      <body>
        <div class="wm">
          <img src="${logoUrl}" width="340" height="340" style="border-radius:50%;object-fit:cover"/>
          <div class="wm-text">TAMCO DAMIETTA</div>
        </div>
        ${getTamcoPrintHeader(subtitle)}
        ${bodyContentHtml}
        ${includeFooter ? getTamcoPrintFooter() : ""}
        <script>
          window.onload = async () => {
            const imgs = Array.from(document.images);
            await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
            setTimeout(() => window.print(), 200);
          };
        </script>
      </body>
    </html>`;
}

export function getTamcoOfficialSealHtml(docRef = "TAMCO-VERIFIED"): string {
  return `
    <div style="width:110px;height:110px;margin:4px auto;border:2px dashed #065439;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#065439;text-align:center;">
      <span style="font-size:8px;font-weight:bold;">TAMCO DAMIETTA</span>
      <strong style="font-size:11px;">مؤسسة تامكو</strong>
      <span style="font-size:7.5px;">للأثاث والتصنيع الرقمي</span>
      <span style="background:#065439;color:#fff;font-size:7.5px;padding:1px 6px;border-radius:4px;margin:2px 0;">ختم رسمي معتمد</span>
      <span style="font-size:7.5px;font-family:monospace;">${escapeHtml(docRef)}</span>
    </div>`;
}