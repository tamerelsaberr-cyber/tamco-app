import { PlacedItem } from "./studio-catalog";

function buildFloorPlanSvg(
  roomW: number,
  roomD: number,
  items: PlacedItem[]
): string {
  const scale = Math.min(480 / Math.max(1, roomW), 260 / Math.max(1, roomD));
  const svgW = Math.round(roomW * scale);
  const svgH = Math.round(roomD * scale);

  const rects = items
    .map((item) => {
      const x = Math.round(item.x * scale);
      const y = Math.round(item.y * scale);
      const w = Math.max(14, Math.round(item.w * scale));
      const h = Math.max(14, Math.round(item.d * scale));
      return `
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${item.color || "#C88A4B"}" fill-opacity="0.28" stroke="#3D2414" stroke-width="1.5" rx="3" />
          <text x="${x + w / 2}" y="${y + h / 2}" font-size="9" font-weight="bold" fill="#222" text-anchor="middle" dominant-baseline="middle">
            ${item.name} (${item.w}×${item.d})
          </text>
        </g>
      `;
    })
    .join("");

  return `
    <div style="margin:18px 0;text-align:center;border:1px solid #D8C7B4;padding:12px;border-radius:8px;background:#fff;">
      <div style="font-size:12px;font-weight:bold;color:#3D2414;margin-bottom:8px;">
        المسقط الهندسي العلوي لتوزيع القطع داخل الغرفة (${roomW} × ${roomD} سم)
      </div>
      <svg width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" style="border:2px solid #3D2414;background:#FAF7F2;">
        ${rects}
      </svg>
    </div>
  `;
}

export function printCadSpecificationSheet(params: {
  roomType: string;
  roomLengthCm: number;
  roomWidthCm: number;
  roomHeightCm: number;
  items: PlacedItem[];
  totalPrice: number;
  isDecoratorMode: boolean;
}) {
  if (typeof window === "undefined") return;
  const win = window.open("", "_blank", "width=920,height=960");
  if (!win) return;

  const totalAreaM2 = params.items
    .reduce((sum, i) => sum + (i.w / 100) * (i.d / 100), 0)
    .toFixed(2);

  const floorPlanHtml = buildFloorPlanSvg(
    params.roomLengthCm,
    params.roomWidthCm,
    params.items
  );

  const rowsHtml = params.items
    .map((item, idx) => {
      const areaM2 = ((item.w / 100) * (item.d / 100)).toFixed(2);
      return `
      <tr>
        <td style="padding:8px;border:1px solid #ddd;text-align:center;">${idx + 1}</td>
        <td style="padding:8px;border:1px solid #ddd;font-weight:bold;">${item.name}</td>
        <td style="padding:8px;border:1px solid #ddd;">${item.w} × ${item.d} سم</td>
        <td style="padding:8px;border:1px solid #ddd;text-align:center;">${areaM2} م²</td>
        <td style="padding:8px;border:1px solid #ddd;">(${item.x}, ${item.y}) | ${item.rotation}°</td>
        <td style="padding:8px;border:1px solid #ddd;">${item.material}</td>
        <td style="padding:8px;border:1px solid #ddd;font-weight:bold;">${item.pricePer} Pi</td>
      </tr>`;
    })
    .join("");

  win.document.write(`
    <html dir="rtl">
      <head>
        <title>مقايسة تامكو الهندسية - TAMCO CAD</title>
        <style>
          body { font-family: Tahoma, Arial, sans-serif; padding: 24px; color: #222; background: #fff; }
          .header { display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #3D2414; padding-bottom:12px; margin-bottom:16px; }
          table { width:100%; border-collapse:collapse; margin-top:12px; font-size:12px; }
          th { background:#3D2414; color:#fff; padding:9px; text-align:right; border:1px solid #3D2414; }
          .summary { margin-top:18px; padding:14px; background:#FAF7F2; border:1px solid #C88A4B; border-radius:8px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; }
          .footer { margin-top:24px; padding-top:10px; border-top:1px dashed #ccc; font-size:11px; color:#666; text-align:center; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <h1 style="margin:0;color:#3D2414;font-size:20px;">تامكو للأثاث واستوديو التصميم الهندسي 3D</h1>
            <p style="margin:4px 0 0;color:#6B5344;font-size:12px;">وثيقة مواصفات التصنيع وجدول تقطيع الأخشاب - دمياط</p>
          </div>
          <div style="text-align:left;font-size:12px;">
            <strong>رقم المقايسة:</strong> TMC-${Date.now().toString().slice(-6)}<br/>
            <strong>التاريخ:</strong> ${new Date().toLocaleDateString("ar-EG")}<br/>
            <strong>الفراغ:</strong> ${params.roomType} (${params.roomLengthCm}×${params.roomWidthCm}×${params.roomHeightCm} سم)
          </div>
        </div>

        ${floorPlanHtml}

        <h3 style="margin:16px 0 6px;color:#3D2414;font-size:14px;">جدول التفصيل الهندسي للقطع (Cut List & Specifications)</h3>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>القطعة / العنصر</th>
              <th>المقاسات (طول × عمق)</th>
              <th>المساحة</th>
              <th>إحداثيات التثبيت</th>
              <th>نوع الخشب والتشطيب</th>
              <th>التكلفة</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        <div class="summary">
          <div>
            <p style="margin:0 0 6px;font-size:13px;"><strong>إجمالي عدد القطع:</strong> ${params.items.length} قطعة</p>
            <p style="margin:0;font-size:13px;"><strong>إجمالي المساحة المشغولة:</strong> ${totalAreaM2} م²</p>
          </div>
          <div style="text-align:left;">
            <p style="margin:0;font-size:17px;color:#065439;"><strong>التكلفة الإجمالية المعتمدة:</strong> ${params.totalPrice} Pi</p>
            ${
              params.isDecoratorMode
                ? `<span style="font-size:11px;color:#C88A4B;font-weight:bold;">معتمد عبر بوابة مهندسي الديكور المحترفين</span>`
                : ""
            }
          </div>
        </div>

        <div class="footer">
          تم توليد هذه الوثيقة الهندسية آلياً عبر استوديو تامكو للتصميم ثلاثي الأبعاد والذكاء الاصطناعي • جميع المقاسات بالسنتيمتر
        </div>

        <script>window.onload = function() { window.print(); };</script>
      </body>
    </html>
  `);
  win.document.close();
}
