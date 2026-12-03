"use client";

import { useState, useEffect } from "react";
import { Heart, ShoppingCart, Star, Images } from "lucide-react";
import { SupportedCurrency, DEFAULT_RATES } from "../../lib/exchange-engine";
import { ProductBarcode } from "./product-barcode";
import { PRODUCTS, Product, AR_LABELS } from "./products-data";

export type { Product };
export { PRODUCTS };

interface FeaturedProductsProps {
  selectedCategory?: string;
  searchQuery?: string;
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
  const lang = navigator.language || "";
  if (tz.includes("Cairo") || lang.includes("EG")) return "EGP";
  if (tz.includes("Riyadh") || lang.includes("SA")) return "SAR";
  if (tz.includes("Dubai") || lang.includes("AE")) return "AED";
  if (tz.includes("Europe") || lang.includes("DE") || lang.includes("FR")) return "EUR";
  return "EGP";
}

export function FeaturedProducts({
  selectedCategory = "all",
  searchQuery = "",
  onSelectProduct,
  onProductClick,
  onAddToCart,
}: FeaturedProductsProps) {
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

  useEffect(() => {
    const handleCategoryEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) setActiveCategory(customEvent.detail);
    };
    window.addEventListener("tamco:category", handleCategoryEvent);
    return () => window.removeEventListener("tamco:category", handleCategoryEvent);
  }, []);

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatUsd = (piVal: number) =>
    (piVal * DEFAULT_RATES.piToUsd).toLocaleString(undefined, { maximumFractionDigits: 2 });

  const formatLocal = (piVal: number) => {
    const rate = DEFAULT_RATES.piToUsd * (DEFAULT_RATES.usdToCurrency[localCurrency] || 1);
    return (piVal * rate).toLocaleString(undefined, { maximumFractionDigits: 0 });
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    const isAll = !activeCategory || activeCategory === "all" || activeCategory === AR_LABELS.all;
    const matchesCat = isAll || p.categoryKey === activeCategory || p.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const uniqueDisplayProducts = Array.from(
    new Map(filteredProducts.map((item) => [item.id, item])).values()
  );

  return (
    <section id="products" className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-[#3D2414]">{AR_LABELS.featuredTitle}</h2>
          <span className="text-[11px] font-semibold bg-[#EAE1D8] text-[#5C3A21] px-2 py-0.5 rounded-full">
            Pi • USD • {localCurrency}
          </span>
        </div>
        <span className="text-xs font-bold text-[#C88A4B]">
          {uniqueDisplayProducts.length} {AR_LABELS.productUnit}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {uniqueDisplayProducts.map((product) => {
          const isFav = favorites.includes(product.id);
          const mapping = FOLDER_MAP[product.id];
          const folderFiles = mapping ? realImages[mapping.folder] || [] : [];

          let gallery: string[] = [];
          if (folderFiles.length > 0) {
            const start = mapping.index % folderFiles.length;
            gallery = [
              ...folderFiles.slice(start),
              ...folderFiles.slice(0, start),
            ].slice(0, 4);
          } else if (product.images && product.images.length > 0) {
            gallery = Array.from(new Set(product.images));
          } else if (product.image) {
            gallery = [product.image];
          } else {
            gallery = ["/placeholder.jpg"];
          }

          const currentImgIndex = activeThumbs[product.id] || 0;
          const displayImage = gallery[currentImgIndex] || gallery[0] || "/placeholder.jpg";

          return (
            <div
              key={product.id}
              onClick={() => {
                const selectedItem = { ...product, image: displayImage, images: gallery };
                onSelectProduct?.(selectedItem);
                onProductClick?.(selectedItem);
              }}
              className="group bg-white rounded-2xl border border-[#E6DCD3] overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-36 sm:h-40 bg-[#EAE1D8] flex items-center justify-center overflow-hidden">
                  <img
                   
                    src={displayImage}
                    alt={product.name}
                    onError={(e) => {
                      const nextImg = gallery[1] || gallery[2] || "/images/bedrooms/bedroom.jpg";
                      if (e.currentTarget.src !== window.location.origin + nextImg) {
                        e.currentTarget.src = nextImg;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  <ProductBarcode
                    sku={String(product.id)}
                    name={product.name}
                    wood={product.woodType || AR_LABELS.defaultWood}
                    pricePer={product.price}
                    dimensions={product.dimensions || AR_LABELS.defaultDim}
                  />

                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, product.id)}
                    className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isFav ? "fill-red-500 text-red-500" : "text-[#8C6D59]"
                      }`}
                    />
                  </button>

                  {product.badge && (
                    <span className="absolute top-2.5 right-2.5 text-[10px] font-bold bg-[#5C3A21] text-white px-2 py-0.5 rounded-full">
                      {product.badge}
                    </span>
                  )}

                  {gallery.length > 1 && (
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 bg-black/65 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      <Images className="w-3 h-3 text-[#F5D77F]" />
                      <span>{gallery.length}</span>
                    </span>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-3 pt-2 overflow-x-auto"
                  >
                    {gallery.slice(0, 4).map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setActiveThumbs((prev) => ({ ...prev, [product.id]: idx }))
                        }
                        className={`w-8 h-8 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                          currentImgIndex === idx
                            ? "border-[#C88A4B] scale-105"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${product.name} ${idx + 1}`}
                         onError={(e) => {
                            const btn = e.currentTarget.parentElement;
                            if (btn) btn.style.display = "none";
                          }}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="p-3">
                  <span className="text-[11px] font-medium text-[#8C6D59]">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#3D2414] mt-0.5 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-1 text-[11px] text-[#8C6D59]">
                    <Star className="w-3.5 h-3.5 fill-[#C88A4B] text-[#C88A4B]" />
                    <span className="font-bold text-[#3D2414]">{product.rating}</span>
                    <span>({product.reviews})</span>
                  </div>
                </div>
              </div>

              <div className="px-3 pb-3 pt-1 flex items-end justify-between gap-2 border-t border-[#F5F0EB]">
                <div>
                  <div className="text-sm font-extrabold text-[#C88A4B]">
                    {product.price} Pi
                  </div>
                  <div className="text-[10px] font-bold text-[#5C3A21]">
                    ${formatUsd(product.price)} USD
                  </div>
                  {localCurrency !== "USD" && (
                    <div className="text-[10px] font-semibold text-[#8C6D59]">
                      ≈ {formatLocal(product.price)} {localCurrency}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart?.({ ...product, image: displayImage });
                  }}
                  className="w-8 h-8 rounded-xl bg-[#5C3A21] hover:bg-[#4A2E1A] text-white flex items-center justify-center shrink-0 transition-colors"
                  title={AR_LABELS.addToCart}
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

