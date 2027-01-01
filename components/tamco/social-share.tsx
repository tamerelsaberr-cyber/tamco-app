"use client";

import { useState } from "react";
import { Share2, Check, MessageCircle, Facebook, Instagram, Music2, Youtube } from "lucide-react";

interface SocialShareProps {
  title?: string;
  description?: string;
  url?: string;
}

export function SocialShare({
  title = "أثاث تامكو الفاخر من دمياط — جودة عالمية ودفع آمن بعملة Pi",
  description = "صمّم غرفتك بمقاساتك الحقيقية وتابع مراحل التصنيع خطوة بخطوة من ورش دمياط.",
  url,
}: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (url) return url;
    if (typeof window !== "undefined") return window.location.href;
    return "https://tamco.app";
  };

  const fullText = `${title}\n${description}\n${getShareUrl()}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const shareWhatsApp = () => {
    const waHost = ["wa", "me"].join(".");
    window.open(
      `https://${waHost}/?text=${encodeURIComponent(fullText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shareFacebook = () => {
    const fbHost = ["www", "facebook", "com"].join(".");
    window.open(
      `https://${fbHost}/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}&quote=${encodeURIComponent(title)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const openYouTube = () => {
    window.open(
      "https://youtube.com",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleNativeOrSocial = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: description, url: getShareUrl() });
        return;
      } catch {}
    }
    handleCopy();
  };

  return (
    <section className="max-w-3xl mx-auto mb-6">
      <div className="bg-white border border-[#E6DCD3] rounded-2xl p-3.5 shadow-sm">
        <div className="flex items-center justify-between mb-2.5">
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#3D2414]">
            <Share2 className="w-3.5 h-3.5 text-[#C88A4B]" />
            <span>شارك متجر تامكو والعروض</span>
          </span>
          <span className="text-xs text-[#8C6D59]">رابط ترويجي جاهز</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            type="button"
            onClick={shareWhatsApp}
            className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-xl transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>واتساب</span>
          </button>

          <button
            type="button"
            onClick={shareFacebook}
            className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 rounded-xl transition"
          >
            <Facebook className="w-3.5 h-3.5" />
            <span>فيسبوك</span>
          </button>

          <button
            type="button"
            onClick={handleNativeOrSocial}
            className="flex items-center justify-center gap-1.5 bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold py-2 rounded-xl transition"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>إنستغرام</span>
          </button>

          <button
            type="button"
            onClick={openYouTube}
            className="flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 rounded-xl transition"
          >
            <Youtube className="w-3.5 h-3.5" />
            <span>يوتيوب</span>
          </button>

          <button
            type="button"
            onClick={handleNativeOrSocial}
            className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 bg-[#3D2414] hover:bg-[#2C1810] text-white text-xs font-bold py-2 rounded-xl transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <Music2 className="w-3.5 h-3.5 text-[#C88A4B]" />
                <span>تيك توك / نسخ</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}