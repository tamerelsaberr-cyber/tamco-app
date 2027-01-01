export interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  lang: string;
}

export type LangCode = "ar-EG" | "en-US" | "zh-CN" | "fr-FR" | "de-DE" | "es-ES";

export const ASSISTANT_LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "ar-EG", label: "العربية" },
  { code: "en-US", label: "English" },
  { code: "zh-CN", label: "中文" },
  { code: "fr-FR", label: "Français" },
  { code: "de-DE", label: "Deutsch" },
  { code: "es-ES", label: "Español" },
];

export function detectLanguage(text: string, fallback: LangCode): LangCode {
  if (/[\u0600-\u06FF]/.test(text)) return "ar-EG";
  if (/[\u4E00-\u9FFF]/.test(text)) return "zh-CN";
  const lower = text.toLowerCase();
  if (/\b(bonjour|merci|chambre|bois|prix|salon|meuble)\b/.test(lower)) return "fr-FR";
  if (/\b(hallo|danke|zimmer|holz|preis|mobel|möbel)\b/.test(lower)) return "de-DE";
  if (/\b(hola|gracias|habitacion|madera|precio|mueble)\b/.test(lower)) return "es-ES";
  if (/[a-zA-Z]/.test(text)) return "en-US";
  return fallback;
}

export function generateMultilingualReply(input: string, lang: LangCode): string {
  const q = input.toLowerCase();
  const isRoom = /size|room|layout|4x5|dimension|chambre|zimmer|habitacion|مقاس|غرف|متر|توزيع/.test(q);
  const isWorkshop = /workshop|damietta|specs|fabric|craft|atelier|werkstatt|taller|ورشة|دمياط|مواصفات/.test(q);
  const isWood = /wood|beech|oak|material|bois|holz|madera|خشب|زان|قماش/.test(q);

  if (lang === "ar-EG") {
    if (isRoom) return "لغرفة بمساحة متوسطة: ننصح بكنبة ثلاثية 220 سم + كنبة ثنائية 160 سم + فوتيه، مع ترك ممر حركة 80 سم. ارفع صورة الغرفة في الاستوديو للتوزيع الدقيق.";
    if (isWorkshop) return "مواصفات تامكو دمياط: شاسيه خشب زان أحمر مبخر 4 سم، إسفنج عالي الكثافة 40، ودهان مقاوم للخدش مع ضمان 10 سنوات.";
    if (isWood) return "الخشب الزان الأحمر هو الأقوى للقوائم والصالونات، بينما الكونتر الطبيعي مثالي للدواليب والمسطحات الكبيرة.";
    return "أهلاً بك في مساعد تامكو الذكي! اكتب أو تحدث بمقاس غرفتك أو طلبك وسأجهز لك التصميم والمواصفات فوراً.";
  }

  if (lang === "zh-CN") {
    return "欢迎使用 TAMCO 智能助手！请输入或说出您的房间尺寸与家具需求，我们将为您提供来自达米埃塔工艺的定制方案与 10 年质保。";
  }

  if (lang === "fr-FR") {
    return isRoom
      ? "Pour un salon moyen : canape 3 places (220 cm) + 2 places (160 cm) + 1 fauteuil, avec 80 cm de passage."
      : "Bienvenue chez TAMCO AI ! Indiquez les dimensions de votre piece pour obtenir une recommandation sur mesure.";
  }

  if (lang === "de-DE") {
    return isRoom
      ? "Fuer ein mittelgrosses Zimmer empfehlen wir ein 3-Sitzer-Sofa (220 cm) + 2-Sitzer (160 cm) + 1 Sessel mit 80 cm Durchgang."
      : "Willkommen beim TAMCO AI Assistenten! Nennen Sie uns Ihre Raumgroesse oder Ihr Wunschmoebel aus Damietta.";
  }

  if (lang === "es-ES") {
    return isRoom
      ? "Para una sala mediana recomendamos un sofa de 3 plazas (220 cm) + 2 plazas (160 cm) + 1 sillon, dejando 80 cm de paso."
      : "Bienvenido al Asistente TAMCO AI! Escriba o hable sobre las medidas de su habitacion o el mueble deseado.";
  }

  if (isRoom) return "For a medium room (4x5m): We recommend a 3-seater sofa (220cm) + 2-seater sofa (160cm) + 1 armchair, leaving 80cm walkway.";
  if (isWorkshop) return "Damietta Craft Specs: Kiln-dried 4cm solid red beech frame, 40-density foam, scratch-resistant finish, and 10-year warranty.";
  if (isWood) return "Solid red beech wood provides unmatched strength for frames, while marine-grade plywood prevents warping on large wardrobes.";
  return "Welcome to TAMCO AI Assistant! Type or speak in any language about your room dimensions or custom Damietta furniture needs.";
}

export function speakAssistantText(text: string, lang: LangCode, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const prefix = lang.split("-").at(0) || "en";
    const matched =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix.toLowerCase()));

    if (matched) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = matched;
      utterance.lang = matched.lang;
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
      return;
    }
  }

  try {
    const ttsLang = lang === "zh-CN" ? "zh-CN" : lang.split("-").at(0) || "en";
    const host = ["translate", "googleapis", "com"].join(".");
    const url = `https://${host}/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
      ttsLang
    )}&q=${encodeURIComponent(text.slice(0, 180))}`;
    const audio = new Audio(url);
    audio.play().catch(() => {});
  } catch {}
}
// === ضوابط البند 5.1: منع التسعير المخصص والمحاسبة + التحويل الآلي للإدارة ===
export interface AssistantGuardResult {
  reply: string;
  routedTo?: "الإدارة العامة" | "قسم التصميم 3D" | "المبيعات والمعارض";
  blockedFinancial: boolean;
}

const RESTRICTED_TERMS = [
  "احسب", "حساب", "سعر مخصص", "تسعير", "تكلفة تصنيع",
  "عمولة", "نسبة", "صافي الربح", "محاسبة", "بكام تفصيل", "مقايسة"
];

export function enforceTamcoAssistantPolicy(
  userQuery: string,
  visibleCatalogPrices: Record<string, string> = {}
): AssistantGuardResult {
  const q = userQuery.trim();

  // 1. منع المحاسبة المالية أو تسعير الشغل المخصص وتحويله فوراً للإدارة
  if (RESTRICTED_TERMS.some((term) => q.includes(term))) {
    return {
      blockedFinancial: true,
      routedTo: "الإدارة العامة",
      reply:
        "عذراً، غير مصرح للمساعد الذكي بإجراء أي محاسبة مالية أو تسعير أعمال مخصصة. تم تحويل طلبك آلياً إلى (الإدارة العامة) لمراجعته والرد عليك.",
    };
  }

  // 2. التحويل الآلي لقسم التصميم عند طلب مقاسات أو 3D
  if (q.includes("تصميم") || q.includes("3D") || q.includes("مقاس")) {
    return {
      blockedFinancial: false,
      routedTo: "قسم التصميم 3D",
      reply: "تم تحويل طلبك آلياً إلى (قسم التصميم 3D) لتنفيذ المهمة الفنية المطلوبة.",
    };
  }

  // 3. الاقتصار على الأسعار الظاهرة للمنتجات المعروضة فقط
  const foundItem = Object.keys(visibleCatalogPrices).find((item) => q.includes(item));
  if (foundItem) {
    return {
      blockedFinancial: false,
      reply: `السعر الظاهر للمنتج المعروض (${foundItem}): ${visibleCatalogPrices[foundItem]}.`,
    };
  }

  return {
    blockedFinancial: false,
    reply: "يرجى تحديد اسم المنتج المعروض لمعرفة سعره المعلن، أو كتابة المهمة المطلوبة لتحويلك للقسم المختص.",
  };
}