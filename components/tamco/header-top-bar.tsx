"use client";

import { useState, useEffect } from "react";
import { Clock, MapPin } from "lucide-react";
import { useTamcoLang } from "@/app/TamcoLanguageprovider";

export function HeaderTopBar() {
  const { lang: activeContextLang } = useTamcoLang();
  const texts = {
    locationBadge: activeContextLang === "ar" ? "القاهرة" : "Cairo",
  };
  const [liveTime, setLiveTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-1.5 shrink-0 text-xs">
      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
      <span dir="ltr" translate="no" suppressHydrationWarning className="font-mono font-bold text-[#F5D77F]">
        {liveTime || "12:00:00 AM"}
      </span>
      <span className="hidden sm:inline text-white/50 mx-1">|</span>
      <span className="hidden sm:inline-flex items-center gap-1 text-white/95 font-medium">
        <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
        <span>{texts.locationBadge}</span>
      </span>
    </div>
  );
}
