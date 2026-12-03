export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  isStudio: boolean;
  bg: string;
  tag: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "أثاث بجودة عالمية",
    subtitle: "صُنع بأيدٍ خبيرة في دمياط لمنزلك المثالي",
    cta: "تسوّق الآن",
    href: "#products",
    isStudio: false,
    bg: "from-[#2C1810] via-[#4A2C1A] to-[#6B4226]",
    tag: "أثاث منزلي",
  },
  {
    id: 2,
    title: "تصنيع حسب الطلب",
    subtitle: "نُحوّل أفكارك ورسوماتك إلى قطع أثاث فريدة",
    cta: "اطلب تصميمك",
    href: "#manufacturing",
    isStudio: false,
    bg: "from-[#3D2414] via-[#5C3A21] to-[#8B5A2B]",
    tag: "تصنيع للغير",
  },
  {
    id: 3,
    title: "استوديو التصميم الثلاثي",
    subtitle: "شاهد أثاثك بمقاساته الحقيقية في غرفتك قبل الشراء",
    cta: "جرّب الآن",
    href: "#studio",
    isStudio: true,
    bg: "from-[#4A2C1A] via-[#6B4226] to-[#9C6635]",
    tag: "تصميم ثلاثي الأبعاد",
  },
];
