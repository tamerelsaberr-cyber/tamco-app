import { WoodPart } from "./three-wood-viewport";

export interface WoodPresetStarter {
  label: string;
  parts: WoodPart[];
}

export const WOOD_PRESET_STARTERS: WoodPresetStarter[] = [
  {
    label: "\u0637\u0627\u0648\u0644\u0629 \u0633\u0641\u0631\u0629 \u0641\u0627\u062e\u0631\u0629",
    parts: [
      { id: "t-top", name: "\u0642\u0631\u0635\u0629 \u0637\u0627\u0648\u0644\u0629 \u0645\u0634\u0637\u0648\u0641\u0629", partType: "panel", shape: "bevel", w: 180, h: 5, d: 90, x: 0, y: 75, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "t-l1", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 1", partType: "pillar", shape: "tapered_leg", w: 8, h: 75, d: 8, x: -72, y: 0, z: -32, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "t-l2", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 2", partType: "pillar", shape: "tapered_leg", w: 8, h: 75, d: 8, x: 72, y: 0, z: -32, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "t-l3", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 3", partType: "pillar", shape: "tapered_leg", w: 8, h: 75, d: 8, x: -72, y: 0, z: 32, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "t-l4", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 4", partType: "pillar", shape: "tapered_leg", w: 8, h: 75, d: 8, x: 72, y: 0, z: 32, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u0643\u0631\u0633\u064a \u0646\u064a\u0648\u0643\u0644\u0627\u0633\u064a\u0643",
    parts: [
      { id: "c-seat", name: "\u0645\u0642\u0639\u062f \u0645\u0646\u062c\u062f", partType: "cushion", shape: "rounded", w: 52, h: 10, d: 50, x: 0, y: 45, z: 0, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "c-back", name: "\u0638\u0647\u0631 \u0643\u0631\u0633\u064a \u0645\u0642\u0648\u0633", partType: "panel", shape: "arch", w: 50, h: 52, d: 5, x: 0, y: 55, z: -22, rotY: 0, materialId: "beech", finishId: "natural_matte" },
      { id: "c-l1", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u0629 1", partType: "pillar", shape: "turned_leg", w: 6, h: 45, d: 6, x: -21, y: 0, z: 20, rotY: 0, materialId: "beech", finishId: "natural_matte" },
      { id: "c-l2", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u0629 2", partType: "pillar", shape: "turned_leg", w: 6, h: 45, d: 6, x: 21, y: 0, z: 20, rotY: 0, materialId: "beech", finishId: "natural_matte" },
      { id: "c-l3", name: "\u0631\u062c\u0644 \u062e\u0644\u0641\u064a\u0629 3", partType: "pillar", shape: "round_leg", w: 5, h: 45, d: 5, x: -21, y: 0, z: -20, rotY: 0, materialId: "beech", finishId: "natural_matte" },
      { id: "c-l4", name: "\u0631\u062c\u0644 \u062e\u0644\u0641\u064a\u0629 4", partType: "pillar", shape: "round_leg", w: 5, h: 45, d: 5, x: 21, y: 0, z: -20, rotY: 0, materialId: "beech", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u0643\u0646\u0628\u0629 3 \u0645\u0642\u0627\u0639\u062f",
    parts: [
      { id: "s-base", name: "\u0642\u0627\u0639\u062f\u0629 \u0632\u0627\u0646", partType: "panel", shape: "bevel", w: 220, h: 16, d: 85, x: 0, y: 15, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "s-seat", name: "\u0634\u0644\u062a \u062c\u0644\u0648\u0633 \u0646\u0627\u0639\u0645\u0629", partType: "cushion", shape: "rounded", w: 200, h: 18, d: 76, x: 0, y: 31, z: 3, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "s-back", name: "\u0645\u0633\u0646\u062f \u0638\u0647\u0631 \u0645\u0646\u062c\u062f", partType: "cushion", shape: "rounded", w: 200, h: 44, d: 18, x: 0, y: 46, z: -32, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "s-arm1", name: "\u0645\u0633\u0646\u062f \u064a\u062f \u064a\u0645\u064a\u0646", partType: "cushion", shape: "rounded", w: 14, h: 36, d: 82, x: 103, y: 31, z: 0, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "s-arm2", name: "\u0645\u0633\u0646\u062f \u064a\u062f \u064a\u0633\u0627\u0631", partType: "cushion", shape: "rounded", w: 14, h: 36, d: 82, x: -103, y: 31, z: 0, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "s-l1", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 1", partType: "pillar", shape: "tapered_leg", w: 7, h: 15, d: 7, x: -96, y: 0, z: 34, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "s-l2", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 2", partType: "pillar", shape: "tapered_leg", w: 7, h: 15, d: 7, x: 96, y: 0, z: 34, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u062e\u0632\u0627\u0646\u0629 \u0645\u0644\u0627\u0628\u0633",
    parts: [
      { id: "w-body", name: "\u0647\u064a\u0643\u0644 \u0627\u0644\u062e\u0632\u0627\u0646\u0629", partType: "cabinet", shape: "rect", w: 160, h: 210, d: 60, x: 0, y: 0, z: 0, rotY: 0, materialId: "oak", finishId: "natural_matte" },
      { id: "w-d1", name: "\u0636\u0644\u0641\u0629 \u064a\u0645\u064a\u0646", partType: "panel", shape: "bevel", w: 78, h: 204, d: 3, x: 40, y: 3, z: 31, rotY: 0, materialId: "oak", finishId: "natural_matte" },
      { id: "w-d2", name: "\u0636\u0644\u0641\u0629 \u064a\u0633\u0627\u0631", partType: "panel", shape: "bevel", w: 78, h: 204, d: 3, x: -40, y: 3, z: 31, rotY: 0, materialId: "oak", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u0633\u0631\u064a\u0631 \u0645\u0632\u062f\u0648\u062c \u0641\u0627\u062e\u0631",
    parts: [
      { id: "b-head", name: "\u0638\u0647\u0631 \u0633\u0631\u064a\u0631 \u0645\u0642\u0648\u0633", partType: "cushion", shape: "arch", w: 190, h: 125, d: 12, x: 0, y: 12, z: -102, rotY: 0, materialId: "upholstery_frame", finishId: "fabric_velvet_emerald" },
      { id: "b-frame", name: "\u0634\u0627\u0633\u064a\u0647 \u0627\u0644\u0633\u0631\u064a\u0631", partType: "panel", shape: "bevel", w: 186, h: 24, d: 206, x: 0, y: 12, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "b-matt", name: "\u0645\u0631\u062a\u0628\u0629 \u0637\u0628\u064a\u0629 \u0646\u0627\u0639\u0645\u0629", partType: "cushion", shape: "rounded", w: 176, h: 22, d: 196, x: 0, y: 34, z: 2, rotY: 0, materialId: "upholstery_frame", finishId: "lacquer_offwhite" },
      { id: "b-l1", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 1", partType: "pillar", shape: "tapered_leg", w: 8, h: 12, d: 8, x: -84, y: 0, z: 94, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "b-l2", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 2", partType: "pillar", shape: "tapered_leg", w: 8, h: 12, d: 8, x: 84, y: 0, z: 94, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u0645\u0643\u062a\u0628 \u062a\u0646\u0641\u064a\u0630\u064a",
    parts: [
      { id: "d-top", name: "\u0633\u0637\u062d \u0645\u0643\u062a\u0628 \u0645\u0634\u0637\u0648\u0641", partType: "panel", shape: "bevel", w: 160, h: 5, d: 75, x: 0, y: 74, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "d-cab", name: "\u0648\u062d\u062f\u0629 \u0623\u062f\u0631\u0627\u062c \u0645\u0643\u062a\u0628", partType: "cabinet", shape: "rect", w: 45, h: 74, d: 70, x: 54, y: 0, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "d-l1", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 1", partType: "pillar", shape: "tapered_leg", w: 7, h: 74, d: 7, x: -70, y: 0, z: -28, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "d-l2", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 2", partType: "pillar", shape: "tapered_leg", w: 7, h: 74, d: 7, x: -70, y: 0, z: 28, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
    ],
  },
  {
    label: "\u0648\u062d\u062f\u0629 \u062a\u0644\u0641\u0632\u064a\u0648\u0646",
    parts: [
      { id: "tv-body", name: "\u0647\u064a\u0643\u0644 \u0648\u062d\u062f\u0629 TV", partType: "cabinet", shape: "bevel", w: 200, h: 42, d: 45, x: 0, y: 15, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "tv-l1", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 1", partType: "pillar", shape: "tapered_leg", w: 6, h: 15, d: 6, x: -88, y: 0, z: 16, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "tv-l2", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 2", partType: "pillar", shape: "tapered_leg", w: 6, h: 15, d: 6, x: 88, y: 0, z: 16, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "tv-l3", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 3", partType: "pillar", shape: "tapered_leg", w: 6, h: 15, d: 6, x: -88, y: 0, z: -16, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "tv-l4", name: "\u0631\u062c\u0644 \u0645\u062e\u0631\u0648\u0637\u064a\u0629 4", partType: "pillar", shape: "tapered_leg", w: 6, h: 15, d: 6, x: 88, y: 0, z: -16, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
    ],
  },

{
    label: "\u0645\u0643\u062a\u0628 \u062a\u0646\u0641\u064a\u0630\u064a",
    parts: [
      { id: "d-top", name: "\u0633\u0637\u062d \u0645\u0643\u062a\u0628 \u0645\u0634\u0637\u0648\u0641", partType: "panel", shape: "bevel", w: 160, h: 5, d: 75, x: 0, y: 74, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "d-cab", name: "\u0648\u062d\u062f\u0629 \u0623\u062f\u0631\u0627\u062c \u0645\u0643\u062a\u0628", partType: "cabinet", shape: "rect", w: 45, h: 74, d: 70, x: 54, y: 0, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
      { id: "d-side", name: "\u0642\u0627\u0626\u0645 \u062c\u0627\u0646\u0628\u064a \u0645\u062a\u0635\u0644", partType: "panel", shape: "bevel", w: 5, h: 74, d: 72, x: -75, y: 0, z: 0, rotY: 0, materialId: "walnut", finishId: "natural_matte" },
    
    ],
},
]; 
