export type WoodType = "beech" | "pine" | "mdf" | "oak";
export type RouterBitType = "v-bit-60" | "v-bit-90" | "ball-nose-6mm" | "flat-end-6mm";
export type CncCategory = "all" | "islamic" | "classic" | "damietta-oyma" | "modern" | "doors" | "headboards";

export interface WoodSpec {
  id: WoodType;
  nameAr: string;
  colorHex: string;
  roughness: number;
  hardnessFactor: number;
}

export interface RouterBitSpec {
  id: RouterBitType;
  nameAr: string;
  usageAr: string;
  feedRateMmPerMin: number;
}

export interface CncDesignItem {
  id: string;
  titleAr: string;
  category: Exclude<CncCategory, "all">;
  widthMm: number;
  heightMm: number;
  recommendedDepthMm: number;
  basePricePi: number;
  previewImage: string;
  fileFormat: "DXF" | "STL" | "SVG";
}

export const WOOD_SPECS: Record<WoodType, WoodSpec> = {
  beech: { id: "beech", nameAr: "زان أحمر مبخر", colorHex: "#C68B59", roughness: 0.55, hardnessFactor: 1.3 },
  oak: { id: "oak", nameAr: "أرو طبيعي", colorHex: "#9E6B3B", roughness: 0.65, hardnessFactor: 1.4 },
  pine: { id: "pine", nameAr: "موسكي سويدي", colorHex: "#E3B778", roughness: 0.6, hardnessFactor: 0.9 },
  mdf: { id: "mdf", nameAr: "MDF إسباني", colorHex: "#B5946B", roughness: 0.4, hardnessFactor: 0.8 },
};

export const ROUTER_BITS: Record<RouterBitType, RouterBitSpec> = {
  "v-bit-60": { id: "v-bit-60", nameAr: "بنطة V-Bit 60°", usageAr: "للزخارف الدقيقة والخط العربي", feedRateMmPerMin: 1800 },
  "v-bit-90": { id: "v-bit-90", nameAr: "بنطة V-Bit 90°", usageAr: "للحفر المتوسط والحواف المشطوفة", feedRateMmPerMin: 2200 },
  "ball-nose-6mm": { id: "ball-nose-6mm", nameAr: "بنطة كروية Ball Nose 6mm", usageAr: "للأويمة البارزة والـ 3D Relief", feedRateMmPerMin: 1500 },
  "flat-end-6mm": { id: "flat-end-6mm", nameAr: "بنطة عدلة Flat End 6mm", usageAr: "للتفريغ والقص وتنظيف الأرضيات", feedRateMmPerMin: 2500 },
};

export const INITIAL_CNC_DESIGNS: CncDesignItem[] = [
  { id: "cnc-01", titleAr: "تاج سرير أويمة دمياطي ملكي", category: "damietta-oyma", widthMm: 1600, heightMm: 650, recommendedDepthMm: 18, basePricePi: 12, previewImage: "/images/cnc-crown.png", fileFormat: "STL" },
  { id: "cnc-02", titleAr: "حشوة باب أرابيسك هندسي إسلامي", category: "islamic", widthMm: 800, heightMm: 1800, recommendedDepthMm: 12, basePricePi: 8, previewImage: "/images/cnc-arabesque.png", fileFormat: "DXF" },
  { id: "cnc-03", titleAr: "برفان مودرن خطوط موجية 3D", category: "modern", widthMm: 1200, heightMm: 2400, recommendedDepthMm: 15, basePricePi: 10, previewImage: "/images/cnc-wave.png", fileFormat: "STL" },
  { id: "cnc-04", titleAr: "ضلفة باب شقة كلاسيك حفر متدرج", category: "doors", widthMm: 950, heightMm: 2150, recommendedDepthMm: 14, basePricePi: 9, previewImage: "/images/cnc-door-classic.png", fileFormat: "DXF" },
  { id: "cnc-05", titleAr: "برواز مراية كلاسيك زخارف نباتية", category: "classic", widthMm: 750, heightMm: 1200, recommendedDepthMm: 16, basePricePi: 11, previewImage: "/images/cnc-mirror.png", fileFormat: "STL" },
  { id: "cnc-06", titleAr: "ظهر سرير كابوتنيه مع إطار أويمة", category: "headboards", widthMm: 1800, heightMm: 1250, recommendedDepthMm: 20, basePricePi: 15, previewImage: "/images/cnc-headboard.png", fileFormat: "STL" },
  { id: "cnc-07", titleAr: "قرصة ترابيزة سفرة أويمة بارزة", category: "damietta-oyma", widthMm: 2200, heightMm: 1100, recommendedDepthMm: 15, basePricePi: 14, previewImage: "/images/cnc-table.png", fileFormat: "STL" },
  { id: "cnc-08", titleAr: "لوحة جدارية نجمة إسلامية مفرغة", category: "islamic", widthMm: 1000, heightMm: 1000, recommendedDepthMm: 10, basePricePi: 7, previewImage: "/images/cnc-star.png", fileFormat: "DXF" },
  { id: "cnc-09", titleAr: "تجليد حائط مودرن شرائح متداخلة", category: "modern", widthMm: 1220, heightMm: 2440, recommendedDepthMm: 12, basePricePi: 9, previewImage: "/images/cnc-slats.png", fileFormat: "DXF" },
  { id: "cnc-10", titleAr: "باب غرفة مودرن خطوط هندسية", category: "doors", widthMm: 850, heightMm: 2100, recommendedDepthMm: 10, basePricePi: 8, previewImage: "/images/cnc-door-modern.png", fileFormat: "DXF" },
  { id: "cnc-11", titleAr: "كرنيشة سقف كلاسيك زخرفة فرنسية", category: "classic", widthMm: 2000, heightMm: 250, recommendedDepthMm: 18, basePricePi: 11, previewImage: "/images/cnc-cornice.png", fileFormat: "STL" },
  { id: "cnc-12", titleAr: "ظهر سرير مودرن إضاءة مخفية", category: "headboards", widthMm: 1700, heightMm: 1150, recommendedDepthMm: 14, basePricePi: 12, previewImage: "/images/cnc-headboard-modern.png", fileFormat: "STL" },
];