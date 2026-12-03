"use client";

import { MapPin, Eye, Sparkles } from "lucide-react";
import { PaidAd } from "./showrooms-data";

interface ShowroomAdCardProps {
  ad: PaidAd;
  onSelect: (ad: PaidAd) => void;
  lang?: string;
}

export function ShowroomAdCard({ ad, onSelect }: ShowroomAdCardProps) {
  const adData = ad as Record<string, any>;

  const title = adData.showroomNameAr || ad.showroomName;
  const description =
    adData.headlineAr ||
    ad.headline ||
    adData.descriptionAr ||
    adData.description ||
    "";
  const city = adData.cityAr || ad.city;
  const country = adData.countryAr || ad.country;

  return (
    <div
      key={ad.id}
      onClick={() => onSelect(ad)}
      className="group cursor-pointer bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-2.5 transition flex items-center gap-3"
    >
      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#1E1108] border border-[#D4AF37]/40 p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
        <img
          src={ad.coverImage || "/images/banners/banners.png"}
          alt={title}
          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
        />
      </div>

      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F5D77F] shrink-0" />
          <h3 className="text-sm font-extrabold text-white truncate">
            {title}
          </h3>
        </div>

        <p className="text-xs text-[#E6DCD3] line-clamp-2 leading-relaxed">
          {description}
        </p>

        <div className="flex items-center justify-between pt-1 text-[11px] text-[#F5D77F]">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 shrink-0" />
            <span>
              {city} - {country}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full text-white font-bold shrink-0">
            <Eye className="w-3 h-3 text-[#05C3A2]" />
            <span>جولة 360°</span>
          </span>
        </div>
      </div>
    </div>
  );
}
