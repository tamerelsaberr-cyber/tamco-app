import { createClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";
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
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff,
  },
  "image/png": {
    extension: "png",
    matches: (bytes: Uint8Array) =>
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a,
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
  const configuredSecret = process.env.ADMIN_SECRET;
  const suppliedSecret = request.headers.get("x-admin-secret");

  if (!configuredSecret || configuredSecret.length < 32 || !suppliedSecret) {
    return false;
  }

  const expected = Buffer.from(configuredSecret, "utf8");
  const actual = Buffer.from(suppliedSecret, "utf8");

  return (
    expected.length === actual.length &&
    timingSafeEqual(expected, actual)
  );
}

function getSupabaseClient():
  | { client: ReturnType<typeof createClient>; error: null }
  | { client: null; error: string } {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceRoleKey) {
    return { client: null, error: "Image storage is not configured." };
  }

  return {
    client: createClient(url, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }),
    error: null,
  };
}

export async function HEAD(request: NextRequest): Promise<NextResponse> {
  if (!isAuthorized(request)) {
    return new NextResponse(null, { status: 401 });
  }

  return new NextResponse(null, { status: 204 });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const storage = getSupabaseClient();
  if (!storage.client) {
    return NextResponse.json({ error: storage.error }, { status: 503 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Request must be valid multipart form data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const categorySlug = formData.get("category");

  if (!(file instanceof File) || typeof categorySlug !== "string") {
    return NextResponse.json(
      { error: "A file and category are required." },
      { status: 400 }
    );
  }

  const category = TAMCO_CATEGORIES.find((item) => item.slug === categorySlug);
  if (!category) {
    return NextResponse.json({ error: "Invalid category." }, { status: 400 });
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Image size must be between 1 byte and 5 megabytes." },
      { status: 413 }
    );
  }

  const mimeType = file.type as AllowedImageMime;
  if (!(mimeType in ALLOWED_IMAGES)) {
    return NextResponse.json(
      { error: "Only JPEG, PNG, WebP, and GIF images are allowed." },
      { status: 415 }
    );
  }

  let bytes: Uint8Array;
  try {
    bytes = new Uint8Array(await file.arrayBuffer());
  } catch {
    return NextResponse.json({ error: "Could not read uploaded image." }, { status: 400 });
  }

  const imageConfig = ALLOWED_IMAGES[mimeType];
  if (!imageConfig.matches(bytes)) {
    return NextResponse.json(
      { error: "File content does not match its image MIME type." },
      { status: 415 }
    );
  }

  const fileName = `${crypto.randomUUID()}.${imageConfig.extension}`;
  const objectPath = `${category.folder}/${fileName}`;

  try {
    const { error } = await storage.client.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, bytes, {
        contentType: mimeType,
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) {
      console.error("Supabase image upload failed:", error.message);
      return NextResponse.json(
        { error: "Image storage upload failed." },
        { status: 502 }
      );
    }

    const { data } = storage.client.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(objectPath);

    return NextResponse.json(
      { success: true, url: data.publicUrl },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Image storage service is unavailable." },
      { status: 502 }
    );
  }
}