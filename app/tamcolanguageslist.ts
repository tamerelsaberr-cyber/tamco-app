export interface LanguageOption {
  code: string;
  label: string;
  dir: "rtl" | "ltr";
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "zh-CN", label: "简体中文", dir: "ltr" },
  { code: "zh-TW", label: "繁體中文", dir: "ltr" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
  { code: "de", label: "Deutsch", dir: "ltr" },
  { code: "it", label: "Italiano", dir: "ltr" },
  { code: "pt", label: "Português", dir: "ltr" },
  { code: "ru", label: "Русский", dir: "ltr" },
  { code: "ja", label: "日本語", dir: "ltr" },
  { code: "ko", label: "한국어", dir: "ltr" },
  { code: "tr", label: "Türkçe", dir: "ltr" },
  { code: "hi", label: "हिन्दी", dir: "ltr" },
  { code: "bn", label: "বাংলা", dir: "ltr" },
  { code: "ur", label: "اردو", dir: "rtl" },
  { code: "fa", label: "فارسی", dir: "rtl" },
  { code: "id", label: "Bahasa Indonesia", dir: "ltr" },
  { code: "ms", label: "Bahasa Melayu", dir: "ltr" },
  { code: "vi", label: "Tiếng Việt", dir: "ltr" },
  { code: "th", label: "ไทย", dir: "ltr" },
  { code: "tl", label: "Filipino", dir: "ltr" },
  { code: "nl", label: "Nederlands", dir: "ltr" },
  { code: "pl", label: "Polski", dir: "ltr" },
  { code: "uk", label: "Українська", dir: "ltr" },
  { code: "ro", label: "Română", dir: "ltr" },
  { code: "cs", label: "Čeština", dir: "ltr" },
  { code: "hu", label: "Magyar", dir: "ltr" },
  { code: "el", label: "Ελληνικά", dir: "ltr" },
  { code: "sv", label: "Svenska", dir: "ltr" },
  { code: "da", label: "Dansk", dir: "ltr" },
  { code: "no", label: "Norsk", dir: "ltr" },
  { code: "fi", label: "Suomi", dir: "ltr" },
  { code: "sw", label: "Kiswahili", dir: "ltr" },
];

const RTL_LANGS = new Set(["ar", "ur", "fa", "he"]);

export function getLangDirection(langCode?: string): "rtl" | "ltr" {
  if (!langCode) return "rtl";
  return RTL_LANGS.has(langCode) ? "rtl" : "ltr";
}

export function detectUserLanguage(): string {
  if (typeof window === "undefined") return "ar";

  const savedLang = localStorage.getItem("tamco_selected_lang");
  if (savedLang && SUPPORTED_LANGUAGES.some((l) => l.code === savedLang)) {
    return savedLang;
  }

  const browserLang = (navigator.language || "ar").trim();
  const exactMatch = SUPPORTED_LANGUAGES.find(
    (l) => l.code.toLowerCase() === browserLang.toLowerCase()
  );
  if (exactMatch) return exactMatch.code;

  const baseCode = (browserLang.split("-")[0] || "en").toLowerCase();
  if (baseCode === "zh") return "zh-CN";

  const baseMatch = SUPPORTED_LANGUAGES.find(
    (l) => l.code.toLowerCase().startsWith(baseCode)
  );
  return baseMatch ? baseMatch.code : "en";
}

