import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const categorySlug = formData.get("category") as string | null;

    if (!file || !categorySlug) {
      return NextResponse.json(
        { error: "Missing file or category" },
        { status: 400 }
      );
    }

    const validCategory = TAMCO_CATEGORIES.find(
      (c) => c.slug === categorySlug
    );
    if (!validCategory) {
      return NextResponse.json(
        { error: "Invalid category" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const targetDir = path.join(
      process.cwd(),
      "public",
      "images",
      validCategory.folder
    );
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const ext = path.extname(file.name) || ".jpg";
    const uniqueFileName = `${validCategory.folder}-${Date.now()}${ext}`;
    const filePath = path.join(targetDir, uniqueFileName);

    fs.writeFileSync(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/images/${validCategory.folder}/${uniqueFileName}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}

