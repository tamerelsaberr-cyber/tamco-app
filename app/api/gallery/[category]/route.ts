import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ category: string }> }
) {
  const { category } = await params;
  const catInfo = TAMCO_CATEGORIES.find((c) => c.slug === category);
  const folderName = catInfo ? catInfo.folder : category;
  const imgDir = path.join(process.cwd(), "public", "images", folderName);
  let allFiles: string[] = [];

  try {
    if (fs.existsSync(imgDir)) {
      allFiles = fs
        .readdirSync(imgDir)
        .filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f))
        .map((f) => `/images/${folderName}/${f}`);
    }
  } catch {
    allFiles = [];
  }

  return NextResponse.json(allFiles);
}