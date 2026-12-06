"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Home,
  LayoutGrid,
  Box,
  MessageSquare,
  BedDouble,
  Sofa,
  Briefcase,
  Sparkles,
  Lamp,
  Hammer,
  Paintbrush,
  Wrench,
  UtensilsCrossed,
  Armchair,
  Baby,
  Building2,
  Layers,
  BadgePercent,
} from "lucide-react";
import { useTamcoLang } from "@/app/TamcoLanguageprovider";

interface HeaderNavMenuProps {
  isOpen?: boolean;
  onNavigate: (sectionId: string) => void;
}

const DEFAULT_CATEGORIES = [
  { slug: "bedrooms", arLabel: "غرف نوم", icon: BedDouble },
  { slug: "dining-rooms", arLabel: "غرف سفرة", icon: UtensilsCrossed },
  { slug: "living-rooms", arLabel: "صالونات وانتريه", icon: Armchair },
  { slug: "kids", arLabel: "غرف أطفال", icon: Baby },
  { slug: "office", arLabel: "مكاتب ودراسة", icon: Briefcase },
  { slug: "home-furniture", arLabel: "أثاث منزلي", icon: Sofa },
  { slug: "office-furniture", arLabel: "أثاث مكتبي", icon: Building2 },
  { slug: "full-sets", arLabel: "أطقم كاملة", icon: Layers },
  { slug: "offers", arLabel: "عروض وتصفيات", icon: BadgePercent },
  { slug: "decor", arLabel: "الديكور", icon: Sparkles },
  { slug: "accessories", arLabel: "الإكسسوارات", icon: Lamp },
  { slug: "custom-manufacturing", arLabel: "تصنيع للغير", icon: Hammer },
  { slug: "paints", arLabel: "الدهانات", icon: Paintbrush },
  { slug: "services", arLabel: "الخدمات", icon: Wrench },
];

export function HeaderNavMenu({ onNavigate }: HeaderNavMenuProps) {
  const router = useRouter();
  const { lang } = useTamcoLang();
  const texts: any = {};
  const translateText = (t: string) => t;
  const [activeItem, setActiveItem] = useState<string>("top");
  const [catLabels, setCatLabels] = useState<Record<string, string>>({});

  useEffect(() => {
    let isMounted = true;
    if (lang === "ar") return;

    async function translateCategories() {
      const entries = await Promise.all(
        DEFAULT_CATEGORIES.map(async (cat) => {
          const translated = await translateText(cat.arLabel);
          return [cat.slug, translated] as const;
        })
      );
      if (isMounted) setCatLabels(Object.fromEntries(entries));
    }

    translateCategories();
    return () => {
      isMounted = false;
    };
  }, [lang, translateText]);

  const mainNavItems = [
    { label: texts.navHome || "الرئيسية", id: "top", icon: Home },
    { label: texts.navProducts || "الأقسام والمنتجات", id: "products", icon: LayoutGrid },
    { label: texts.navStudio3d || "استوديو التصميم 3D", id: "studio", icon: Box },
    { label: texts.navSupport || "تواصل وشكاوى", id: "contact", icon: MessageSquare },
  ];

  return (
    <nav className="bg-white/95 border-t border-[#E6DCD3] px-2 sm:px-4 py-1">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-1 overflow-x-auto no-scrollbar">
        {mainNavItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === "studio") {
                  router.push("/studio");
                  return;
                }
                setActiveItem(item.id);
                onNavigate(item.id);
              }}
              className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold transition ${
                isActive
                  ? "bg-[#3D2414] text-white border-[#3D2414]"
                  : "bg-[#FAF7F4] hover:bg-[#EFE6DD] text-[#3D2414] border-[#E6DCD3]"
              }`}
            >
              <IconComponent
                className={`w-3 h-3 shrink-0 ${
                  isActive ? "text-[#D4AF37]" : "text-[#C88A4B]"
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}

        {DEFAULT_CATEGORIES.map((cat) => {
          const IconComponent = cat.icon;
          const label = lang === "ar" ? cat.arLabel : catLabels[cat.slug] || cat.arLabel;
          return (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              onClick={() => setActiveItem(cat.slug)}
              className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF7F4] hover:bg-[#3D2414] hover:text-white text-[#3D2414] border border-[#E6DCD3] text-[10px] font-semibold transition"
            >
              <IconComponent className="w-3 h-3 text-[#C88A4B] shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}