import { NextResponse } from "next/server";

const ENV_MAP: Record<string, string> = {
  products: process.env.ADMIN_PASS_PRODUCTS || "Prod@2026",
  orders: process.env.ADMIN_PASS_ORDERS || "Acc@2026",
  studio_cnc: process.env.ADMIN_PASS_CNC || "Cnc@2026",
  workshop_shipping: process.env.ADMIN_PASS_WORK || "Work@2026",
  contracts: process.env.ADMIN_PASS_CONTRACTS || "Cont@2026",
  ads_support: process.env.ADMIN_PASS_ADS || "Ads@2026",
};

const MAX_ATTEMPTS = 4;
const LOCK_DURATION_MS = 5 * 60 * 1000;
const attemptStore = new Map<string, { count: number; lockUntil: number }>();

async function notifyOwner(message: string) {
  const phone = process.env.ADMIN_WHATSAPP_PHONE?.replace("+", "");
  const apiKey = process.env.ADMIN_WHATSAPP_APIKEY;
  if (!phone || !apiKey || apiKey === "123456") return;

  try {
    const url = `https://callmebot.com{encodeURIComponent(
      phone
    )}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(apiKey)}`;
    await fetch(url, { cache: "no-store" });
  } catch (err) {
    console.error("WhatsApp alert failed:", err);
  }
}

export async function POST(req: Request) {
  const { section, pass, staffName } = await req.json().catch(() => ({}));

  if (!section || !pass || !staffName?.trim()) {
    return NextResponse.json({ error: "أدخل الاسم وكلمة المرور." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for") || "local-admin";
  const key = `${ip}:${section}`;
  const now = Date.now();
  const timeStr = new Date().toLocaleString("ar-EG", { timeZone: "Africa/Cairo" });
  const record = attemptStore.get(key) || { count: 0, lockUntil: 0 };

  if (record.lockUntil > 0) {
    if (now <= record.lockUntil) {
      const remainingSec = Math.ceil((record.lockUntil - now) / 1000);
      const mins = Math.floor(remainingSec / 60);
      const secs = remainingSec % 60;
      return NextResponse.json(
        { error: `تم القفل الأمني لمدة 5 دقائق بعد 4 محاولات خاطئة. انتظر (${mins} د و ${secs} ث).` },
        { status: 429 }
      );
    }
    record.count = 0;
    record.lockUntil = 0;
    attemptStore.set(key, record);
  }

  const masterPass = process.env.ADMIN_SECRET || "TamcoMain2026";
  const staffGatePass = process.env.ADMIN_STAFF_GATE || "TamcoStaff2026";
  const sectionPass = ENV_MAP[section];

  // 1. دخول المدير العام: يفتح كل الأقسام فوراً بدون إرسال تنبيهات له
  if (pass === masterPass) {
    attemptStore.delete(key);
    return NextResponse.json({ ok: true, isSuperAdmin: true, role: "المدير العام" });
  }

  // 2. دخول الموظف للبوابة العامة (الأقسام تظل مقفلة)
  if (section === "gate" && pass === staffGatePass) {
    attemptStore.delete(key);
    return NextResponse.json({ ok: true, isSuperAdmin: false, role: "بوابة الموظفين" });
  }

  // 3. دخول موظف لقسم محدد + إرسال تنبيه للمدير العام
  if (sectionPass && pass === sectionPass) {
    attemptStore.delete(key);
    const roleName = `مسؤول قسم (${section})`;
    await notifyOwner(
      `✅ دخول موظف - TAMCO\nالموظف: ${staffName.trim()}\nالقسم: ${section}\nالوقت: ${timeStr}`
    );
    return NextResponse.json({ ok: true, isSuperAdmin: false, role: roleName });
  }

  // 4. محاولة خاطئة + قفل 5 دقائق عند الرابعة + إنذار للمدير العام
  record.count += 1;
  if (record.count >= MAX_ATTEMPTS) {
    record.lockUntil = now + LOCK_DURATION_MS;
    attemptStore.set(key, record);
    await notifyOwner(
      `🚨 تنبيه اختراق - TAMCO\nتم حظر محاولة دخول لمدة 5 دقائق بعد 4 محاولات خاطئة!\nالاسم: ${staffName.trim()}\nالقسم: ${section}\nالوقت: ${timeStr}`
    );
    return NextResponse.json(
      { error: "تم تفعيل الحظر الأمني لمدة 5 دقائق بعد 4 محاولات خاطئة وإبلاغ المدير." },
      { status: 429 }
    );
  }

  attemptStore.set(key, record);
  return NextResponse.json(
    { error: `كلمة المرور غير صحيحة. متبقي (${MAX_ATTEMPTS - record.count}) محاولات.` },
    { status: 401 }
  );
}