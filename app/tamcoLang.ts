import { getLangDirection } from "./tamcolanguageslist";

export const LANG_TEXT: Record<string, any> = {
  ar: {
    dir: "rtl" as const,
    title: "تامكو للأثاث والتصميم ثلاثي الأبعاد",
    brandName: "TAMCO",
    brandSubtitle: "للأثاث والتصنيع",
    locationBadge: "مصر، دمياط - عاصمة صناعة الأثاث",
    searchPlaceholder: "ابحث عن غرفة نوم، صالون، سفرة...",
    subtitle: "التصنيع الذكي، استوديو 3D والتجارة بعملة Pi",
    proActive: "اشتراك 3D مفعل",
    testnetReady: "جاهز للشبكة",
    adminBtn: "الإدارة",
    langBtn: "اللغة",
    storeTitle: "معرض ومتجر الأثاث الجاهز",
    orderBtn: "طلب وإصدار عقد",
    studioTitle: "استوديو التصميم والمعاينة 3D",
    subBtn: "اشتراك شهري مفتوح (0.0001 Pi)",
    subActiveBtn: "الاشتراك الشهري مفعل (363)",
    width: "العرض (سم)",
    height: "الارتفاع (سم)",
    depth: "العمق (سم)",
    wood: "نوع الخشب",
    color: "اللون والتشطيب",
    send3dBtn: "تحويل التصميم إلى عقد تصنيع",
    contractTitle: "التصنيع للغير والعقد الإلكتروني",
    issueBtn: "إصدار العقد وبدء التتبع",
    trackingTitle: "مركز تتبع التصنيع والشحن",
    partnersTitle: "بوابة الورش والمعارض",
    regPartnerBtn: "تسجيل شريك جديد",
    navHome: "الرئيسية",
    navProducts: "الأقسام والمنتجات",
    navStudio3d: "استوديو التصميم 3D",
    navCustomOrder: "تصنيع للغير",
    navWorkshops: "الورش",
    navShowrooms: "المعارض المشاركة",
    navUploadPreview: "رفع الصور / معاينة",
    navContracts: "العقود والفواتير",
    navSupport: "تواصل وشكاوى",
    tabStore: "المتجر",
    tabStudio: "تصميم 3D",
    tabContract: "العقد",
    tabTracking: "التتبع",
    tabWorkshops: "الورش",
  },
  en: {
    dir: "ltr" as const,
    title: "TAMCO FURNITURE & 3D",
    brandName: "TAMCO",
    brandSubtitle: "Furniture & Manufacturing",
    locationBadge: "Damietta, Egypt - Capital of Furniture Manufacturing",
    searchPlaceholder: "Search bedroom, salon, dining...",
    subtitle: "Smart Manufacturing, 3D Studio & Pi Commerce",
    proActive: "3D PRO ACTIVE",
    testnetReady: "TESTNET READY",
    adminBtn: "Admin",
    langBtn: "Language",
    storeTitle: "Furniture Store & Showroom",
    orderBtn: "Order & Contract",
    studioTitle: "3D Design & Preview Studio",
    subBtn: "Subscribe Monthly 3D (0.0001 Pi)",
    subActiveBtn: "3D Pro Active (ID: 363)",
    width: "Width (cm)",
    height: "Height (cm)",
    depth: "Depth (cm)",
    wood: "Wood",
    color: "Color",
    send3dBtn: "Send 3D Design to Manufacturing Contract",
    contractTitle: "Custom Manufacturing & Smart Contract",
    issueBtn: "Issue Contract & Start Tracking",
    trackingTitle: "Production, Packaging & Shipping Tracker",
    partnersTitle: "Workshops & Showrooms Portal",
    regPartnerBtn: "Register Partner",
    navHome: "Home",
    navProducts: "Categories & Products",
    navStudio3d: "3D Design Studio",
    navCustomOrder: "Custom Manufacturing",
    navWorkshops: "Workshops",
    navShowrooms: "Showrooms",
    navUploadPreview: "Upload & Preview",
    navContracts: "Contracts & Invoices",
    navSupport: "Contact & Support",
    tabStore: "Store",
    tabStudio: "3D Studio",
    tabContract: "Contract",
    tabTracking: "Tracking",
    tabWorkshops: "Workshops",
  },
  "zh-CN": {
    dir: "ltr" as const,
    title: "TAMCO 家具与 3D 设计",
    brandName: "TAMCO",
    brandSubtitle: "家具与智能制造",
    locationBadge: "埃及达米埃塔 - 世界家具制造之都",
    searchPlaceholder: "搜索卧室、客厅、餐厅家具...",
    subtitle: "智能制造、3D 工作室与 Pi 币商业平台",
    proActive: "3D 专业版已激活",
    testnetReady: "测试网就绪",
    adminBtn: "管理后台",
    langBtn: "简体中文",
    storeTitle: "成品家具展厅与商店",
    orderBtn: "订购并生成合同",
    studioTitle: "3D 设计与预览工作室",
    subBtn: "包月无限订阅 (0.0001 Pi)",
    subActiveBtn: "包月订阅已激活 (363)",
    width: "宽度 (厘米)",
    height: "高度 (厘米)",
    depth: "深度 (厘米)",
    wood: "木材类型",
    color: "颜色与饰面",
    send3dBtn: "将 3D 设计转为制造合同",
    contractTitle: "定制制造与电子智能合同",
    issueBtn: "签发合同并开始追踪",
    trackingTitle: "生产、包装与物流追踪中心",
    partnersTitle: "工厂与展厅合作门户",
    regPartnerBtn: "注册新合作伙伴",
    navHome: "首页",
    navProducts: "分类与产品",
    navStudio3d: "3D 设计工作室",
    navCustomOrder: "来图定制",
    navWorkshops: "合作工厂",
    navShowrooms: "认证展厅",
    navUploadPreview: "上传图片/预览",
    navContracts: "合同与发票",
    navSupport: "联系与投诉",
    tabStore: "商店",
    tabStudio: "3D 设计",
    tabContract: "合同",
    tabTracking: "追踪",
    tabWorkshops: "工厂",
  },
};

export function getLangText(langCode?: string) {
  if (!langCode || langCode === "ar") return LANG_TEXT.ar;
  if (LANG_TEXT[langCode]) return LANG_TEXT[langCode];
  return {
    ...LANG_TEXT.en,
    dir: getLangDirection(langCode),
  };
}

export async function translateLiveText(
  text: string,
  targetLang: string,
  sourceLang: string = "auto"
): Promise<string> {
  if (!text.trim() || !targetLang || targetLang === sourceLang) return text;
  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, targetLang, sourceLang }),
    });
    if (!res.ok) return text;
    const data = await res.json();
    return data.translatedText || text;
  } catch {
    return text;
  }
}

export async function getDynamicLangPack(langCode: string) {
  if (!langCode || langCode === "ar") return LANG_TEXT.ar;
  if (LANG_TEXT[langCode]) return LANG_TEXT[langCode];

  const cacheKey = `tamco_lang_pack_${langCode}`;
  if (typeof window !== "undefined") {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {}
    }
  }

  const baseEn = LANG_TEXT.en;
  const translatedPack: Record<string, any> = {
    ...baseEn,
    dir: getLangDirection(langCode),
    brandName: "TAMCO",
  };

  const keysToTranslate = Object.keys(baseEn).filter(
    (k) => k !== "dir" && k !== "brandName"
  );

  await Promise.all(
    keysToTranslate.map(async (key) => {
      translatedPack[key] = await translateLiveText(baseEn[key], langCode, "en");
    })
  );

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(translatedPack));
    } catch {}
  }

  return translatedPack;
}

