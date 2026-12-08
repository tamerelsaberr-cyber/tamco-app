import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, honeypot } = await request.json();

    if (honeypot) {
      return NextResponse.json({ error: "تم رفض الطلب (نشاط آلي)." }, { status: 403 });
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "صيغة البريد الإلكتروني غير صحيحة." }, { status: 400 });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    return NextResponse.json({
      success: true,
      devOtp: process.env.NODE_ENV !== "production" ? otpCode : undefined,
      hash: Buffer.from(`${email}:${otpCode}`).toString("base64"),
    });
  } catch {
    return NextResponse.json({ error: "خطأ في الخادم." }, { status: 500 });
  }
}