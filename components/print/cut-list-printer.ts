import { WoodPart } from "../studio-3d/three-wood-viewport";
import { WOOD_MATERIALS } from "../studio-3d/wood-materials-engine";
import { PAINT_FINISHES } from "../studio-3d/wood-finishes-catalog";
import { calculateHardwareBom } from "./hardware-bom-calculator";

export function printCleanCutList(
  parts: WoodPart[],
  totalVolumeM3: number,
  estimatedSheets: number,
  estimatedPi: number
) {
  const canvas = document.querySelector("canvas");
  const imgUrl = canvas ? canvas.toDataURL("image/png") : "";

  const totalHeight = parts.length ? Math.max(...parts.map((p) => p.y + p.h)) : 0;
  const minX = parts.length ? Math.min(...parts.map((p) => p.x - p.w / 2)) : 0;
  const maxX = parts.length ? Math.max(...parts.map((p) => p.x + p.w / 2)) : 0;
  const minZ = parts.length ? Math.min(...parts.map((p) => p.z - p.d / 2)) : 0;
  const maxZ = parts.length ? Math.max(...parts.map((p) => p.z + p.d / 2)) : 0;
  const overallW = Math.round(maxX - minX);
  const overallD = Math.round(maxZ - minZ);

  const hardwareItems = calculateHardwareBom(parts);
  const hardwareHtml =
    hardwareItems.length > 0
      ? `<table class="tbl" style="margin-top:10px;font-size:12px">
          <thead><tr><th colspan="3" style="background:#3D2414;color:#FEF3C7">\u0643\u0634\u0641 \u0627\u0644\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062a \u0648\u0627\u0644\u062e\u0631\u062f\u0648\u0627\u062a \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u0644\u0644\u062a\u062c\u0645\u064a\u0639 (Hardware BOM)</th></tr>
          <tr><th>\u0627\u0644\u0635\u0646\u0641</th><th>\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0629 \u0627\u0644\u0641\u0646\u064a\u0629</th><th>\u0627\u0644\u0643\u0645\u064a\u0629</th></tr></thead>
          <tbody>${hardwareItems
            .map((h) => `<tr><td>${h.name}</td><td>${h.spec}</td><td><strong>${h.qty}</strong></td></tr>`)
            .join("")}</tbody>
        </table>`
      : "";

  const grouped = new Map<string, { part: WoodPart; count: number }>();
  parts.forEach((p) => {
    const key = `${p.w}x${p.d}x${p.h}_${p.materialId}_${p.finishId || ""}`;
    const existing = grouped.get(key);
    if (existing) existing.count += 1;
    else grouped.set(key, { part: p, count: 1 });
  });

  const uniqueGroups = Array.from(grouped.values());

  const headerHtml = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #3D2414;padding-bottom:8px;margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:12px">
        <img src="/logo.png" width="52" height="52" style="border-radius:50%;border:1px solid #C88A4B"/>
        <div><h2 style="margin:0;font-size:16px">TAMCO Furniture & 3D Studio</h2><small>\u0623\u0645\u0631 \u062a\u0634\u063a\u064a\u0644 \u0648\u0643\u0634\u0641 \u062a\u0642\u0637\u064a\u0639 - \u0648\u0631\u0634 \u062f\u0645\u064a\u0627\u0637</small></div>
      </div>
      <div style="font-size:11px;line-height:1.5;text-align:left">
        <div>\u0627\u0644\u0639\u0646\u0648\u0627\u0646: \u062f\u0645\u064a\u0627\u0637 \u0627\u0644\u062c\u062f\u064a\u062f\u0629\u060c \u0645\u0635\u0631</div>
        <div>\u0627\u0644\u0628\u0631\u064a\u062f \u0648\u0627\u0644\u0634\u0643\u0627\u0648\u0649: tamerelsaberr@gmail.com</div>
        <div>\u0647\u0627\u062a\u0641 / \u0648\u0627\u062a\u0633\u0627\u0628: 01002983878</div>
      </div>
    </div>`;

  const footerHtml = `
    <div style="margin-top:10px;padding:8px 14px;border:1px solid #D8C7B4;border-radius:8px;background:#FAF7F2;display:flex;justify-content:space-between;font-size:11px">
      <span>\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062a\u0642\u0637\u064a\u0639: ...........................</span>
      <span>\u0645\u0631\u0627\u0642\u0628 \u0627\u0644\u062c\u0648\u062f\u0629: ...........................</span>
      <span>\u0627\u0639\u062a\u0645\u0627\u062f \u0627\u0644\u0648\u0631\u0634\u0629: ...........................</span>
    </div>`;

  const partPages = uniqueGroups
    .map(({ part: p, count }, i) => {
      const mat = WOOD_MATERIALS.find((m) => m.id === p.materialId)?.label || p.materialId;
      const fin = PAINT_FINISHES.find((f) => f.id === (p.finishId || "natural_matte"))?.label || "";
      const singleVol = ((p.w / 100) * (p.h / 100) * (p.d / 100)).toFixed(4);
      const cleanName = p.name.startsWith("\u0631\u062c\u0644")
        ? "\u0631\u062c\u0644 \u062e\u0634\u0628"
        : p.name.startsWith("\u0636\u0644\u0641\u0629") && count > 1
        ? "\u0636\u0644\u0641\u0629 \u062e\u0632\u0627\u0646\u0629 (\u064a\u0645\u064a\u0646 + \u064a\u0633\u0627\u0631)"
        : p.name;
      const ratio = Math.min(2.0, Math.max(0.5, p.w / Math.max(1, p.d)));
      const boxW = Math.round(210 * Math.min(1.3, ratio));
      const boxH = Math.round(210 / Math.max(0.85, ratio));
      const sideH = Math.min(180, Math.max(36, Math.round(p.h * 2.0)));

      return `
        <div class="page">
          <div>
            ${headerHtml}
            <h3 style="background:#FAF7F2;padding:10px 12px;border-radius:8px;border:1px solid #D8C7B4;font-size:15px;display:flex;justify-content:space-between;margin:0">
              <span>\u0628\u0646\u062f #${i + 1} \u0645\u0646 ${uniqueGroups.length}: ${cleanName}</span>
              <span style="color:#065439">\u0627\u0644\u0639\u062f\u062f \u0627\u0644\u0645\u0637\u0644\u0648\u0628: ${count} \u0642\u0637\u0639</span>
            </h3>
            <table class="tbl">
              <tr><th>\u0639\u0631\u0636 \u0627\u0644\u0642\u0637\u0639\u0629 (W)</th><th>\u0639\u0645\u0642 \u0627\u0644\u0642\u0637\u0639\u0629 (D)</th><th>\u0633\u0645\u0643/\u0627\u0631\u062a\u0641\u0627\u0639 (H)</th><th>\u0627\u0644\u0639\u062f\u062f</th><th>\u062d\u062c\u0645 \u0627\u0644\u0642\u0637\u0639\u0629</th></tr>
              <tr><td><strong>${p.w} cm</strong></td><td><strong>${p.d} cm</strong></td><td><strong>${p.h} cm</strong></td><td><strong>${count}</strong></td><td>${singleVol} m\u00b3</td></tr>
              <tr><th>\u0646\u0648\u0639 \u0627\u0644\u062e\u0634\u0628/\u0627\u0644\u062e\u0627\u0645\u0629</th><td colspan="4">${mat}</td></tr>
              <tr><th>\u0627\u0644\u062a\u0634\u0637\u064a\u0628 / \u0627\u0644\u062f\u0647\u0627\u0646</th><td colspan="4">${fin}</td></tr>
              <tr><th>\u0645\u0646\u0633\u0648\u0628 \u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0646 \u0627\u0644\u0623\u0631\u0636</th><td colspan="4">\u064a\u0628\u062f\u0623 \u0645\u0646 ${p.y} cm \u0648\u064a\u0635\u0644 \u0625\u0644\u0649 ${p.y + p.h} cm (\u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639 \u0627\u0644\u0643\u0644\u064a \u0644\u0644\u0645\u0646\u062a\u062c: ${totalHeight} cm)</td></tr>
            </table>
          </div>

          <div class="cad-box">
            <div style="text-align:center;font-size:13px;font-weight:bold;color:#3D2414;margin-bottom:12px">\u0627\u0644\u0645\u0633\u0627\u0642\u0637 \u0627\u0644\u0647\u0646\u062f\u0633\u064a\u0629 \u0627\u0644\u062b\u0644\u0627\u062b\u0629 (CAD) — \u0627\u0644\u0639\u062f\u062f: (${count})</div>
            <div style="display:flex;justify-content:space-around;align-items:center;flex-wrap:wrap;gap:16px;flex:1">
              <div style="text-align:center">
                <div style="font-size:11px;font-weight:bold;color:#8C6D59;margin-bottom:6px">\u0645\u0633\u0642\u0637 \u0639\u0644\u0648\u064a (W \u00d7 D)</div>
                <div style="font-size:12px;font-weight:bold;color:#065439;margin-bottom:4px">\u2190 ${p.w} cm \u2192</div>
                <div style="display:flex;align-items:center;gap:6px">
                  <div style="display:inline-flex;align-items:center;justify-content:center;width:${boxW}px;height:${boxH}px;border:2px solid #3D2414;background:rgba(255,255,255,0.92);font-weight:bold;font-size:13px">${p.w} \u00d7 ${p.d}</div>
                  <span style="font-size:12px;font-weight:bold;color:#065439">\u2195 ${p.d} cm</span>
                </div>
              </div>
              <div style="text-align:center">
                <div style="font-size:11px;font-weight:bold;color:#8C6D59;margin-bottom:6px">\u0645\u0633\u0642\u0637 \u0623\u0645\u0627\u0645\u064a (W \u00d7 H)</div>
                <div style="font-size:12px;font-weight:bold;color:#065439;margin-bottom:4px">\u2190 ${p.w} cm \u2192</div>
                <div style="display:flex;align-items:center;gap:6px">
                  <div style="display:inline-flex;align-items:center;justify-content:center;width:${boxW}px;height:${sideH}px;border:2px solid #3D2414;background:rgba(200,138,75,0.2);font-weight:bold;font-size:13px">${p.w} \u00d7 ${p.h}</div>
                  <span style="font-size:12px;font-weight:bold;color:#065439">\u2195 ${p.h} cm</span>
                </div>
              </div>
              <div style="text-align:center">
                <div style="font-size:11px;font-weight:bold;color:#8C6D59;margin-bottom:6px">\u0645\u0633\u0642\u0637 \u062c\u0627\u0646\u0628\u064a (D \u00d7 H)</div>
                <div style="font-size:12px;font-weight:bold;color:#065439;margin-bottom:4px">\u2190 ${p.d} cm \u2192</div>
                <div style="display:flex;align-items:center;gap:6px">
                  <div style="display:inline-flex;align-items:center;justify-content:center;width:${boxH}px;height:${sideH}px;border:2px solid #3D2414;background:rgba(5,195,162,0.16);font-weight:bold;font-size:13px">${p.d} \u00d7 ${p.h}</div>
                  <span style="font-size:12px;font-weight:bold;color:#065439">\u2195 ${p.h} cm</span>
                </div>
              </div>
            </div>
          </div>

          ${footerHtml}
        </div>`;
    })
    .join("");

  const win = window.open("", "_blank");
  if (!win) return;

  win.document.write(`
    <html dir="rtl"><head><title>TAMCO Cut-List</title>
    <style>
      @page { margin: 12mm; }
      body { font-family: sans-serif; color: #3D2414; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .wm { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0.07; z-index: -1; pointer-events: none; }
      .page { page-break-after: always; display: flex; flex-direction: column; justify-content: space-between; min-height: 91vh; }
      .page:last-child { page-break-after: auto; }
      .tbl { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
      .tbl th, .tbl td { border: 1px solid #D8C7B4; padding: 8px; text-align: center; }
      .tbl th { background: #FAF7F2; }
      .cad-box { flex: 1; margin-top: 12px; padding: 16px; border: 1px solid #C88A4B; border-radius: 12px; display: flex; flex-direction: column; background-color: #FAF7F2; background-image: linear-gradient(to right, rgba(61,36,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(61,36,20,0.06) 1px, transparent 1px); background-size: 18px 18px; }
    </style></head><body>
    <div class="wm"><img src="/logo.png" width="400"/></div>
    <div class="page">
      <div>
        ${headerHtml}
        <div style="text-align:center;background:#FAF7F2;border:1px solid #D8C7B4;border-radius:8px;padding:8px;font-weight:bold;font-size:13px">
          \u0627\u0644\u0623\u0628\u0639\u0627\u062f \u0627\u0644\u062e\u0627\u0631\u062c\u064a\u0629 \u0627\u0644\u0643\u0644\u064a\u0629 \u0644\u0644\u0645\u0646\u062a\u062c: \u0627\u0644\u0639\u0631\u0636 ${overallW} cm \u00d7 \u0627\u0644\u0639\u0645\u0642 ${overallD} cm \u00d7 \u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639 \u0627\u0644\u0643\u0644\u064a ${totalHeight} cm
        </div>
        ${imgUrl ? `<div style="text-align:center;margin:10px 0"><img src="${imgUrl}" style="width:100%;max-height:360px;object-fit:contain;border-radius:12px;border:1px solid #D8C7B4;background:#EFE7DC"/></div>` : ""}
        ${hardwareHtml}
      </div>
      <div>
        <div style="font-weight:bold;display:flex;justify-content:space-between;background:#FAF7F2;padding:10px 14px;border-radius:10px;border:1px solid #D8C7B4;font-size:13px">
          <span>\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u0642\u0637\u0639: ${parts.length}</span>
          <span>\u0627\u0644\u062d\u062c\u0645: ${totalVolumeM3.toFixed(3)} m\u00b3</span>
          <span>\u0623\u0644\u0648\u0627\u062d \u0627\u0644\u062a\u0642\u0637\u064a\u0639: ${estimatedSheets} \u0644\u0648\u062d</span>
          <span>\u0627\u0644\u062a\u0643\u0644\u0641\u0629: ${estimatedPi} Pi</span>
        </div>
        ${footerHtml}
      </div>
    </div>
    ${partPages}
    <script>window.onload=()=>setTimeout(()=>window.print(),250);</script>
    </body></html>
  `);
  win.document.close();
}
