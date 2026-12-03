"use client";

import {
  Megaphone,
  ChevronLeft,
  ChevronRight,
  Globe,
  LayoutGrid,
  MapPin,
} from "lucide-react";
import { RegionKey, REGION_TABS, COUNTRIES_LIST } from "./showrooms-data";

interface AdsBoardHeaderProps {
  count: number;
  countryFilter: string;
  onCountryChange: (val: string) => void;
  regionFilter: RegionKey;
  onRegionChange: (val: RegionKey) => void;
  isRtl: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function AdsBoardHeader({
  count,
  countryFilter,
  onCountryChange,
  regionFilter,
  onRegionChange,
  isRtl,
  onPrev,
  onNext,
}: AdsBoardHeaderProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-[#C88A4B] text-white px-2.5 py-1 rounded-full">
          <Megaphone className="w-3.5 h-3.5" />
          <span>المعارض</span>
          <span translate="no">({count})</span>
        </span>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-lg">
            <Globe className="w-3 h-3 text-[#E5B87B]" />
            <select
              value={countryFilter}
              onChange={(e) => onCountryChange(e.target.value)}
              className="bg-transparent text-white text-[10px] font-bold outline-none cursor-pointer"
            >
              <option value="all" className="text-[#3D2414] bg-white">
                كل الدول
              </option>
              {COUNTRIES_LIST.map((c) => (
                <option key={c} value={c} className="text-[#3D2414] bg-white">
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            aria-label="المعرض السابق"
            onClick={onPrev}
            className="p-1 rounded-lg bg-white/10 hover:bg-white/20"
          >
            {isRtl ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            aria-label="المعرض التالي"
            onClick={onNext}
            className="p-1 rounded-lg bg-white/10 hover:bg-white/20"
          >
            {isRtl ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
        {REGION_TABS.map((tab) => {
          const tabData = tab as Record<string, any>;
          const tabText = tabData.labelAr || (tab.id === "all" ? "الكل" : tab.label);

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onRegionChange(tab.id)}
              className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full transition-colors ${
                regionFilter === tab.id
                  ? "bg-white text-[#3D2414]"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              {tab.id === "all" ? <LayoutGrid className="w-2.5 h-2.5" /> : <MapPin className="w-2.5 h-2.5" />}
              <span>{tabText}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
