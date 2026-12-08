import { WoodPart } from "../studio-3d/three-wood-viewport";

export interface HardwareItem {
  name: string;
  spec: string;
  qty: number;
}

export function calculateHardwareBom(parts: WoodPart[]): HardwareItem[] {
  let hinges = 0;
  let handles = 0;
  let ferrules = 0;
  let ledMeters = 0;

  parts.forEach((p) => {
    const isDoor = p.partType === "panel" && p.h > 45 && p.d <= 6;
    if (isDoor) {
      handles += 1;
      hinges += p.h > 160 ? 4 : p.h > 100 ? 3 : 2;
    }
    if (p.partType === "pillar" && p.h > 20) {
      ferrules += 1;
    }
    if (p.partType === "cabinet" && p.h > 120) {
      ledMeters += Math.max(1, Math.round((p.h * 2) / 100));
    }
  });

  const items: HardwareItem[] = [];
  if (hinges > 0) {
    items.push({
      name: "\u0645\u0641\u0635\u0644\u0627\u062a \u0647\u064a\u062f\u0631\u0648\u0644\u064a\u0643 (Soft-Close)",
      spec: "\u0639\u062f\u0644\u0629 / \u0631\u0643\u0628\u0629 35mm",
      qty: hinges,
    });
  }
  if (handles > 0) {
    items.push({
      name: "\u0645\u0642\u0627\u0628\u0636 \u0645\u0639\u062f\u0646\u064a\u0629 \u0630\u0647\u0628\u064a \u0645\u0637\u0641\u064a",
      spec: "Brushed Brass 192mm",
      qty: handles,
    });
  }
  if (ferrules > 0) {
    items.push({
      name: "\u0643\u0639\u0648\u0628 \u0648\u0642\u0648\u0627\u0639\u062f \u0623\u0631\u062c\u0644 \u0646\u062d\u0627\u0633\u064a\u0629",
      spec: "Brass Leg Ferrules",
      qty: ferrules,
    });
  }
  if (ledMeters > 0) {
    items.push({
      name: "\u0628\u0631\u0648\u0641\u0627\u064a\u0644 \u0625\u0636\u0627\u0621\u0629 LED \u062f\u0627\u0641\u0626 + \u062a\u0631\u0627\u0646\u0633",
      spec: "Warm White 3000K (\u0628\u0627\u0644\u0645\u062a\u0631)",
      qty: ledMeters,
    });
  }

  return items;
}
