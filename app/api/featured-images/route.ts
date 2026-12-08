import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const folderMap: Record<string, string[]> = {};

  if (fs.existsSync(imagesDir)) {
    const folders = fs.readdirSync(imagesDir);
    for (const folder of folders) {
      const fullPath = path.join(imagesDir, folder);
      if (fs.statSync(fullPath).isDirectory()) {
        const files = fs
          .readdirSync(fullPath)
          .filter((f) => /\.(jpg|jpeg|png|webp|gif)$/i.test(f));
        if (files.length > 0) {
          folderMap[folder] = files.map((f) => `/images/${folder}/${f}`);
        }
      }
    }
  }

  return NextResponse.json(folderMap);
}

