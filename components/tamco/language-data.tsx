"use client";

import React from "react";

export interface LanguageItem {
  code: string;
  label: string;
  country: string;
  dir: "rtl" | "ltr";
}

export const LANGUAGES: LanguageItem[] = [
  { code: "ar", label: "العربية", country: "eg", dir: "rtl" },
  { code: "zh-CN", label: "简体中文 (Chinese)", country: "cn", dir: "ltr" },
  { code: "zh-TW", label: "繁體中文 (Taiwan)", country: "cn", dir: "ltr" },
  { code: "en", label: "English", country: "us", dir: "ltr" },
  { code: "fr", label: "Français", country: "fr", dir: "ltr" },
  { code: "es", label: "Español", country: "es", dir: "ltr" },
  { code: "de", label: "Deutsch", country: "de", dir: "ltr" },
  { code: "ru", label: "Русский", country: "ru", dir: "ltr" },
  { code: "tr", label: "Türkçe", country: "tr", dir: "ltr" },
  { code: "it", label: "Italiano", country: "it", dir: "ltr" },
  { code: "pt", label: "Português", country: "pt", dir: "ltr" },
  { code: "ja", label: "日本語", country: "jp", dir: "ltr" },
  { code: "ko", label: "한국어", country: "kr", dir: "ltr" },
  { code: "hi", label: "हिन्दी (Hindi)", country: "in", dir: "ltr" },
  { code: "ur", label: "اردو (Urdu)", country: "pk", dir: "rtl" },
  { code: "fa", label: "فارسی (Persian)", country: "ir", dir: "rtl" },
  { code: "id", label: "Bahasa Indonesia", country: "id", dir: "ltr" },
  { code: "ms", label: "Bahasa Melayu", country: "id", dir: "ltr" },
  { code: "vi", label: "Tiếng Việt", country: "vn", dir: "ltr" },
  { code: "th", label: "ไทย (Thai)", country: "th", dir: "ltr" },
  { code: "nl", label: "Nederlands", country: "nl", dir: "ltr" },
  { code: "pl", label: "Polski", country: "pl", dir: "ltr" },
  { code: "uk", label: "Українська", country: "ua", dir: "ltr" },
  { code: "sv", label: "Svenska", country: "se", dir: "ltr" },
  { code: "el", label: "Ελληνικά", country: "gr", dir: "ltr" },
  { code: "ro", label: "Română", country: "ro", dir: "ltr" },
  { code: "hu", label: "Magyar", country: "hu", dir: "ltr" },
  { code: "cs", label: "Čeština", country: "cz", dir: "ltr" },
  { code: "da", label: "Dansk", country: "dk", dir: "ltr" },
  { code: "fi", label: "Suomi", country: "fi", dir: "ltr" },
  { code: "no", label: "Norsk", country: "no", dir: "ltr" },
  { code: "bn", label: "বাংলা (Bengali)", country: "bd", dir: "ltr" },
  { code: "tl", label: "Filipino", country: "ph", dir: "ltr" },
  { code: "sw", label: "Kiswahili", country: "ke", dir: "ltr" },
];

export function FlagIcon({ country }: { country: string }) {
  switch (country) {
    case "eg":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="8" y="0" fill="#CE1126" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#000000" />
          <circle cx="18" cy="12" r="2.2" fill="#C09300" />
        </svg>
      );
    case "cn":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="24" fill="#DE2910" />
          <polygon points="6,3 7.2,6.5 10.8,6.5 7.9,8.6 9,12 6,9.9 3,12 4.1,8.6 1.2,6.5 4.8,6.5" fill="#FFDE00" />
          <circle cx="13" cy="3.5" r="1" fill="#FFDE00" />
          <circle cx="15" cy="6" r="1" fill="#FFDE00" />
          <circle cx="15" cy="9.5" r="1" fill="#FFDE00" />
          <circle cx="13" cy="12" r="1" fill="#FFDE00" />
        </svg>
      );
    case "us":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="24" fill="#B22234" />
          <rect width="36" height="3.4" y="3.4" fill="#FFFFFF" />
          <rect width="36" height="3.4" y="10.2" fill="#FFFFFF" />
          <rect width="36" height="3.4" y="17" fill="#FFFFFF" />
          <rect width="16" height="13.6" fill="#3C3B6E" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="12" height="24" x="0" fill="#002395" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#ED2939" />
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="6" y="0" fill="#AA151B" />
          <rect width="36" height="12" y="6" fill="#F1BF00" />
          <rect width="36" height="6" y="18" fill="#AA151B" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="8" y="0" fill="#000000" />
          <rect width="36" height="8" y="8" fill="#DD0000" />
          <rect width="36" height="8" y="16" fill="#FFCE00" />
        </svg>
      );
    case "ru":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="8" y="0" fill="#FFFFFF" />
          <rect width="36" height="8" y="8" fill="#0039A6" />
          <rect width="36" height="8" y="16" fill="#D52B1E" />
        </svg>
      );
    case "tr":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="24" fill="#E30A17" />
          <circle cx="14" cy="12" r="5.5" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="4.4" fill="#E30A17" />
          <polygon points="21,12 24,13 22.2,10.5 22.2,13.5 24,11" fill="#FFFFFF" />
        </svg>
      );
    case "it":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="12" height="24" x="0" fill="#009246" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#CE2B37" />
        </svg>
      );
    case "jp":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
    case "kr":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="5.5" fill="#CD2E3A" />
          <path d="M12.5,12 A5.5,5.5 0 0,0 23.5,12 A2.75,2.75 0 0,0 18,12 A2.75,2.75 0 0,1 12.5,12 Z" fill="#0047A0" />
        </svg>
      );
    case "in":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="8" y="0" fill="#FF9933" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#138808" />
          <circle cx="18" cy="12" r="2.5" fill="#000080" />
        </svg>
      );
    case "pk":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="9" height="24" x="0" fill="#FFFFFF" />
          <rect width="27" height="24" x="9" fill="#01411C" />
          <circle cx="22" cy="12" r="5" fill="#FFFFFF" />
          <circle cx="23.5" cy="11" r="4" fill="#01411C" />
        </svg>
      );
    case "ir":
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="8" y="0" fill="#239F40" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#DA0000" />
          <circle cx="18" cy="12" r="2" fill="#DA0000" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" className="w-5 h-3.5 rounded-xs shrink-0 border border-black/15">
          <rect width="36" height="24" fill="#1E3A8A" />
          <circle cx="18" cy="12" r="6" fill="#38BDF8" />
        </svg>
      );
  }
}
