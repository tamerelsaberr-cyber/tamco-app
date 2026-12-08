export type Category = {
  slug: string;
  title: string;
  desc: string;
  img: string;
};

export const CATEGORIES: Category[] = [
  { slug: "bedrooms", title: "غرف نوم", desc: "غرف نوم مودرن وكلاسيك بتصميمات ", img: "/gallery/bedrooms/bedroom.jpg" },
  { slug: "dining-rooms", title: "غرف سفرة", desc: "سفرة كاملة تناسب كل المساحات", img: "/gallery/dining-rooms/dining.jpg" },
  { slug: "living-rooms", title: "صالونات وانتريه", desc: "صالونات وانتريهات وركنات مريحة", img: "/gallery/living-rooms/living.jpg" },
  { slug: "kids", title: "غرف أطفال", desc: "غرف أطفال آمنة ومبهجة", img: "/gallery/kids/kids.jpg" },
  { slug: "office", title: "مكاتب ودراسة", desc: "مكاتب دراسية ومكاتب عمل عملية", img: "/gallery/office/office.jpg" },
  { slug: "home-furniture", title: "أثاث منزلي", desc: "أثاث منزلي بتصميمات ", img: "/gallery/home-furniture/home.jpg" },
  { slug: "office-furniture", title: "أثاث مكتبي", desc: "مكاتب وكراسي ووحدات مكتبية عملية", img: "/gallery/office-furniture/office.jpg" },
  { slug: "full-sets", title: "أطقم كاملة", desc: "أطقم كاملة جاهزة لبيتك", img: "/gallery/full-sets/full.jpg" },
  { slug: "offers", title: "عروض وتصفيات", desc: "عروض وتصفيات ", img: "/gallery/offers/offers.jpg" },
  { slug: "decor", title: "الديكور", desc: "ديكورات تكمل بيتك", img: "/gallery/decor/decor.jpg" },
  { slug: "accessories", title: "الإكسسوارات", desc: "اكسسوارات وديكورات تكمل بيتك", img: "/gallery/accessories/accessories.jpg" },
  { slug: "custom-manufacturing", title: "تصنيع للغير", desc: "تصنيع للغير حسب الطلب", img: "/gallery/custom-manufacturing/custom.jpg" },
  { slug: "paints", title: "الدهانات", desc: "دهانات وألوان ", img: "/gallery/paints/paints.jpg" },
  { slug: "services", title: "الخدمات", desc: "خدمات ", img: "/gallery/services/services.jpg" },
  // أقسام إضافية موجودة قديماً
  { slug: "kitchens", title: "مطابخ", desc: "مطابخ عملية بتقسيمات ذكية", img: "/gallery/kitchens/kitchen.jpg" },
  { slug: "outdoor", title: "أثاث خارجي", desc: "أثاث حدائق وبلكونات يستحمل الشمس والمطر", img: "/gallery/outdoor/outdoor.jpg" },
  { slug: "tv-units", title: "وحدات تلفزيون", desc: "وحدات TV بأشكال مودرن", img: "/gallery/tv-units/tv.jpg" },
  { slug: "wardrobes", title: "دواليب", desc: "دواليب جرار وضلف بأحجام مختلفة", img: "/gallery/wardrobes/wardrobe.jpg" },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

