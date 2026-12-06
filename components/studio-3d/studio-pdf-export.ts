import { PlacedItem } from "./studio-catalog";
import {
  wrapWithTamcoOfficialDocument,
  getMultiCurrencySummaryBox,
} from "../print/tamco-print-brand";

interface PrintCadParams {
  roomType: string;
  roomLengthCm: number;
  roomWidthCm: number;
  roomHeightCm: number;
  items: PlacedItem[];
  totalPrice: number;
  isDecoratorMode: boolean;
}

export function printCadSpecificationSheet({
  roomType,
  roomLengthCm,
  roomWidthCm,
  roomHeightCm,
  items,
  totalPrice,
}: PrintCadParams) {
  const svgBlocks = items
    .map(
      (item) => `
      <g>
        <rect x="${item.x}" y="${item.y}" width="${item.w}" height="${item.d}" fill="${item.color || "#C88A4B"}" fill-opacity="0.85" stroke="#3D2414" stroke-width="3" rx="4" />
        <text x="${item.x + item.w / 2}" y="${item.y + item.d / 2}" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle" dominant-baseline="middle">${item.name}</text>
      </g>`
    )
    .join("");

  const blueprintSvg = `
    <div style="text-align:center;margin:10px 0;padding:10px;border:1px solid #C88A4B;border-radius:10px;background:#FAF7F2">
      <div style="font-size:11px;font-weight:bold;color:#6B5344;margin-bottom:6px">المسقط الأفقي الهندسي لتوزيع الأثاث داخل الغرفة</div>
      <svg viewBox="0 0 ${roomLengthCm} ${roomWidthCm}" style="width:100%;max-height:240px;background:#EFE7DC;border:3px solid #3D2414;border-radius:6px">
        ${svgBlocks}
      </svg>
    </div>`;

  const rowsHtml = items
    .map(
      (item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${item.name}</strong></td>
        <td dir="ltr">${item.w} × ${item.d} cm</td>
        <td>${item.material}</td>
        <td dir="ltr">(${item.x}, ${item.y})</td>
      </tr>`
    )
    .join("");

  const bodyHtml = `
    <div style="text-align:center;background:#FAF7F2;border:1px solid #D8C7B4;border-radius:8px;padding:8px;font-weight:bold;font-size:13px">
      أبعاد الغرفة المعتمدة: الطول ${roomLengthCm} cm × العرض ${roomWidthCm} cm × الارتفاع ${roomHeightCm} cm • إجمالي القطع: ${items.length}
    </div>
    ${blueprintSvg}
    <table class="tbl">
      <thead>
        <tr>
          <th>#</th>
          <th>القطعة</th>
          <th>الأبعاد</th>
          <th>الخامة والتشطيب</th>
          <th>الموقع الهندسي</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    ${getMultiCurrencySummaryBox(totalPrice)}
  `;

  const fullDocument = wrapWithTamcoOfficialDocument(
    "TAMCO CAD Specification",
    `مقايسة هندسية وتوزيع غرفة 3D (${roomType})`,
    bodyHtml,
    true
  );

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(fullDocument);
  win.document.close();
}