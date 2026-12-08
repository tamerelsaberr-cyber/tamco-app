export interface CostItem {
  id: string;
  category: "materials" | "workshops" | "accessories";
  name: string;
  unit: string;
  realCost: number;
  updatedAt: string;
}

const PRICING_STORAGE_KEY = "tamco_weekly_real_costs";

export const DEFAULT_REAL_COSTS: CostItem[] = [
  { id: "wood-beech", category: "materials", name: "خشب زان أحمر روماني", unit: "متر مكعب", realCost: 180, updatedAt: "2026-12-05" },
  { id: "wood-oak", category: "materials", name: "خشب أرو طبيعي", unit: "متر مكعب", realCost: 260, updatedAt: "2026-12-05" },
  { id: "mdf-spanish", category: "materials", name: "ألواح MDF إسباني", unit: "لوح", realCost: 22, updatedAt: "2026-12-05" },
  { id: "ws-carpentry", category: "workshops", name: "مصنعية ورشة نجارة وتجميع", unit: "قطعة", realCost: 45, updatedAt: "2026-12-05" },
  { id: "ws-paint", category: "workshops", name: "مصنعية ورشة دهان وتشطيب", unit: "قطعة", realCost: 35, updatedAt: "2026-12-05" },
  { id: "acc-hinges", category: "accessories", name: "مفصلات ومجاري سوفت كلوز", unit: "طقم", realCost: 12, updatedAt: "2026-12-05" },
  { id: "acc-fabric", category: "accessories", name: "قماش تنجيد قطيفة مستورد", unit: "متر", realCost: 8, updatedAt: "2026-12-05" },
];

export function getWeeklyRealCosts(): CostItem[] {
  if (typeof window === "undefined") return DEFAULT_REAL_COSTS;
  const saved = localStorage.getItem(PRICING_STORAGE_KEY);
  if (!saved) return DEFAULT_REAL_COSTS;
  try {
    return JSON.parse(saved);
  } catch {
    return DEFAULT_REAL_COSTS;
  }
}

export function saveWeeklyRealCosts(items: CostItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(items));
}

export function calculateCustomerFinalPrice(
  materialsCost: number,
  workshopCost: number,
  accessoriesCost = 0
): number {
  const totalRealCost = materialsCost + workshopCost + accessoriesCost;
  const finalPriceWithMarkup = totalRealCost * 2;
  return Number(finalPriceWithMarkup.toFixed(2));
}