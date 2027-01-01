import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { TamcoLanguageProvider } from "./TamcoLanguageprovider";
import { PiAuthProvider } from "@/contexts/pi-auth-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "TAMCO Furniture & 3D Studio | Damietta, Egypt",
  description:
    "Global Smart Furniture Manufacturing & 3D Design Studio on Pi Network from Damietta, Egypt.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#451a03",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        <Script
          src="https://minepi.com"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-screen w-full overflow-x-hidden bg-stone-50 pb-20 text-stone-900 antialiased selection:bg-amber-200">
        <PiAuthProvider>
          <TamcoLanguageProvider>
            {children}
          </TamcoLanguageProvider>
        </PiAuthProvider>
      </body>
    </html>
  );
}