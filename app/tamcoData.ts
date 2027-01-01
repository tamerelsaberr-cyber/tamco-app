export interface ProductItem {
  id: string | number;
  name: string;
  price: string;
  image?: string[];
  category?: string;
}

export interface OrderTrackingItem {
  id: string;
  title: string;
  woodType: string;
  dimensions: string;
  finishing: string;
  paymentPlan: string;
  currentStage: number;
  trackingNumber: string;
}

export interface CategoryItem {
  slug: string;
  folder: string;
  labelAr: string;
  labelEn: string;
  iconName: string;
  descriptionAr: string;
}

export interface ProductCardItem {
  id: string;
  code: string;
  titleAr: string;
  categorySlug: string;
  categoryNameAr: string;
  image: string;
  pricePer: number;
  rating: number;
  badge?: string;
}

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 1,
    name: "\u063a\u0631\u0641\u0629 \u0646\u0648\u0645 \u0645\u0648\u062f\u0631\u0646 \u0643\u0627\u0645\u0644\u0629",
    price: "45.00 Pi",
    image: ["/images/bedrooms/1.jpg"],
    category: "\u063a\u0631\u0641 \u0646\u0648\u0645",
  },
  {
    id: 2,
    name: "\u0637\u0642\u0645 \u0635\u0627\u0644\u0648\u0646 \u062e\u0634\u0628 \u0632\u0627\u0646 \u0643\u0644\u0627\u0633\u064a\u0643",
    price: "30.00 Pi",
    image: ["/images/living-room/1.jpg"],
    category: "\u0635\u0627\u0644\u0648\u0646\u0627\u062a \u0648\u0623\u0646\u062a\u0631\u064a\u0647",
  },
  {
    id: 3,
    name: "\u0633\u0641\u0631\u0629 \u0637\u0639\u0627\u0645 6 \u0643\u0631\u0627\u0633\u064a \u0641\u0627\u062e\u0631\u0629",
    price: "22.00 Pi",
    image: ["/images/dining-rooms/1.jpg"],
    category: "\u063a\u0631\u0641 \u0633\u0641\u0631\u0629",
  },
];

export const TRACKING_STAGES: string[] = [
  "1. \u0627\u0639\u062a\u0645\u0627\u062f \u0627\u0644\u0639\u0642\u062f \u0648\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062a",
  "2. \u0627\u0644\u0646\u062c\u0627\u0631\u0629 \u0648\u062a\u062c\u0645\u064a\u0639 \u0627\u0644\u0647\u064a\u0643\u0644",
  "3. \u0627\u0644\u062f\u0647\u0627\u0646 \u0648\u0627\u0644\u062a\u0634\u0637\u064a\u0628 \u0627\u0644\u0646\u0647\u0627\u0626\u064a",
  "4. \u0627\u0644\u062a\u063a\u0644\u064a\u0641 \u0627\u0644\u0622\u0645\u0646 \u0644\u0644\u0634\u062d\u0646",
  "5. \u062c\u0627\u0631\u064a \u0627\u0644\u0634\u062d\u0646 \u0648\u0627\u0644\u062a\u0648\u0635\u064a\u0644",
  "6. \u062a\u0645 \u0627\u0644\u062a\u0633\u0644\u064a\u0645 \u0648\u0627\u0644\u062a\u0631\u0643\u064a\u0628",
];

export const INITIAL_ORDERS: OrderTrackingItem[] = [
  {
    id: "TMC-101",
    title: "\u0637\u0642\u0645 \u0643\u0646\u0628 \u0623\u0645\u0631\u064a\u0643\u064a \u0645\u0648\u062f\u0631\u0646",
    woodType: "\u062e\u0634\u0628 \u0632\u0627\u0646 \u0623\u062d\u0645\u0631",
    dimensions: "240 \u0633\u0645 \u00d7 95 \u0633\u0645 \u00d7 85 \u0633\u0645",
    finishing: "\u062c\u0648\u0632 \u0645\u0637 \u0648\u0642\u0645\u0627\u0634 \u0643\u062a\u0627\u0646",
    paymentPlan: "\u062f\u0641\u0639 50% \u0645\u0642\u062f\u0645 (\u062a\u0645 \u0627\u0644\u0633\u062f\u0627\u062f)",
    currentStage: 2,
    trackingNumber: "TRK-884920-PI",
  },
  {
    id: "TMC-102",
    title: "\u062f\u0648\u0644\u0627\u0628 \u0645\u0644\u0627\u0628\u0633 \u062c\u0631\u0627\u0631",
    woodType: "\u0642\u0634\u0631\u0629 \u0623\u0631\u0648 \u0637\u0628\u064a\u0639\u064a",
    dimensions: "260 \u0633\u0645 \u00d7 220 \u0633\u0645 \u00d7 65 \u0633\u0645",
    finishing: "\u0633\u0627\u062a\u0627\u0646 \u0637\u0628\u064a\u0639\u064a",
    paymentPlan: "\u062f\u0641\u0639 \u0643\u0627\u0645\u0644 \u0645\u0643\u062a\u0645\u0644",
    currentStage: 4,
    trackingNumber: "TRK-884955-PI",
  },
];

export const TAMCO_CATEGORIES: CategoryItem[] = [
  { slug: "bedrooms", folder: "bedrooms", labelAr: "\u063a\u0631\u0641 \u0646\u0648\u0645", labelEn: "Bedrooms", iconName: "BedDouble", descriptionAr: "\u063a\u0631\u0641 \u0646\u0648\u0645 \u0645\u0648\u062f\u0631\u0646 \u0648\u0643\u0644\u0627\u0633\u064a\u0643 \u0628\u062a\u0635\u0645\u064a\u0645\u0627\u062a \u0631\u0627\u0642\u064a\u0629" },
  { slug: "dining-rooms", folder: "dining-rooms", labelAr: "\u063a\u0631\u0641 \u0633\u0641\u0631\u0629", labelEn: "Dining Rooms", iconName: "Utensils", descriptionAr: "\u062a\u0634\u0643\u064a\u0644\u0629 \u0645\u062a\u0646\u0648\u0639\u0629 \u0645\u0646 \u063a\u0631\u0641 \u0627\u0644\u0633\u0641\u0631\u0629 \u0627\u0644\u0639\u0635\u0631\u064a\u0629" },
 { slug: "living", folder: "living", labelAr: "غرف معيشة", labelEn: "Living Room", iconName: "Sofa", descriptionAr: "تشكيلة مميزة من غرف المعيشة والأنتريهات العصرية" },
  { slug: "tv-units", folder: "tv-units", labelAr: "\u0648\u062d\u062f\u0627\u062a \u062a\u0644\u064a\u0641\u0632\u064a\u0648\u0646", labelEn: "TV Units", iconName: "Tv", descriptionAr: "\u0645\u0643\u062a\u0628\u0627\u062a \u0648\u0648\u062d\u062f\u0627\u062a \u062a\u0644\u064a\u0641\u0632\u064a\u0648\u0646 \u0645\u0648\u062f\u0631\u0646" },
  { slug: "decor", folder: "decor", labelAr: "\u062f\u064a\u0643\u0648\u0631", labelEn: "Decor", iconName: "Lamp", descriptionAr: "\u0644\u0645\u0633\u0627\u062a \u062f\u064a\u0643\u0648\u0631\u064a\u0629 \u062a\u0643\u0645\u0644 \u062c\u0645\u0627\u0644 \u0645\u0646\u0632\u0644\u0643" },
  { slug: "outdoor", folder: "outdoor", labelAr: "\u0623\u062b\u0627\u062b \u062e\u0627\u0631\u062c\u064a", labelEn: "Outdoor", iconName: "Trees", descriptionAr: "\u0623\u062b\u0627\u062b \u062d\u062f\u0627\u0626\u0642 \u0648\u062a\u0631\u0627\u0633 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062c\u0648\u064a\u0629" },
  { slug: "paints", folder: "paints", labelAr: "\u062f\u0647\u0627\u0646\u0627\u062a \u0648\u062a\u0634\u0637\u064a\u0628", labelEn: "Paints", iconName: "Paintbrush", descriptionAr: "\u0623\u062d\u062f\u062b \u062f\u0647\u0627\u0646\u0627\u062a \u0648\u062a\u0634\u0637\u064a\u0628\u0627\u062a \u0627\u0644\u0623\u0633\u062a\u0631 \u0648\u0627\u0644\u062f\u0648\u0643\u0648" },
  { slug: "manufacturing", folder: "manufacturing", labelAr: "\u062a\u0635\u0646\u064a\u0639 \u0644\u0644\u063a\u064a\u0631", labelEn: "Manufacturing", iconName: "Hammer", descriptionAr: "\u062a\u0646\u0641\u064a\u0630 \u0648\u062a\u0635\u0646\u064a\u0639 \u062e\u0637\u0648\u0637 \u0627\u0644\u0623\u062b\u0627\u062b \u062d\u0633\u0628 \u0627\u0644\u0637\u0644\u0628" },
  { slug: "accessories", folder: "accessories", labelAr: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062a", labelEn: "Accessories", iconName: "Sparkles", descriptionAr: "\u0645\u0642\u0627\u0628\u0636 \u0646\u062d\u0627\u0633\u064a\u0629 \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062a \u062a\u0643\u0645\u064a\u0644\u064a\u0629 \u0644\u0644\u0623\u062b\u0627\u062b" },
  
];

export const FEATURED_PRODUCTS: ProductCardItem[] = [
  { id: "1", code: "TM-2026-0001", titleAr: "\u063a\u0631\u0641\u0629 \u0646\u0648\u0645 \u0645\u0627\u0633\u062a\u0631 \u0641\u0627\u062e\u0631\u0629", categorySlug: "bedrooms", categoryNameAr: "\u063a\u0631\u0641 \u0646\u0648\u0645", image: "/images/bedrooms/1.jpg", pricePer: 450, rating: 4.9, badge: "\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b" },
  { id: "2", code: "TM-2026-0002", titleAr: "\u0633\u0641\u0631\u0629 \u0645\u0648\u062f\u0631\u0646 8 \u0643\u0631\u0627\u0633\u064a", categorySlug: "dining-rooms", categoryNameAr: "\u063a\u0631\u0641 \u0633\u0641\u0631\u0629", image: "/images/dining-rooms/1.jpg", pricePer: 380, rating: 4.8 },
{ id: "3", code: "TM-2026-0003", titleAr: "\u0623\u0646\u062a\u0631\u064a\u0647 \u0645\u0648\u062f\u0631\u0646 \u0645\u062a\u0643\u0627\u0645\u0644", categorySlug: "living-room", categoryNameAr: "\u0635\u0627\u0644\u0648\u0646\u0627\u062a \u0648\u0623\u0646\u062a\u0631\u064a\u0647", image: "/images/living-room/1.jpg", pricePer: 320, rating: 4.7 },
];

