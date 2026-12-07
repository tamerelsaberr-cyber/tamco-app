"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Coins, MapPin, Sparkles } from "lucide-react";

const SLIDES = [
  { id: "logo", type: "globe-logo", image: "/logo.png", badgeAr: "الهوية الرسمية", badgeEn: "Official Brand", titleAr: "تامكو للأثاث والديكور", titleEn: "TAMCO Furniture & Decor", subtitleAr: "من قلب مدينة دمياط للأثاث بمصر إلى العالم بالذكاء الاصطناعي وشبكة Pi", subtitleEn: "From Damietta Furniture City, Egypt to the World via AI & Pi" },
  { id: "quality", type: "icon", icon: ShieldCheck, badgeAr: "ضمان 10 سنوات", badgeEn: "10-Year Warranty", titleAr: "خشب زان طبيعي 100%", titleEn: "100% Natural Beech Wood", subtitleAr: "تصنيع يدوي فاخر بأيدي أمهر حرفيي دمياط بأعلى معايير الجودة", subtitleEn: "Luxury handcrafted furniture from Damietta with top quality standards" },
  { id: "pi-pay", type: "icon", icon: Coins, badgeAr: "عقود ذكية", badgeEn: "Smart Escrow", titleAr: "دفع آمن بعملة Pi", titleEn: "Secure Payment in Pi", subtitleAr: "صمّم غرفتك بمقاساتك الحقيقية وتابع مراحل التصنيع خطوة بخطوة", subtitleEn: "Design to exact dimensions & track production step-by-step" },
];

export function PromoBanner() {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [en, setEn] = useState(false);

  useEffect(() => {
    const t = setInterval(() => { setIdx((p) => (p + 1) % SLIDES.length); setEn(false); }, 8000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setEn((p) => !p), 4500);
    return () => clearTimeout(t);
  }, [idx, en]);

  const cur = SLIDES[idx];
  const IconComp = cur.icon;

  return (
    <section dir="rtl" onClick={() => router.push("/studio")} className="cursor-pointer relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_center,#3B2112_0%,#1F1008_65%,#120804_100%)] border-2 border-[#D4AF37]/50 shadow-2xl px-6 py-7 sm:px-10 sm:py-8">
      <style>{`
        @keyframes globeDamietta { 0% { opacity: 0; transform: scale(0.6) rotate(-35deg); } 20% { opacity: 1; transform: scale(1) rotate(0deg); } 70% { opacity: 1; transform: scale(1.3) rotate(10deg); } 100% { opacity: 0; transform: scale(2) rotate(18deg); visibility: hidden; } }
        @keyframes logoEmerge { 0% { opacity: 0; transform: perspective(800px) rotateY(-180deg) scale(0.25); } 60% { opacity: 1; transform: perspective(800px) rotateY(12deg) scale(1.06); } 100% { opacity: 1; transform: perspective(800px) rotateY(0deg) scale(1); } }
        @keyframes iconEmerge { 0% { opacity: 0; transform: perspective(800px) rotateY(-180deg) scale(0.55); } 100% { opacity: 1; transform: perspective(800px) rotateY(0deg) scale(1); } }
        @keyframes wingReveal { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
        .anim-globe { animation: globeDamietta 2.6s cubic-bezier(0.25, 1, 0.5, 1) forwards; }
        .anim-logo { opacity: 0; animation: logoEmerge 1.6s cubic-bezier(0.22, 1, 0.36, 1) 2.1s forwards; }
        .anim-icon { animation: iconEmerge 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .anim-wing-1 { opacity: 0; animation: wingReveal 0.7s ease-out 2.6s forwards; }
        .anim-wing-2 { opacity: 0; animation: wingReveal 0.5s ease-out 0.3s forwards; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="templeGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F5D77F" stopOpacity="0.28" /><stop offset="50%" stopColor="#D4AF37" stopOpacity="0.16" /><stop offset="100%" stopColor="#8C6218" stopOpacity="0.24" /></linearGradient>
            <pattern id="hieroglyphWall" width="200" height="170" patternUnits="userSpaceOnUse">
              <line x1="20" y1="0" x2="20" y2="170" stroke="#D4AF37" strokeOpacity="0.14" strokeWidth="1.5" />
              <line x1="100" y1="0" x2="100" y2="170" stroke="#D4AF37" strokeOpacity="0.14" strokeWidth="1.5" />
              <rect x="34" y="20" width="52" height="125" rx="26" fill="url(#templeGold)" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1.5" />
              <circle cx="60" cy="42" r="9" fill="#D4AF37" fillOpacity="0.25" />
              <ellipse cx="60" cy="70" rx="11" ry="14" fill="#D4AF37" fillOpacity="0.22" />
              <path d="M44 96 Q52 91 60 96 T76 96 M60 114 A6 8 0 1 1 59.9 114 M60 122 V136 M52 127 H68" stroke="#F5D77F" strokeOpacity="0.3" strokeWidth="1.7" fill="none" />
              <path d="M140 135 L122 85 L134 102 L140 70 L146 102 L158 85 L140 135 Z" fill="url(#templeGold)" />
              <path d="M124 45 Q140 25 156 45 Q140 60 124 45 Z" fill="url(#templeGold)" />
            </pattern>
            <radialGradient id="centerCalm" cx="50%" cy="50%" r="58%"><stop offset="0%" stopColor="#1A0D06" stopOpacity="0.88" /><stop offset="65%" stopColor="#1A0D06" stopOpacity="0.45" /><stop offset="100%" stopColor="#120804" stopOpacity="0.15" /></radialGradient>
          </defs>
          <rect width="1000" height="340" fill="url(#hieroglyphWall)" />
          <rect x="0" y="0" width="1000" height="12" fill="url(#templeGold)" />
          <rect x="0" y="328" width="1000" height="12" fill="url(#templeGold)" />
          <rect width="1000" height="340" fill="url(#centerCalm)" />
        </svg>
      </div>

      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[#D4AF37]/20 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-center">
        <div key={`right-${idx}-${en ? "en" : "ar"}`} className={`md:col-span-4 flex flex-col items-center md:items-start text-center md:text-right space-y-2 ${cur.type === "globe-logo" && !en ? "anim-wing-1" : "anim-wing-2"}`}>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[#F5D77F] text-xs font-bold">
            <Sparkles size={12} className="text-[#D4AF37]" />
            <span>{en ? cur.badgeEn : cur.badgeAr}</span>
          </span>
          <h2 translate="no" className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#F5D77F] leading-snug drop-shadow">{en ? cur.titleEn : cur.titleAr}</h2>
        </div>

        <div className="md:col-span-4 flex flex-col items-center justify-center space-y-3">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
            {cur.type === "globe-logo" && cur.image ? (
              <div key={`scene-${idx}`} className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-[#D4AF37]/75 bg-gradient-to-br from-[#1B3A4B] via-[#0F2430] to-[#24130B] shadow-[0_0_32px_rgba(212,175,55,0.5)] flex items-center justify-center anim-globe">
                  <svg viewBox="0 0 120 120" className="w-full h-full opacity-60">
                    <g stroke="#D4AF37" strokeWidth="0.9" fill="none"><circle cx="60" cy="60" r="56" /><ellipse cx="60" cy="60" rx="24" ry="56" /><ellipse cx="60" cy="60" rx="44" ry="56" /><line x1="4" y1="60" x2="116" y2="60" /><path d="M10 38 Q60 46 110 38 M10 82 Q60 74 110 82" /></g>
                    <path d="M56 36 L68 36 L70 50 L57 50 Z" fill="#D4AF37" fillOpacity="0.35" stroke="#F5D77F" strokeWidth="1" />
                  </svg>
                  <div className="absolute top-[30%] left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <span className="relative flex h-4 w-4"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5D77F] opacity-90" /><span className="relative inline-flex rounded-full h-4 w-4 bg-[#D4AF37] border border-white" /></span>
                    <span className="mt-1 inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-black/80 border border-[#D4AF37]/75 text-[10px] font-extrabold text-[#F5D77F] whitespace-nowrap"><MapPin size={10} className="text-[#D4AF37]" /><span>مصر • دمياط</span></span>
                  </div>
                </div>
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center anim-logo shadow-[0_10px_36px_rgba(212,175,55,0.6)] border-2 border-[#D4AF37] bg-[#24130B]">
                  <img src={cur.image} alt={cur.titleAr} className="w-full h-full object-contain scale-[1.06]" />
                </div>
              </div>
            ) : (
              IconComp && (
                <div key={`icon-${idx}`} className="w-full h-full rounded-full bg-[#D4AF37]/10 border-2 border-[#D4AF37]/60 flex items-center justify-center text-[#F5D77F] anim-icon shadow-[0_0_30px_rgba(212,175,55,0.35)]">
                  <IconComp size={56} />
                </div>
              )
            )}
          </div>
          <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button key={s.id} type="button" onClick={() => { setIdx(i); setEn(false); }} aria-label={s.titleAr} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-7 bg-[#D4AF37]" : "w-2 bg-white/30 hover:bg-white/60"}`} />
            ))}
          </div>
        </div>

        <div key={`left-${idx}-${en ? "en" : "ar"}`} className={`md:col-span-4 flex flex-col items-center md:items-end text-center md:text-left space-y-2 ${cur.type === "globe-logo" && !en ? "anim-wing-1" : "anim-wing-2"}`}>
          <p className="text-xs sm:text-sm text-[#E6DCD3]/95 leading-relaxed">{en ? cur.subtitleEn : cur.subtitleAr}</p>
          <span className="text-[11px] font-bold text-[#D4AF37]">
            {en ? "Tap to launch 3D Studio →" : "اضغط لفتح استوديو التصميم 3D ←"}
          </span>
        </div>
      </div>
    </section>
  );
}