"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TAMCO_CATEGORIES } from "@/app/tamcoData";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export default function AdminPage() {
  const [adminSecret, setAdminSecret] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [uploadCategory, setUploadCategory] = useState(
    TAMCO_CATEGORIES[0]?.slug ?? "bedrooms"
  );
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const handleUnlock = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    setIsBusy(true);

    try {
      const response = await fetch("/api/upload", {
        method: "HEAD",
        headers: { "x-admin-secret": adminSecret },
        cache: "no-store",
      });

      if (!response.ok) {
        setAuthorized(false);
        setStatus("رمز الإدارة غير صحيح أو لم يتم إعداد صلاحية الإدارة.");
        return;
      }

      setAuthorized(true);
      setStatus("تم التحقق من صلاحية الإدارة.");
    } catch {
      setAuthorized(false);
      setStatus("تعذر الاتصال بخادم الإدارة.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!adminSecret || !uploadFile) {
      setStatus("أدخل رمز الإدارة واختر ملف صورة.");
      return;
    }

    if (!uploadFile.type.startsWith("image/") || uploadFile.size > MAX_UPLOAD_BYTES) {
      setStatus("يُسمح برفع الصور فقط، وبحجم لا يتجاوز 5 ميجابايت.");
      return;
    }

    setIsBusy(true);
    setStatus("جارٍ رفع الصورة إلى التخزين…");

    try {
      const formData = new FormData();
      formData.append("file", uploadFile);
      formData.append("category", uploadCategory);

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: { "x-admin-secret": adminSecret },
        body: formData,
      });

      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof (result as { error?: unknown }).error === "string"
            ? (result as { error: string }).error
            : "فشل رفع الصورة.";
        setStatus(message);
        return;
      }

      const url =
        typeof result === "object" &&
        result !== null &&
        "url" in result &&
        typeof (result as { url?: unknown }).url === "string"
          ? (result as { url: string }).url
          : "";

      setStatus(url ? `تم رفع الصورة بنجاح: ${url}` : "تم رفع الصورة بنجاح.");
      setUploadFile(null);
    } catch {
      setStatus("تعذر الاتصال بخادم رفع الصور.");
    } finally {
      setIsBusy(false);
    }
  };

  if (!authorized) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-stone-50 px-4 py-12 text-stone-900"
      >
        <section className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h1 className="mb-2 text-xl font-bold">دخول لوحة إدارة TAMCO</h1>
          <p className="mb-5 text-sm text-stone-600">
            أدخل رمز الإدارة للتحقق منه على الخادم.
          </p>

          <form onSubmit={handleUnlock} className="space-y-3">
            <label htmlFor="admin-secret" className="block text-sm font-medium">
              رمز الإدارة
            </label>
            <input
              id="admin-secret"
              type="password"
              autoComplete="current-password"
              value={adminSecret}
              onChange={(event) => setAdminSecret(event.target.value)}
              required
              className="w-full rounded-lg border border-stone-300 px-3 py-2"
            />
            <button
              type="submit"
              disabled={isBusy}
              className="w-full rounded-lg bg-stone-800 px-4 py-2 font-semibold text-white disabled:opacity-60"
            >
              {isBusy ? "جارٍ التحقق…" : "دخول"}
            </button>
          </form>

          {status && (
            <p role="status" className="mt-4 text-sm">
              {status}
            </p>
          )}
        </section>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-stone-50 px-4 py-8 text-stone-900"
    >
      <section className="mx-auto max-w-2xl rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <header className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold">لوحة إدارة TAMCO</h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAuthorized(false);
                setAdminSecret("");
                setUploadFile(null);
                setStatus("");
              }}
              className="text-sm font-semibold text-red-700 underline"
            >
              تسجيل الخروج
            </button>
            <Link href="/" className="text-sm font-semibold text-emerald-800 underline">
              العودة للمتجر
            </Link>
          </div>
        </header>

        <form onSubmit={handleUpload} className="space-y-4">
          <label htmlFor="category" className="block text-sm font-medium">
            القسم
          </label>
          <select
            id="category"
            value={uploadCategory}
            onChange={(event) => setUploadCategory(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
          >
            {TAMCO_CATEGORIES.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.labelAr}
              </option>
            ))}
          </select>

          <label htmlFor="image-file" className="block text-sm font-medium">
            صورة (PNG أو JPEG أو WebP أو GIF، حتى 5 ميجابايت)
          </label>
          <input
            id="image-file"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(event) => setUploadFile(event.target.files?.[0] ?? null)}
            className="block w-full text-sm"
          />

          <button
            type="submit"
            disabled={isBusy}
            className="w-full rounded-lg bg-emerald-800 px-4 py-2 font-semibold text-white disabled:opacity-60"
          >
            {isBusy ? "جارٍ الرفع…" : "رفع الصورة"}
          </button>
        </form>

        {status && (
          <p role="status" aria-live="polite" className="mt-4 break-words text-sm">
            {status}
          </p>
        )}
      </section>
    </main>
  );
}