"use client";

import Link from "next/link";
import {
  Sofa,
  BedDouble,
  Briefcase,
  Palette,
  Sparkles,
  Hammer,
  Paintbrush,
  LayoutGrid,
  Utensils,
  Baby,
  Armchair,
  CookingPot,
  DoorClosed,
  Tv,
  Trees,
  LucideIcon,
} from "lucide-react";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

const ICON_MAP: Record<string, LucideIcon> = {
  BedDouble,
  Utensils,
  Sofa,
  Baby,
  Briefcase,
  Armchair,
  CookingPot,
  DoorClosed,
  Tv,
  Lamp: Palette,
  Trees,
  Paintbrush,
  Hammer,
  Sparkles,
};

interface CategoriesSectionProps {
  selectedCategory?: string;
  onSelectCategory?: (categoryId: string) => void;
}

export function CategoriesSection({
  selectedCategory = "all",
  onSelectCategory,
}: CategoriesSectionProps) {
  const handleShowAll = () => {
    onSelectCategory?.("all");
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("tamco:category", { detail: "all" }));
    }
  };

  return (
    <section translate="no" className="px-4 py-5" id="categories" dir="rtl">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-4 h-4 text-[#C88A4B]" />
          <h2 className="text-base font-extrabold text-[#3D2414]">
            {"\u062a\u0635\u0641\u062d \u0627\u0644\u0623\u0642\u0633\u0627\u0645"}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleShowAll}
          className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-bold transition cursor-pointer ${
            selectedCategory === "all"
              ? "bg-[#3D2414] text-white"
              : "bg-white text-[#C88A4B] border border-[#E6DCD3] hover:border-[#C88A4B]"
          }`}
        >
          <LayoutGrid size={13} />
          <span>{"\u0639\u0631\u0636 \u0627\u0644\u0643\u0644"}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
        {TAMCO_CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.iconName] || Armchair;
          const isSelected = selectedCategory === cat.slug;
          return (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`bg-[#FAF7F4] rounded-2xl p-3 flex flex-col items-center justify-center gap-2 border transition cursor-pointer ${
                isSelected
                  ? "border-[#3D2414] ring-2 ring-[#C88A4B]/40 shadow-sm"
                  : "border-[#E6DCD3] hover:border-[#C88A4B] hover:bg-amber-50/60"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                  isSelected
                    ? "bg-[#3D2414] text-white"
                    : "bg-white text-[#3D2414] shadow-2xs"
                }`}
              >
                <Icon size={20} />
              </div>
              <span className="text-xs font-bold text-[#3D2414] text-center">
                {cat.labelAr}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default CategoriesSection;
