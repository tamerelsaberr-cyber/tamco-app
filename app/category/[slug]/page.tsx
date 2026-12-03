import fs from "fs";
import path from "path";
import Link from "next/link";
import { TamcoGalleryBanner } from "@/components/tamco/tamco-gallery-banner";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

const FOLDER_ALIASES: Record<string, string> = {
  "living-rooms": "living",
  "living-room": "living",
  living: "living",
  "office-furniture": "office",
  "custom-manufacturing": "manufacturing",
  "full-sets": "home-furniture",
  offers: "living",
  services: "paints",
  dining: "dining-rooms",
};

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolvedSlug = FOLDER_ALIASES[slug] || slug;
  const categoryInfo = TAMCO_CATEGORIES.find((c) => c.slug === resolvedSlug);
  const folderName = categoryInfo ? categoryInfo.folder : resolvedSlug;
  const folderPath = path.join(process.cwd(), "public", "images", folderName);

  let products: { image: string; code: string }[] = [];

  if (fs.existsSync(folderPath)) {
    const files = fs.readdirSync(folderPath);
    const uniqueFiles = Array.from(
      new Set(files.filter((f) => /\.(jpg|jpeg|png|webp|gif)$/i.test(f)))
    );
    products = uniqueFiles.map((file, idx) => ({
      image: `/images/${folderName}/${file}`,
      code: `TM-${folderName.toUpperCase()}-${String(idx + 1).padStart(3, "0")}`,
    }));
  }

  const title = categoryInfo ? categoryInfo.labelAr : resolvedSlug;
  const desc = categoryInfo
    ? categoryInfo.descriptionAr
    : "\u0645\u0646\u062a\u062c\u0627\u062a TAMCO \u0644\u0644\u0623\u062b\u0627\u062b";

 return (
    <main
      style={{
        padding: "10px 20px",
        maxWidth: 1100,
        margin: "0 auto",
        direction: "rtl",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "relative",
          textAlign: "center",
          marginBottom: 12,
          paddingBottom: 8,
          borderBottom: "1px solid #eadfd8",
        }}
      >
        <Link
          href="/"
          style={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            background: "#3D2414",
            color: "#fff",
            padding: "6px 14px",
            borderRadius: 8,
            textDecoration: "none",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {"\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0631\u0626\u064a\u0633\u064a\u0629"}
        </Link>

        <h1
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: "#7a3f1d",
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            color: "#5c3a21",
            fontSize: 16,
            fontWeight: 600,
            margin: "4px 0 0 0",
          }}
        >
          {desc}
        </p>
      </div>

    
      <TamcoGalleryBanner />
      {products.length === 0 ? (
        <div
          style={{
            marginTop: 24,
            padding: 24,
            border: "1px dashed #ccc",
            borderRadius: 12,
            textAlign: "center",
          }}
        >
          {`\u0644\u0627 \u062a\u0648\u062c\u062f \u0635\u0648\u0631 \u062d\u0627\u0644\u064a\u0627\u064b \u0641\u064a \u0642\u0633\u0645 ${title} - \u062a\u0623\u0643\u062f \u0645\u0646 \u0648\u062c\u0648\u062f \u0627\u0644\u0635\u0648\u0631 \u0641\u064a public/images/${folderName}`}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
            marginTop: 24,
          }}
        >
          {products.map((p) => (
            <div
              key={p.image}
              style={{
                border: "1px solid #eee",
                borderRadius: 16,
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <img
                src={p.image}
                alt={p.code}
                style={{ width: "100%", height: 220, objectFit: "cover" }}
                loading="lazy"
              />
              <div style={{ padding: 16 }}>
                <h3 style={{ margin: "0 0 6px 0", color: "#3D2414" }}>{p.code}</h3>
                <p style={{ color: "#666", fontSize: 13, margin: "0 0 10px 0" }}>
                  {"\u062a\u0635\u0645\u064a\u0645 TAMCO - \u062e\u0627\u0645\u0627\u062a \u0639\u0627\u0644\u064a\u0629 \u0627\u0644\u062c\u0648\u062f\u0629"}
                </p>
                <p style={{ fontWeight: 800, color: "#0a7a42", margin: "0 0 12px 0" }}>
                  {"\u0627\u0633\u0623\u0644 \u0639\u0644\u0649 \u0627\u0644\u0633\u0639\u0631"}
                </p>
                <a
                  href={"https://wa.me/201002983878?text" + p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: "#25D366",
                    color: "#fff",
                    padding: 10,
                    borderRadius: 10,
                    textDecoration: "none",
                    fontWeight: 700,
                  }}
                >
                  {"\u0627\u0637\u0644\u0628 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628"}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}