"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [priceAfter, setPriceAfter] = useState("");
  const [category, setCategory] = useState("");
  const [specs, setSpecs] = useState("");
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [uploadCategory, setUploadCategory] = useState(TAMCO_CATEGORIES[0]?.slug || "bedrooms");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadedPath, setUploadedPath] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tamco-products");
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tamco-products", JSON.stringify(products));
  }, [products]);

  const handleDirectFolderUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      setUploadStatus("\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0635\u0648\u0631\u0629 \u0623\u0648\u0644\u0627\u064b.");
      return;
    }

    setUploadStatus("\u062c\u0627\u0631\u064a \u0631\u0641\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 \u0625\u0644\u0649 \u0645\u062c\u0644\u062f \u0627\u0644\u0642\u0633\u0645...");
    const formData = new FormData();
    formData.append("file", uploadFile);
    formData.append("category", uploadCategory);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUploadStatus("\u062a\u0645 \u062d\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0646\u062c\u0627\u062d \u0641\u064a \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0645\u062d\u062f\u062f!");
        setUploadedPath(data.url);
        setUploadFile(null);
      } else {
        setUploadStatus("\u062a\u0639\u0630\u0631 \u0627\u0644\u0631\u0641\u0639\u060c \u062a\u0623\u0643\u062f \u0645\u0646 \u0635\u0644\u0627\u062d\u064a\u0627\u062a \u0627\u0644\u0645\u062c\u0644\u062f.");
      }
    } catch {
      setUploadStatus("\u062d\u062f\u062b \u062e\u0637\u0623 \u0623\u062b\u0646\u0627\u0621 \u0627\u0644\u0627\u062a\u0635\u0627\u0644.");
    }
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImg = (i: number) => {
    setImagePreviews((prev) => prev.filter((_, idx) => idx !== i));
  };

  const handleAdd = () => {
    if (!name || !price) {
      alert("\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062a\u062c \u0648\u0627\u0644\u0633\u0639\u0631.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
      priceAfter,
      category,
      specs,
      image: imagePreviews,
    };

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = newProduct;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, newProduct]);
    }

    setName("");
    setPrice("");
    setPriceAfter("");
    setCategory("");
    setSpecs("");
    setImagePreviews([]);
  };

  const handleEdit = (i: number) => {
    const p = products[i];
    setName(p.name || "");
    setPrice(p.price || "");
    setPriceAfter(p.priceAfter || "");
    setCategory(p.category || "");
    setSpecs(p.specs || "");
    setImagePreviews(p.image || p.images || []);
    setEditIndex(i);
  };

  const handleDelete = (i: number) => {
    setProducts(products.filter((_, idx) => idx !== i));
  };

  const inp = { width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #d5c7be", marginBottom: "10px" };

  return (
    <div dir="rtl" style={{ backgroundColor: "#fcfaf8", minHeight: "100vh", padding: "24px 16px", fontFamily: "sans-serif", color: "#2d241e" }}>
      <div style={{ maxWidth: "850px", margin: "0 auto", backgroundColor: "#ffffff", padding: "24px", borderRadius: "14px", border: "1px solid #eadfd8" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1 style={{ margin: 0, fontSize: "20px", color: "#5c3d2e" }}>
            {"\u0644\u0648\u062d\u0629 \u0625\u062f\u0627\u0631\u0629 \u062a\u0627\u0645\u0643\u0648 \u0644\u0644\u0623\u062b\u0627\u062b"}
          </h1>
          <Link href="/" style={{ backgroundColor: "#065439", color: "#fff", padding: "8px 14px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", fontWeight: "bold" }}>
            {"\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0645\u062a\u062c\u0631"}
          </Link>
        </div>

        {/* Section 1: Direct Gallery Folder Upload */}
        <form onSubmit={handleDirectFolderUpload} style={{ backgroundColor: "#faf7f4", padding: "16px", borderRadius: "12px", border: "1px solid #e6dcd3", marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 12px 0", fontSize: "16px", color: "#3d2414" }}>
            {"1. \u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0625\u0644\u0649 \u062c\u0627\u0644\u064a\u0631\u064a \u0627\u0644\u0642\u0633\u0645 (\u0628\u062f\u0648\u0646 \u062a\u062f\u0627\u062e\u0644)"}
          </h2>

          <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", marginBottom: "6px" }}>
            {"\u0627\u062e\u062a\u0631 \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u0647\u062f\u0641:"}
          </label>
          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            style={{ ...inp, backgroundColor: "#fff" }}
          >
            {TAMCO_CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.labelAr} (public/images/{cat.folder})
              </option>
            ))}
          </select>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
            style={{ marginBottom: "12px", display: "block" }}
          />

          <button type="submit" style={{ backgroundColor: "#065439", color: "#fff", border: "none", padding: "10px 18px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "13px" }}>
            {"\u062d\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629 \u0641\u064a \u0645\u062c\u0644\u062f \u0627\u0644\u0642\u0633\u0645"}
          </button>

          {uploadStatus && (
            <div style={{ marginTop: "10px", padding: "10px", borderRadius: "8px", backgroundColor: "#fff", border: "1px solid #d5c7be", fontSize: "13px" }}>
              <div>{uploadStatus}</div>
              {uploadedPath && (
                <div dir="ltr" style={{ fontSize: "11px", color: "#5c3d2e", marginTop: "4px" }}>
                  Path: {uploadedPath}
                </div>
              )}
            </div>
          )}
        </form>

        {/* Section 2: Admin Folder Guide */}
        <details style={{ backgroundColor: "#faf7f4", padding: "14px", borderRadius: "12px", border: "1px solid #e6dcd3", marginBottom: "24px" }}>
          <summary style={{ fontWeight: "bold", fontSize: "14px", color: "#3d2414", cursor: "pointer" }}>
            {"\u062f\u0644\u064a\u0644 \u0627\u0644\u0623\u062f\u0645\u0646: \u062e\u0631\u064a\u0637\u0629 \u0645\u062c\u0644\u062f\u0627\u062a \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0644\u0645\u0646\u0639 \u0627\u0644\u062a\u062f\u0627\u062e\u0644 (\u0627\u0636\u063a\u0637 \u0644\u0644\u0639\u0631\u0636)"}
          </summary>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "12px", fontSize: "13px", textAlign: "right" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #d5c7be", backgroundColor: "#efe8e2" }}>
                <th style={{ padding: "8px" }}>{"\u0627\u0644\u0642\u0633\u0645"}</th>
                <th style={{ padding: "8px" }}>{"\u0645\u0633\u0627\u0631 \u0627\u0644\u0645\u062c\u0644\u062f"}</th>
                <th style={{ padding: "8px" }}>{"\u0645\u0639\u0627\u064a\u0646\u0629"}</th>
              </tr>
            </thead>
            <tbody>
              {TAMCO_CATEGORIES.map((cat) => (
                <tr key={cat.slug} style={{ borderBottom: "1px solid #eadfd8" }}>
                  <td style={{ padding: "8px", fontWeight: "bold" }}>{cat.labelAr}</td>
                  <td style={{ padding: "8px", fontFamily: "monospace" }} dir="ltr">
                    public/images/{cat.folder}/
                  </td>
                  <td style={{ padding: "8px" }}>
                    <Link href={`/category/${cat.slug}`} style={{ color: "#065439", fontWeight: "bold" }}>
                      {"\u0641\u062a\u062d \u0627\u0644\u062c\u0627\u0644\u064a\u0631\u064a"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>

        {/* Section 3: Existing Product Manager */}
        <h2 style={{ margin: "0 0 12px 0", fontSize: "16px", color: "#5c3d2e" }}>
          {`2. \u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0627\u0644\u0645\u0636\u0627\u0641\u0629 (${products.length})`}
        </h2>
    <div>
          <input type="text" placeholder="\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062a\u062c" value={name} onChange={(e) => setName(e.target.value)} style={inp} />
          <input type="text" placeholder="\u0627\u0644\u0633\u0639\u0631 \u0628\u0639\u0645\u0644\u0629 Pi (\u0645\u062b\u0627\u0644: 45.00 Pi)" value={price} onChange={(e) => setPrice(e.target.value)} style={inp} />
          <input type="text" placeholder="\u0627\u0644\u0633\u0639\u0631 \u0628\u0639\u062f \u0627\u0644\u062e\u0635\u0645 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)" value={priceAfter} onChange={(e) => setPriceAfter(e.target.value)} style={inp} />
          <input type="text" placeholder="\u0627\u0644\u0642\u0633\u0645 (\u0645\u062b\u0627\u0644: \u063a\u0631\u0641 \u0646\u0648\u0645\u060c \u0635\u0627\u0644\u0648\u0646)" value={category} onChange={(e) => setCategory(e.target.value)} style={inp} />
          <textarea placeholder="\u0645\u0648\u0627\u0635\u0641\u0627\u062a \u0627\u0644\u062e\u0634\u0628 \u0648\u0627\u0644\u0623\u0628\u0639\u0627\u062f" value={specs} onChange={(e) => setSpecs(e.target.value)} style={{ ...inp, minHeight: "80px" }} />
          <input type="file" multiple onChange={handleImage} accept="image/*" style={{ marginBottom: "14px" }} />

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "16px" }}>
            {imagePreviews.map((img, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img src={img} alt="preview" width={80} height={80} style={{ borderRadius: "8px", objectFit: "cover" }} />
                <button onClick={() => removeImg(i)} style={{ position: "absolute", top: 0, left: 0, backgroundColor: "#b91c1c", color: "#fff", border: "none", borderRadius: "50%", width: "20px", height: "20px", cursor: "pointer" }}>
                  ×
                </button>
              </div>
            ))}
          </div>

          <button onClick={handleAdd} style={{ width: "100%", backgroundColor: "#5c3d2e", color: "#fff", border: "none", padding: "12px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
            {editIndex !== null ? "\u062d\u0641\u0638 \u0627\u0644\u062a\u0639\u062f\u064a\u0644\u0627\u062a \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u062a\u062c" : "\u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062a\u062c \u0641\u064a \u0627\u0644\u0645\u062a\u062c\u0631"}
          </button>
        </div>

        <div style={{ marginTop: "28px", display: "grid", gap: "10px" }}>
          {products.map((p, i) => (
            <div key={p.id || i} style={{ border: "1px solid #eadfd8", padding: "12px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong>{p.name}</strong> - <span dir="ltr" style={{ color: "#065439", fontWeight: "bold" }}>{p.price}</span>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button onClick={() => handleEdit(i)} style={{ backgroundColor: "#065439", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
                  {"\u062a\u0639\u062f\u064a\u0644"}
                </button>
                <button onClick={() => handleDelete(i)} style={{ backgroundColor: "#b91c1c", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
                  {"\u062d\u0630\u0641"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}    

