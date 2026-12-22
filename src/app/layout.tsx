import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LearningProvider } from "@/context/LearningContext";
import { AppShell } from "@/components/AppShell";
import { PwaManager } from "@/components/PwaManager";

const fraunces = Fraunces({
  subsets: ["latin", "vietnamese"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "JANE BÉ — English Quest (A1–B2)",
  description:
    "Ứng dụng học tiếng Anh thích ứng dạng phiêu lưu dành riêng cho Duyên Nguyễn — kết nối Nhạt & Sourdough, JB Library, Freelance, AI & IELTS.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "JB English",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#344C3D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${fraunces.variable} ${beVietnam.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-parchment text-ink">
        <LearningProvider>
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center bg-parchment text-sm text-forest">
                Đang tải JANE BÉ — English Quest...
              </div>
            }
          >
            <AppShell>{children}</AppShell>
          </Suspense>
          <PwaManager />
        </LearningProvider>
      </body>
    </html>
  );
}
