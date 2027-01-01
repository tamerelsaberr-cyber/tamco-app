export const ALL_ADMIN_TABS = [
  { id: "dashboard", label: "الرئيسية والبريد" },
  { id: "products", label: "الأقسام والمنتجات" },
  { id: "banners", label: "البانرات والعروض" },
  { id: "social_links", label: "روابط التواصل" },
  { id: "showrooms", label: "معارض دمياط" },
  { id: "carpentry_tools", label: "أدوات النجارين" },
  { id: "paid_ads", label: "الإعلانات المدفوعة" },
  { id: "custom_manufacturing", label: "التصنيع والمقاولات" },
  { id: "designers", label: "المصممون" },
  { id: "reviews", label: "تقييمات العملاء" },
  { id: "studio_3d", label: "استوديو 3D" },
  { id: "ai_assistant", label: "المساعد الذكي AI" },
  { id: "cnc_packages", label: "باقات وملفات CNC" },
  { id: "orders", label: "الطلبات والمشتريات" },
  { id: "pi_payments", label: "مدفوعات Pi" },
  { id: "finance_currencies", label: "المحاسبة والعملات" },
  { id: "contracts", label: "العقود الذكية" },
  { id: "shipping_warranty", label: "الشحن والضمان" },
  { id: "support_staff", label: "الدعم والموظفون" },
] as const;

export type AdminTabId = (typeof ALL_ADMIN_TABS)[number]["id"];