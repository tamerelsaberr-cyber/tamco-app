import { createClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const STORAGE_BUCKET = "tamco-images";

const ALLOWED_IMAGES = {
  "image/jpeg": {
    extension: "jpg",
    matches: (bytes: Uint8Array) =>
      bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  },
  "image/png": {
    extension: "png",
    matches: (bytes: Uint8Array) =>
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47,
  },
  "image/webp": {
    extension: "webp",
    matches: (bytes: Uint8Array) =>
      bytes.length >= 12 &&
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP",
  },
  "image/gif": {
    extension: "gif",
    matches: (bytes: Uint8Array) => {
      if (bytes.length < 6) return false;
      const signature = String.fromCharCode(...bytes.slice(0, 6));
      return signature === "GIF87a" || signature === "GIF89a";
    },
  },
} as const;

type AllowedImageMime = keyof typeof ALLOWED_IMAGES;

function isAuthorized(request: NextRequest): boolean {
  const configuredSecret = (process.env.ADMIN_SECRET || "").trim();
  const suppliedSecret = (request.headers.get("x-admin-secret") || "").trim();

  if (!suppliedSecret) return false;
  if (!configuredSecret) return process.env.NODE_ENV !== "production";

  const expected = Buffer.from(configuredSecret, "utf8");
  const actual = Buffer.from(suppliedSecret, "utf8");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "غير مصرح: رمز المدير غير متطابق." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "بيانات النموذج غير صالحة." }, { status: 400 });
  }

  const file = formData.get("file");
  const categorySlug = formData.get("category");

  if (!(file instanceof File) || typeof categorySlug !== "string") {
    return NextResponse.json({ error: "يرجى إرفاق صورة وتحديد القسم." }, { status: 400 });
  }

  const category = TAMCO_CATEGORIES.find((item) => item.slug === categorySlug);
  const folderName = category ? category.folder : categorySlug;

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json({ error: "حجم الصورة يجب ألا يتجاوز 5 ميجابايت." }, { status: 413 });
  }

  const mimeType = file.type as AllowedImageMime;
  if (!(mimeType in ALLOWED_IMAGES)) {
    return NextResponse.json({ error: "يُسمح بصيغ JPG, PNG, WebP, GIF فقط." }, { status: 415 });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const imageConfig = ALLOWED_IMAGES[mimeType];
  if (!imageConfig.matches(bytes)) {
    return NextResponse.json({ error: "محتوى الملف لا يطابق صيغة الصورة." }, { status: 415 });
  }

  const fileName = `${crypto.randomUUID()}.${imageConfig.extension}`;

  // 1. الحفظ المحلي في public/images لضمان الظهور الفوري في الأدمن والمتجر
  try {
    const targetDir = path.join(process.cwd(), "public", "images", folderName);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(path.join(targetDir, fileName), bytes);
  } catch (err) {
    console.error("Local save warning:", err);
  }

  // 2. الرفع السحابي إلى Supabase إذا كان مفعلاً
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (url && serviceRoleKey) {
    try {
      const supabase = createClient(url, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(`${folderName}/${fileName}`, bytes, { contentType: mimeType, upsert: false });
    } catch (err) {
      console.error("Supabase upload warning:", err);
    }
  }

  return NextResponse.json(
    { success: true, url: `/images/${folderName}/${fileName}` },
    { status: 201 }
  );
}