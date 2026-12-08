"use client";

import { useState, useEffect } from "react";
import { SupportedCurrency } from "../../lib/exchange-engine";
import { PRODUCTS, Product, AR_LABELS } from "./products-data";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { ProductCardItem } from "./product-card-item";

export type { Product };
export { PRODUCTS };

interface FeaturedProductsProps {
  selectedCategory?: string;
  searchQuery?: string;
  isPiMember?: boolean;
  onSelectProduct?: (product: Product) => void;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

const FOLDER_MAP: Record<number, { folder: string; index: number }> = {
  1: { folder: "dining-rooms", index: 0 },
  2: { folder: "living", index: 1 },
  3: { folder: "living", index: 2 },
  4: { folder: "bedrooms", index: 0 },
  5: { folder: "bedrooms", index: 1 },
  6: { folder: "office", index: 0 },
  7: { folder: "office", index: 1 },
  8: { folder: "decor", index: 0 },
  9: { folder: "home-furniture", index: 0 },
  10: { folder: "manufacturing", index: 1 },
  11: { folder: "paints", index: 0 },
  12: { folder: "kids", index: 0 },
};

function detectVisitorCurrency(): SupportedCurrency {
  if (typeof window === "undefined") return "EGP";
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (tz.includes("Riyadh")) return "SAR";
  if (tz.includes("Dubai")) return "AED";
  if (tz.includes("Europe")) return "EUR";
  return "EGP";
}

export function FeaturedProducts({
  selectedCategory = "all",
  searchQuery = "",
  isPiMember,
  onSelectProduct,
  onProductClick,
  onAddToCart,
}: FeaturedProductsProps) {
  const { isAuthenticated } = usePiAuth();
  const showPiPricing = isPiMember !== undefined ? isPiMember : isAuthenticated;

  const [favorites, setFavorites] = useState<number[]>([]);
  const [localCurrency, setLocalCurrency] = useState<SupportedCurrency>("EGP");
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategory || "all");
  const [activeThumbs, setActiveThumbs] = useState<Record<number, number>>({});
  const [realImages, setRealImages] = useState<Record<string, string[]>>({});

  useEffect(() => {
    setLocalCurrency(detectVisitorCurrency());
    fetch("/api/featured-images")
      .then((res) => res.json())
      .then((data) => setRealImages(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (selectedCategory) setActiveCategory(selectedCategory);
  }, [selectedCategory]);

  const filteredProducts = PRODUCTS.filter((p) => {
    const isAll = !activeCategory || activeCategory === "all" || activeCategory === AR_LABELS.all;
    const matchesCat = isAll || p.categoryKey === activeCategory || p.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const uniqueProducts = Array.from(new Map(filteredProducts.map((item) => [item.id, item])).values());

  return (
    <section id="products" className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-[#3D2414]">{AR_LABELS.featuredTitle}</h2>
          <span className="text-[11px] font-semibold bg-[#EAE1D8] text-[#5C3A21] px-2 py-0.5 rounded-full">
            {showPiPricing ? `Pi • USD • ${localCurrency}` : `${localCurrency} • USD`}
          </span>
        </div>
        <span className="text-xs font-bold text-[#C88A4B]">
          {uniqueProducts.length} {AR_LABELS.productUnit}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {uniqueProducts.map((product) => {
          const mapping = FOLDER_MAP[product.id];
          const folderFiles = mapping ? realImages[mapping.folder] || [] : [];
          const gallery =
            folderFiles.length > 0
              ? [...folderFiles.slice(mapping.index % folderFiles.length), ...folderFiles.slice(0, mapping.index % folderFiles.length)].slice(0, 4)
              : product.images?.length
              ? Array.from(new Set(product.images))
              : [product.image || "/placeholder.jpg"];

          const thumbIdx = activeThumbs[product.id] || 0;
          const displayImage = gallery[thumbIdx] || gallery[0];

          return (
            <ProductCardItem
              key={product.id}
              product={product}
              gallery={gallery}
              activeThumbIndex={thumbIdx}
              isFav={favorites.includes(product.id)}
              showPiPricing={showPiPricing}
              localCurrency={localCurrency}
              onSelectThumb={(idx) => setActiveThumbs((prev) => ({ ...prev, [product.id]: idx }))}
              onToggleFav={(e) => {
                e.stopPropagation();
                setFavorites((prev) => (prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]));
              }}
              onCardClick={() => {
                const selected = { ...product, image: displayImage, images: gallery };
                onSelectProduct?.(selected);
                onProductClick?.(selected);
              }}
              onAddToCart={(e) => {
                e.stopPropagation();
                onAddToCart?.({ ...product, image: displayImage });
              }}
            />
          );
        })}
      </div>
    </section>
  );
}