"use client";

import { useState } from "react";
import { Film, Play, Eye } from "lucide-react";
import { SocialShare } from "./social-share";

interface WorkshopReel {
  id: string;
  title: string;
  workshopName: string;
  stage: string;
  views: string;
  duration: string;
}

const WORKSHOP_REELS: WorkshopReel[] = [
  {
    id: "r1",
    title: "تقطيع وتجميع خشب الزان الأحمر",
    workshopName: "ورشة الأمانة - دمياط",
    stage: "مرحلة النجارة",
    views: "1.4K",
    duration: "0:45",
  },
  {
    id: "r2",
    title: "حفر الأويما اليدوي لصالون كلاسيك",
    workshopName: "ورشة الفارس للأويما",
    stage: "مرحلة الزخرفة",
    views: "2.1K",
    duration: "0:58",
  },
  {
    id: "r3",
    title: "تنجيد الإسفنج عالي الكثافة والكتان",
    workshopName: "ورشة النور للتنجيد",
    stage: "مرحلة التنجيد",
    views: "980",
    duration: "0:35",
  },
];

export function ReelsFeed() {
  const [activeReel, setActiveReel] = useState<WorkshopReel>(WORKSHOP_REELS[0]);

  return (
    <section className="mb-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Film className="w-5 h-5 text-[#C88A4B]" />
          <h2 className="text-lg font-bold text-[#3D2414]">من قلب ورش دمياط (فيديو)</h2>
        </div>
        <span className="text-[11px] font-bold text-[#05C3A2]">بث مراحل التصنيع</span>
      </div>

      <div className="bg-white rounded-2xl p-4 border border-[#E6DCD3] shadow-sm">
        {/* البطاقة النشطة */}
        <div className="bg-[#2C1810] text-white rounded-xl p-4 mb-3 relative overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#C88A4B] font-bold mb-1">
            <span>{activeReel.stage}</span>
            <span className="flex items-center gap-1 text-white/80">
              <Eye className="w-3.5 h-3.5" /> {activeReel.views}
            </span>
          </div>
          <h3 className="text-sm font-bold mb-1">{activeReel.title}</h3>
          <p className="text-xs text-white/75 mb-3">{activeReel.workshopName}</p>
          <div className="inline-flex items-center gap-1.5 bg-[#C88A4B] text-white text-xs font-bold px-3 py-1.5 rounded-lg">
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>معاينة المقطع ({activeReel.duration})</span>
          </div>
        </div>

        {/* شريط اختيار المقاطع */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {WORKSHOP_REELS.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReel(reel)}
              className={`p-2 rounded-xl text-right border transition ${
                activeReel.id === reel.id
                  ? "bg-[#EFE6DD] border-[#C88A4B]"
                  : "bg-[#FAF7F4] border-[#E6DCD3]"
              }`}
            >
              <div className="text-[10px] font-bold text-[#C88A4B]">{reel.stage}</div>
              <div className="text-[11px] font-bold text-[#3D2414] line-clamp-1">{reel.title}</div>
            </button>
          ))}
        </div>

        {/* أزرار المشاركة الذكية */}
        <SocialShare
          title={`${activeReel.title} - ${activeReel.workshopName}`}
          description="شاهد جودة التصنيع اليدوي في ورش نامكو بدمياط واطلب تصميمك الخاص الآن."
        />
      </div>
    </section>
  );
}
