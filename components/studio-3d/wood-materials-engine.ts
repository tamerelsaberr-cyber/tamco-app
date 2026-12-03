import * as THREE from "three";
import { PAINT_FINISHES } from "./wood-finishes-catalog";
import { getWoodTextureSet } from "./wood-texture-generator";

export interface WoodMaterialSpec {
  id: string;
  label: string;
  baseHex: string;
  grainHex: string;
  roughness: number;
  pricePerCubicMeterPi: number;
}

export const WOOD_MATERIALS: WoodMaterialSpec[] = [
  { id: "beech", label: "زان أحمر مبخر", baseHex: "#B87344", grainHex: "#7A3E19", roughness: 0.42, pricePerCubicMeterPi: 18 },
  { id: "oak", label: "خشب أرو طبيعي", baseHex: "#CFA16B", grainHex: "#8F5E28", roughness: 0.48, pricePerCubicMeterPi: 24 },
  { id: "walnut", label: "جوز تركي غامق", baseHex: "#5B3821", grainHex: "#2E170A", roughness: 0.36, pricePerCubicMeterPi: 28 },
  { id: "mahogany", label: "ماهوجني كلاسيك", baseHex: "#7A2E22", grainHex: "#45120A", roughness: 0.34, pricePerCubicMeterPi: 26 },
  { id: "upholstery_frame", label: "شاسيه زان + إسفنج كثافة 38", baseHex: "#8C6D59", grainHex: "#6B5344", roughness: 0.85, pricePerCubicMeterPi: 16 },
];

const materialCache = new Map<string, THREE.MeshPhysicalMaterial>();

export function getProceduralWoodMaterial(
  matId: string,
  finishId = "natural_matte"
): THREE.MeshPhysicalMaterial {
  const cacheKey = `${matId}__${finishId}`;
  const cached = materialCache.get(cacheKey);
  if (cached) return cached;

  const spec = WOOD_MATERIALS.find((m) => m.id === matId) || WOOD_MATERIALS[0];
  const finish = PAINT_FINISHES.find((f) => f.id === finishId) || PAINT_FINISHES[0];

  const isFabric = finish.category === "fabric";
  const isPainted = Boolean(finish.tintHex) && !isFabric;
  const activeColor = finish.tintHex || spec.baseHex;

  const texSet = isPainted
    ? null
    : getWoodTextureSet(
        cacheKey,
        activeColor,
        spec.grainHex,
        isFabric ? finish.weavePattern || "linen" : "wood"
      );

  const material = new THREE.MeshPhysicalMaterial({
    map: texSet?.map || null,
    bumpMap: texSet?.bumpMap || null,
    bumpScale: isFabric ? 0.008 : 0.004,
    color: new THREE.Color(activeColor),
    roughness: finish.roughness,
    metalness: finish.metalness,
    clearcoat: finish.clearcoat,
    clearcoatRoughness: 0.12,
    sheen: finish.sheen,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color("#FFFFFF"),
  });

  materialCache.set(cacheKey, material);
  return material;
}
