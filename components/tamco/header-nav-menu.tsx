"use client";

import { useState, useEffect } from "react";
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
  const [activeItem, setActiveItem] = useState<string>("top");

  const mainNavItems = [
    { label: lang === "ar" ? "الرئيسية" : "Home", id: "top", icon: Home },
    { label: lang === "ar" ? "الأقسام والمنتجات" : "Products", id: "products", icon: LayoutGrid },
    { label: lang === "ar" ? "استوديو التصميم 3D" : "3D Studio", id: "studio", icon: Box },
    { label: lang === "ar" ? "تواصل وشكاوى" : "Support", id: "contact", icon: MessageSquare },
  ];

  return (
    <nav className="bg-white/95 border-t border-[#E6DCD3] px-2 sm:px-4 py-1.5">
      <div className="max-w-7xl mx-auto flex items-center justify-start gap-1.5 overflow-x-auto no-scrollbar">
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
              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-bold transition cursor-pointer ${
                isActive
                  ? "bg-[#3D2414] text-white border-[#3D2414]"
                  : "bg-[#FAF7F4] hover:bg-[#EFE6DD] text-[#3D2414] border-[#E6DCD3]"
              }`}
            >
              <IconComponent
                className={`w-3.5 h-3.5 shrink-0 ${
                  isActive ? "text-[#D4AF37]" : "text-[#C88A4B]"
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}

        {DEFAULT_CATEGORIES.map((cat) => {
          const IconComponent = cat.icon;
          const isActive = activeItem === cat.arLabel;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveItem(cat.arLabel);
                onNavigate(cat.arLabel);
              }}
              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-bold transition cursor-pointer ${
                isActive
                  ? "bg-[#3D2414] text-white border-[#3D2414]"
                  : "bg-[#FAF7F4] hover:bg-[#3D2414] hover:text-white text-[#3D2414] border-[#E6DCD3]"
              }`}
            >
              <IconComponent className="w-3.5 h-3.5 text-[#C88A4B] shrink-0" />
              <span>{cat.arLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}