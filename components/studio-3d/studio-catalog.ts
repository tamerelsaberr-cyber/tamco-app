// studio-catalog.ts - النسخة النهائية - مصدر واحد لـ PlacedItem
// كل الملفات بتستورد منه، ممنوع تعريف PlacedItem في أي ملف تاني

export interface PlacedItem {
  uid: string;
  id?: string; // نفس uid - للتوافق مع الملفات القديمة
  name: string;
  category: "furniture" | "architecture";
  x: number;
  y: number;
  w: number; // العرض بالسم
  h?: number; // الارتفاع بالسم
  d: number; // العمق بالسم
  position?: [number, number, number]; // للـ 3D - [x, y, z]
  rotation: number; // بالدرجات
  material: string;
  color: string;
  pricePer: number; // سعر القطعة الواحدة
  qty?: number; // للـ PDF - العدد، الافتراضي 1
}

export interface CatalogItem {
  id: string;
  name: string;
  category: "furniture" | "architecture";
  w: number;
  h: number;
  d: number;
  pricePer: number;
  material: string;
  color: string;
}

// دالة مساعدة - تعمل PlacedItem جاهز من أي قطعة في الكتالوج
export function createPlacedItem(
  item: CatalogItem,
  x = 0,
  y = 0
): PlacedItem {
  const uid = `${item.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  return {
    uid,
    id: uid,
    name: item.name,
    category: item.category,
    x,
    y,
    w: item.w,
    h: item.h,
    d: item.d,
    position: [x, 0, y],
    rotation: 0,
    material: item.material,
    color: item.color,
    pricePer: item.pricePer,
    qty: 1,
  };
}

// دالة مساعدة - تحدث position لما x / y يتغيروا
export function syncPosition(item: PlacedItem): PlacedItem {
  return { ...item, position: [item.x, 0, item.y] as [number, number, number] };
}

export const FURNITURE_CATALOG: CatalogItem[] = [
  { id: "sofa-3", name: "كنبة 3 مقاعد", category: "furniture", w: 220, h: 90, d: 95, pricePer: 12000, material: "قماش كتان", color: "#8a7a68" },
  { id: "sofa-2", name: "كنبة مقعدين", category: "furniture", w: 160, h: 90, d: 95, pricePer: 8500, material: "قماش كتان", color: "#8a7a68" },
  { id: "armchair", name: "كرسي بذراعين", category: "furniture", w: 85, h: 90, d: 90, pricePer: 4500, material: "قماش كتان", color: "#a08b7a" },
  { id: "dining-table", name: "ترابيزة سفرة", category: "furniture", w: 180, h: 75, d: 90, pricePer: 9500, material: "زان", color: "#8B5A2B" },
  { id: "coffee-table", name: "ترابيزة قهوة", category: "furniture", w: 120, h: 45, d: 60, pricePer: 3200, material: "زان", color: "#8B5A2B" },
  { id: "bed-double", name: "سرير دبل", category: "furniture", w: 180, h: 110, d: 200, pricePer: 15000, material: "زان", color: "#8B5A2B" },
  { id: "bed-single", name: "سرير فردي", category: "furniture", w: 100, h: 110, d: 200, pricePer: 9000, material: "زان", color: "#8B5A2B" },
  { id: "wardrobe", name: "دولاب", category: "furniture", w: 200, h: 220, d: 60, pricePer: 18000, material: "MDF قشرة زان", color: "#A67C52" },
  { id: "tv-unit", name: "وحدة TV", category: "furniture", w: 200, h: 50, d: 45, pricePer: 6500, material: "MDF قشرة زان", color: "#A67C52" },
  { id: "desk", name: "مكتب", category: "furniture", w: 140, h: 75, d: 70, pricePer: 5500, material: "سويد", color: "#C9A86A" },
  { id: "chair", name: "كرسي", category: "furniture", w: 45, h: 90, d: 45, pricePer: 1800, material: "زان", color: "#8B5A2B" },
  { id: "bookshelf", name: "مكتبة", category: "furniture", w: 120, h: 200, d: 35, pricePer: 7200, material: "سويد", color: "#C9A86A" },
];

export const ARCHITECTURE_CATALOG: CatalogItem[] = [
  { id: "door-90", name: "باب 90", category: "architecture", w: 90, h: 210, d: 10, pricePer: 3500, material: "زان", color: "#8B5A2B" },
  { id: "door-120", name: "باب 120", category: "architecture", w: 120, h: 210, d: 10, pricePer: 4500, material: "زان", color: "#8B5A2B" },
  { id: "door-300", name: "باب 300x200", category: "architecture", w: 300, h: 200, d: 10, pricePer: 9000, material: "زان", color: "#8B5A2B" },
  { id: "window-150", name: "شباك 150", category: "architecture", w: 150, h: 120, d: 10, pricePer: 2800, material: "ألوميتال", color: "#B8C0C8" },
  { id: "window-200", name: "شباك 200", category: "architecture", w: 200, h: 120, d: 10, pricePer: 3400, material: "ألوميتال", color: "#B8C0C8" },
];

export const MATERIALS = [
  { id: "beech", name: "زان", color: "#8B5A2B", pricePerMeter: 4500 },
  { id: "pine", name: "سويد", color: "#C9A86A", pricePerMeter: 2800 },
  { id: "muski", name: "موسكي", color: "#D2A24C", pricePerMeter: 2200 },
  { id: "mdf-beech", name: "MDF قشرة زان", color: "#A67C52", pricePerMeter: 1800 },
  { id: "kontor", name: "كونتر", color: "#B99B6B", pricePerMeter: 1500 },
  { id: "linen", name: "قماش كتان", color: "#8a7a68", pricePerMeter: 900 },
  { id: "leather", name: "جلد", color: "#4A2C1A", pricePerMeter: 2200 },
  { id: "marble", name: "رخام", color: "#E8E4DE", pricePerMeter: 5500 },
];

export const ALL_CATALOG = [...FURNITURE_CATALOG, ...ARCHITECTURE_CATALOG];
