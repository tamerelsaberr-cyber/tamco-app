"use client";

import { useState } from "react";
import { ShieldCheck, Ship, Award, Lock, X, CheckCircle2 } from "lucide-react";

interface BadgeItem {
  icon: any;
  title: string;
  desc: string;
  details: string[];
}

export function TrustBar() {
  const [selectedBadge, setSelectedBadge] = useState<BadgeItem | null>(null);

  const badges: BadgeItem[] = [
    {
      icon: Award,
      title: "شهادة جودة دمياط المعتمدة",
      desc: "خشب زان طبيعي مجفف بالبخار وإسفنج عالي الكثافة معتمد",
      details: [
        "خشب زان وبلوط طبيعي 100% مجفف ومفحوص داخل ورش دمياط.",
        "إسفنج مستورد عالي الكثافة (38–42 كجم/م³) مقاوم للهبوط.",
        "دهانات إيطالية مقاومة للخدش مع تقرير فحص جودة رقمي.",
      ],
    },
    {
      icon: Lock,
      title: "حماية الضمان بالمراحل",
      desc: "50% تصميم + 40% تصنيع + 10% ضمان عند الاستلام",
      details: [
        "دفعة 50% مقدمة لبدء الرسومات الهندسية 3D وتجهيز الأخشاب.",
        "40% تُحرر فقط بعد الفحص المباشر بالفيديو للهيكل والتنجيد.",
        "10% محفوظة في العقد الذكي لحين وصول الشحنة سليمة لباب منزلك.",
      ],
    },
    {
      icon: Ship,
      title: "شحن دولي مؤمّن بالكامل",
      desc: "تغليف تصديري احترافي إلى مصر والخليج وأوروبا",
      details: [
        "حماية متعددة الطبقات للزوايا، تغليف عازل للرطوبة وصناديق خشبية مقوّاة.",
        "تأمين شامل طوال فترة النقل مشمول في عقد التصنيع الذكي من تامكو.",
        "تتبع لحظي للشحنة من ميناء ومخازن دمياط حتى باب العميل.",
      ],
    },
    {
      icon: ShieldCheck,
      title: "ضمان هيكلي لمدة 10 سنوات",
      desc: "ضمان رقمي موثق بالعقد الذكي ضد عيوب الصناعة",
      details: [
        "ضمان 10 سنوات على الهياكل الخشبية الطبيعية والوصلات والمتانة.",
        "ضمان 5 سنوات على المفصلات الهيدروليك ومجاري الأدراج والميكانيزم.",
        "مرتبط مباشرة برقم طلبك على شبكة Pi للتحقق الفوري.",
      ],
    },
  ];

  return (
    <section className="mb-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {badges.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedBadge(item)}
              className="text-start bg-white hover:bg-[#FAF7F4] border border-[#E6DCD3] hover:border-[#C88A4B] rounded-xl p-3 flex items-start gap-2.5 shadow-sm transition-all cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-[#FAF7F4] border border-[#E6DCD3] shrink-0">
                <Icon className="w-4 h-4 text-[#C88A4B]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#3D2414] mb-0.5">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#6B5344] leading-snug">
                  {item.desc}
                </p>
                <span className="inline-block mt-1 text-[10px] font-bold text-[#C88A4B]">
                  عرض التفاصيل ←
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedBadge && (
        <div
          onClick={() => setSelectedBadge(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full p-5 border border-[#E6DCD3] shadow-xl space-y-4"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#E6DCD3] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#FAF7F4] border border-[#E6DCD3]">
                  <selectedBadge.icon className="w-5 h-5 text-[#C88A4B]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#3D2414]">
                    {selectedBadge.title}
                  </h3>
                  <p className="text-[11px] text-[#8C6D59]">
                    معيار الجودة المعتمد من تامكو
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBadge(null)}
                className="p-1 rounded-lg hover:bg-[#FAF7F4] text-[#6B5344]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-2.5">
              {selectedBadge.details.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-xs text-[#3D2414] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#05C3A2] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              className="w-full py-2.5 rounded-xl bg-[#3D2414] text-white text-xs font-bold hover:bg-[#2C1810] transition"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
