"use client";

import React from "react";
import { Heart, ShoppingCart, Star, Images } from "lucide-react";
import { SupportedCurrency, DEFAULT_RATES } from "../../lib/exchange-engine";
import { ProductBarcode } from "./product-barcode";
import { Product, AR_LABELS } from "./products-data";

interface ProductCardProps {
  product: Product;
  gallery: string[];
  activeThumbIndex: number;
  isFav: boolean;
  showPiPricing: boolean;
  localCurrency: SupportedCurrency;
  onSelectThumb: (idx: number) => void;
  onToggleFav: (e: React.MouseEvent) => void;
  onCardClick: () => void;
  onAddToCart: (e: React.MouseEvent) => void;
}

export const ProductCardItem: React.FC<ProductCardProps> = ({
  product,
  gallery,
  activeThumbIndex,
  isFav,
  showPiPricing,
  localCurrency,
  onSelectThumb,
  onToggleFav,
  onCardClick,
  onAddToCart,
}) => {
  const displayImage = gallery[activeThumbIndex] || gallery[0] || "/placeholder.jpg";

  const formatUsd = (piVal: number) =>
    (piVal * DEFAULT_RATES.piToUsd).toLocaleString(undefined, { maximumFractionDigits: 2 });

  const formatLocal = (piVal: number) => {
    const rate = DEFAULT_RATES.piToUsd * (DEFAULT_RATES.usdToCurrency[localCurrency] || 1);
    return (piVal * rate).toLocaleString(undefined, { maximumFractionDigits: 0 });
  };

  return (
    <div
      onClick={onCardClick}
      className="group bg-white rounded-2xl border border-[#E6DCD3] overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="relative h-36 sm:h-40 bg-[#EAE1D8] flex items-center justify-center overflow-hidden">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          <ProductBarcode
            sku={String(product.id)}
            name={product.name}
            wood={product.woodType || AR_LABELS.defaultWood}
            pricePer={showPiPricing ? product.price : 0}
            dimensions={product.dimensions || AR_LABELS.defaultDim}
          />

          <button
            type="button"
            onClick={onToggleFav}
            className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm"
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-red-500 text-red-500" : "text-[#8C6D59]"}`} />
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
          <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 px-3 pt-2 overflow-x-auto">
            {gallery.slice(0, 4).map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectThumb(idx)}
                className={`w-8 h-8 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                  activeThumbIndex === idx ? "border-[#C88A4B] scale-105" : "border-transparent opacity-70"
                }`}
              >
                <img src={imgUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="p-3">
          <span className="text-[11px] font-medium text-[#8C6D59]">{product.category}</span>
          <h3 className="text-sm font-bold text-[#3D2414] mt-0.5 line-clamp-1">{product.name}</h3>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-[#8C6D59]">
            <Star className="w-3.5 h-3.5 fill-[#C88A4B] text-[#C88A4B]" />
            <span className="font-bold text-[#3D2414]">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
        </div>
      </div>

      {/* قسم السعر المعزول */}
      <div className="px-3 pb-3 pt-1 flex items-end justify-between gap-2 border-t border-[#F5F0EB]">
        {showPiPricing ? (
          <div>
            <div className="text-sm font-extrabold text-[#C88A4B]">{product.price} Pi</div>
            <div className="text-[10px] font-bold text-[#5C3A21]">${formatUsd(product.price)} USD</div>
            {localCurrency !== "USD" && (
              <div className="text-[10px] font-semibold text-[#8C6D59]">
                ≈ {formatLocal(product.price)} {localCurrency}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="text-sm font-extrabold text-[#065439]">
              {formatLocal(product.price)} {localCurrency}
            </div>
            <div className="text-[10px] font-bold text-[#5C3A21]" dir="ltr">
              ${formatUsd(product.price)} USD
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onAddToCart}
          className="w-8 h-8 rounded-xl bg-[#5C3A21] hover:bg-[#4A2E1A] text-white flex items-center justify-center shrink-0 transition-colors"
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};