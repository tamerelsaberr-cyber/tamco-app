import { WoodPart } from "./three-wood-viewport";

export const EXTENDED_WOOD_PRESETS: { label: string; parts: WoodPart[] }[] = [
  {
    label: "\u0633\u0631\u064a\u0631 \u0645\u0648\u062f\u0631\u0646",
    parts: [
      { id: "bd-head", name: "\u0638\u0647\u0631 \u0627\u0644\u0633\u0631\u064a\u0631", partType: "cushion", w: 180, h: 110, d: 12, x: 0, y: 0, z: -94, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "bd-base", name: "\u0634\u0627\u0633\u064a\u0647 \u0627\u0644\u0633\u0631\u064a\u0631", partType: "cabinet", w: 180, h: 32, d: 200, x: 0, y: 0, z: 0, rotY: 0, materialId: "oak", finishId: "natural_matte" },
      { id: "bd-matt", name: "\u0645\u0631\u062a\u0628\u0629 \u0637\u0628\u064a\u0629", partType: "cushion", w: 170, h: 24, d: 190, x: 0, y: 32, z: 2, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_linen_beige" },
    ],
  },
  {
    label: "\u062e\u0632\u0627\u0646\u0629 \u0645\u0644\u0627\u0628\u0633",
    parts: [
      { id: "wd-body", name: "\u0647\u064a\u0643\u0644 \u0627\u0644\u062e\u0632\u0627\u0646\u0629", partType: "cabinet", w: 160, h: 210, d: 60, x: 0, y: 0, z: 0, rotY: 0, materialId: "walnut", finishId: "semi_gloss" },
      { id: "wd-door1", name: "\u0636\u0644\u0641\u0629 \u064a\u0645\u064a\u0646", partType: "panel", w: 78, h: 204, d: 3, x: 40, y: 3, z: 31, rotY: 0, materialId: "oak", finishId: "natural_matte" },
      { id: "wd-door2", name: "\u0636\u0644\u0641\u0629 \u064a\u0633\u0627\u0631", partType: "panel", w: 78, h: 204, d: 3, x: -40, y: 3, z: 31, rotY: 0, materialId: "oak", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u0643\u0631\u0633\u064a \u0633\u0641\u0631\u0629",
    parts: [
      { id: "ch-seat", name: "\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0643\u0631\u0633\u064a", partType: "cushion", w: 48, h: 8, d: 46, x: 0, y: 44, z: 0, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "ch-back", name: "\u0638\u0647\u0631 \u0627\u0644\u0643\u0631\u0633\u064a", partType: "panel", w: 48, h: 42, d: 4, x: 0, y: 52, z: -21, rotY: 0, materialId: "beech", finishId: "semi_gloss" },
      { id: "ch-l1", name: "\u0631\u062c\u0644 \u0623\u0645\u0627\u0645\u064a\u0629 1", partType: "pillar", w: 5, h: 44, d: 5, x: -20, y: 0, z: 19, rotY: 0, materialId: "beech", finishId: "semi_gloss" },
      { id: "ch-l2", name: "\u0631\u062c\u0644 \u0623\u0645\u0627\u0645\u064a\u0629 2", partType: "pillar", w: 5, h: 44, d: 5, x: 20, y: 0, z: 19, rotY: 0, materialId: "beech", finishId: "semi_gloss" },
      { id: "ch-l3", name: "\u0631\u062c\u0644 \u062e\u0644\u0641\u064a\u0629 1", partType: "pillar", w: 5, h: 44, d: 5, x: -20, y: 0, z: -19, rotY: 0, materialId: "beech", finishId: "semi_gloss" },
      { id: "ch-l4", name: "\u0631\u062c\u0644 \u062e\u0644\u0641\u064a\u0629 2", partType: "pillar", w: 5, h: 44, d: 5, x: 20, y: 0, z: -19, rotY: 0, materialId: "beech", finishId: "semi_gloss" },
    ],
  },
  {
    label: "\u0631\u0643\u0646\u0629 \u062d\u0631\u0641 L",
    parts: [
      { id: "ls-main", name: "\u0627\u0644\u0636\u0644\u0639 \u0627\u0644\u0631\u0626\u064a\u0633\u064a", partType: "cushion", w: 220, h: 42, d: 85, x: -30, y: 0, z: -40, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_linen_beige" },
      { id: "ls-side", name: "\u0627\u0644\u0636\u0644\u0639 \u0627\u0644\u062c\u0627\u0646\u0628\u064a", partType: "cushion", w: 85, h: 42, d: 140, x: 38, y: 0, z: 72, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_linen_beige" },
      { id: "ls-back", name: "\u0645\u0633\u0646\u062f \u0627\u0644\u0638\u0647\u0631", partType: "cushion", w: 220, h: 45, d: 18, x: -30, y: 42, z: -74, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
    ],
  },
];
