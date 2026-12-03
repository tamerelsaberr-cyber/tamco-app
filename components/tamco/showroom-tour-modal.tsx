"use client";

import { useState } from "react";
import { Compass, X, FileCheck2, Video } from "lucide-react";
import type { PaidAd } from "./showrooms-data";

interface ShowroomTourModalProps {
  tourAd: PaidAd | null;
  onClose: () => void;
  onStartLive: (ad: PaidAd) => void;
}

export function ShowroomTourModal({
  tourAd,
  onClose,
  onStartLive,
}: ShowroomTourModalProps) {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);

  if (!tourAd) return null;

  const currentZone = tourAd.zones[activeZoneIdx] || tourAd.zones.at(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs">
      <div className="bg-white text-[#3D2414] rounded-2xl max-w-2xl w-full overflow-hidden border border-[#E6DCD3] shadow-2xl flex flex-col max-h-[90vh]">
        <div className="bg-[#3D2414] text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#E5B87B]" />
            <div>
              <h3 className="font-bold text-sm sm:text-base">{tourAd.showroomName}</h3>
              <p className="text-[11px] text-[#E5B87B]">
                {tourAd.city} • {tourAd.country} • جولة افتراضية تفاعلية
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4">
          <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden bg-[#EAE1D8] border border-[#E6DCD3]">
            <img
              src={currentZone?.image || tourAd.coverImage}
              alt={currentZone?.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 text-white">
              <span className="text-[10px] font-bold bg-[#C88A4B] px-2 py-0.5 rounded-full">
                قسم {activeZoneIdx + 1} من {tourAd.zones.length}
              </span>
              <h4 className="text-base font-extrabold mt-1">{currentZone?.title}</h4>
              <p className="text-xs text-white/90 mt-0.5">{currentZone?.description}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#5C3A21] mb-2">
              تنقل بين صالات العرض داخل المعرض:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {tourAd.zones.map((zone, idx) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneIdx(idx)}
                  className={`p-2 rounded-xl border text-start flex items-center gap-2 transition-all ${
                    activeZoneIdx === idx
                      ? "bg-[#FDF6EE] border-[#C88A4B] ring-1 ring-[#C88A4B]"
                      : "bg-[#FAF7F4] border-[#E6DCD3] hover:border-[#C88A4B]/50"
                  }`}
                >
                  <img
                    src={zone.image}
                    alt={zone.title}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <span className="text-xs font-bold line-clamp-2">{zone.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FAF7F4] p-3 rounded-xl border border-[#E6DCD3] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#5C3A21]">
              المواصفات: {currentZone?.woodDetails}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
              <FileCheck2 className="w-4 h-4" />
              عقد ذكي بعمولة 30%
            </span>
          </div>
        </div>

        <div className="p-4 bg-[#FAF7F4] border-t border-[#E6DCD3] flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onStartLive(tourAd)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#5C3A21] hover:bg-[#4A2E1A] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Video className="w-4 h-4 text-[#E5B87B]" />
            <span>تواصل لايف بالصوت والصورة مع المعرض ({tourAd.liveFeePi} Pi)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
