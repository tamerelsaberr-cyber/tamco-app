import { NextRequest, NextResponse } from "next/server";

function normalizeLangCode(code: string): string {
  const clean = code.trim();
  if (clean.toLowerCase() === "zh-cn" || clean.toLowerCase() === "zh") return "zh-CN";
  if (clean.toLowerCase() === "zh-tw") return "zh-TW";
  if (clean.includes("-")) {
    return clean.split("-")[0].toLowerCase();
  }
  return clean.toLowerCase();
}

export async function POST(req: NextRequest) {
  try {
    const { text, targetLang, sourceLang = "ar" } = await req.json();

    if (!text || !targetLang) {
      return NextResponse.json({ translatedText: text || "" });
    }

    const src = sourceLang === "auto" ? "ar" : normalizeLangCode(sourceLang);
    const target = normalizeLangCode(targetLang);

    if (src === target) {
      return NextResponse.json({ translatedText: text });
    }

    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=${encodeURIComponent(src)}|${encodeURIComponent(target)}`;

      const mRes = await fetch(mUrl, {
        headers: { "User-Agent": "Mozilla/5.0" },
        cache: "no-store",
      });

      if (mRes.ok) {
        const mData = await mRes.json();
        const mText = mData?.responseData?.translatedText;
        if (
          mText &&
          typeof mText === "string" &&
          !mText.includes("INVALID LANGUAGE PAIR") &&
          !mText.includes("MYMEMORY WARNING") &&
          mText.trim() !== text.trim()
        ) {
          return NextResponse.json({ translatedText: mText });
        }
      }
    } catch {}

    const lingvaMirrors = [
      "https://lingva.ml",
      "https://thedaviddelta.com",
    ];

    for (const host of lingvaMirrors) {
      try {
        const lUrl = `${host}/api/v1/${encodeURIComponent(
          src
        )}/${encodeURIComponent(target)}/${encodeURIComponent(text)}`;

        const lRes = await fetch(lUrl, { cache: "no-store" });
        if (lRes.ok) {
          const lData = await lRes.json();
          if (lData?.translation && lData.translation.trim() !== text.trim()) {
            return NextResponse.json({ translatedText: lData.translation });
          }
        }
      } catch {}
    }

    return NextResponse.json({ translatedText: text });
  } catch {
    return NextResponse.json({ translatedText: "" }, { status: 200 });
  }
}

