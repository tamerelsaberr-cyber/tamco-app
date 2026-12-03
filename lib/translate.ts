const cache = new Map<string, string>();

export async function translateText(text: string, targetLang: string="en", sourceLang: string="ar"): Promise<string> {
  if (!text || !text.trim()) return text;
  if (targetLang === sourceLang) return text;

  const key = `${sourceLang}-${targetLang}-${text}`;
  if (cache.has(key)) return cache.get(key)!;

  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`
    );
    const data = await res.json();
    const translated = data?.responseData?.translatedText || text;
    cache.set(key, translated);
    return translated;
  } catch {
    return text;
  }
}

export default translateText;
