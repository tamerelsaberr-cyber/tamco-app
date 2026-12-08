import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getCategoryImages } from "@/lib/gallery";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ category: string }> }
) {
  const { category } = await params;
  const imgDir = path.join(process.cwd(), "public", "images", category);
  let allFiles: string[] = [];

  try {
    if (fs.existsSync(imgDir)) {
      allFiles = fs
        .readdirSync(imgDir)
        .filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f))
        .map((f) => `/images/${category}/${f}`);
    }
  } catch {
    allFiles = [];
  }

  const images = getCategoryImages(category, allFiles);
  return NextResponse.json(images);
}