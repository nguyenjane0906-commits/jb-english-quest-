"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Feather,
  GraduationCap,
  Headphones,
  Home,
  Library,
  Menu,
  Mic,
  NotebookPen,
  PlaySquare,
  Settings,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  WifiOff,
  X,
} from "lucide-react";
import { CoinMascot } from "./CoinMascot";
import { useLearning } from "@/context/LearningContext";

const PRIMARY_MOBILE_NAV = [
  { href: "/home", label: "Trang chủ", icon: Home },
  { href: "/adventure", label: "Bản đồ", icon: Compass },
  { href: "/vocabulary", label: "Từ vựng", icon: Library },
  { href: "/speaking", label: "Phòng nói", icon: Mic },
  { href: "/diary", label: "Nhật ký", icon: Feather },
];

const SIDEBAR_GROUPS = [
  {
    title: "Hành trình chính",
    items: [
      { href: "/home", label: "Trang chủ (Home)", icon: Home },
      { href: "/adventure", label: "Bản đồ 4 Thế giới", icon: Compass },
      { href: "/placement-test", label: "Kiểm tra đầu vào", icon: Sparkles },
      { href: "/assessment", label: "Boss Test & Level Gate", icon: ShieldCheck },
    ],
  },
  {
    title: "Kỹ năng & Thư viện",
    items: [
      { href: "/vocabulary", label: "Kho Từ Vựng (SRS)", icon: Library },
      { href: "/grammar", label: "Ngữ Pháp A1–B2", icon: GraduationCap },
      { href: "/listening", label: "Nghe & Đi bộ 05:30", icon: Headphones },
      { href: "/video-library", label: "YouTube Listening", icon: PlaySquare },
      { href: "/reading", label: "Thư Viện Đọc", icon: BookOpen },
      { href: "/speaking", label: "Phòng Nói AI (Demo)", icon: Mic },
    ],
  },
  {
    title: "Thực chiến & Cá nhân",
    items: [
      { href: "/diary", label: "Nhật Ký Riêng Tư", icon: Feather },
      { href: "/sales-lab", label: "Sales & Business Lab", icon: Store },
      { href: "/professional-english", label: "18 Học Phần Chuyên Ngành", icon: Briefcase },
    ],
  },
  {
    title: "Tiến độ & Hệ thống",
    items: [
      { href: "/progress", label: "9 Trục Kỹ Năng", icon: TrendingUp },
      { href: "/mistake-notebook", label: "Sổ Tay Lỗi Cá Nhân", icon: NotebookPen },
      { href: "/achievements", label: "Phòng Danh Hiệu", icon: Award },
      { href: "/resources", label: "Nguồn Tin Cậy (21)", icon: BookOpen },
      { href: "/settings", label: "Cài Đặt & Riêng Tư", icon: Settings },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, isOffline } = useLearning();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Focus mode: hide navigation chrome during active Quest or Onboarding to avoid visual overload
  const isFocusRoute =
    pathname === "/onboarding" ||
    pathname.startsWith("/quest/") ||
    pathname === "/placement-test";

  if (isFocusRoute) {
    return (
      <div className="min-h-screen bg-parchment text-ink">
        {isOffline && (
          <div className="bg-forest px-4 py-1.5 text-center text-xs text-card">
            <WifiOff className="mr-1.5 inline h-3.5 w-3.5" />
            Đang ở chế độ Offline — Từ vựng, ngữ pháp và tiến độ cục bộ vẫn hoạt động bình thường.
          </div>
        )}
        <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment text-ink lg:flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:shrink-0 lg:flex-col lg:border-r lg:border-book-border lg:bg-card/85">
        <div className="flex items-center gap-3 border-b border-book-border px-5 py-5">
          <CoinMascot size={40} />
          <div className="min-w-0">
            <p className="font-serif text-base font-semibold tracking-tight text-forest">
              JANE BÉ
            </p>
            <p className="text-xs text-ink-muted">English Quest · A1–B2</p>
          </div>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {group.title}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                        active
                          ? "bg-forest text-card font-medium"
                          : "text-ink hover:bg-muted-paper/70"
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? "text-gold-soft" : "text-forest"}`} />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-book-border px-4 py-3 text-xs text-ink-muted">
          <div className="flex items-center justify-between">
            <span>XP: <strong className="text-forest">{profile.xp}</strong></span>
            <span>Coin: <strong className="text-warn">{profile.coins}</strong></span>
          </div>
          <p className="mt-1 text-[11px]">Phase 1 MVP · Chế độ Demo cục bộ</p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-h-screen flex-1 flex-col">
        {/* Top Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-book-border bg-forest px-4 py-3 text-card lg:hidden">
          <Link href="/home" className="flex items-center gap-2.5">
            <CoinMascot size={32} />
            <div>
              <p className="font-serif text-sm font-semibold leading-tight">JANE BÉ — English Quest</p>
              <p className="text-[11px] text-gold-soft">
                {profile.estimatedOverallLevel === "Unknown"
                  ? "Chưa đo đầu vào"
                  : `Ước lượng: ${profile.estimatedOverallLevel}`} · {profile.coins} Coin
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/50 text-card"
            aria-label="Mở danh mục đầy đủ"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {isOffline && (
          <div className="bg-warn px-4 py-1.5 text-center text-xs font-medium text-card">
            <WifiOff className="mr-1.5 inline h-3.5 w-3.5" />
            Đang mất mạng — Bạn vẫn học Offline được Từ vựng, Ngữ pháp, Bài đọc và Quest đã lưu.
          </div>
        )}

        {/* Mobile Full Menu Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-ink/40"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex w-76 max-w-[85vw] flex-col bg-card shadow-xl">
              <div className="flex items-center justify-between border-b border-book-border px-4 py-4">
                <div className="flex items-center gap-2.5">
                  <CoinMascot size={32} />
                  <span className="font-serif font-semibold text-forest">Thư Viện 21 Trang</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-book-border"
                  aria-label="Đóng menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
                {SIDEBAR_GROUPS.map((group) => (
                  <div key={group.title}>
                    <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      {group.title}
                    </p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setDrawerOpen(false)}
                            className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm ${
                              active
                                ? "bg-forest text-card font-medium"
                                : "text-ink hover:bg-muted-paper"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Calm centered content area */}
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-24 sm:px-6 lg:pb-12">
          {children}
        </main>

        {/* Mobile Bottom Bar (5 clean destinations) */}
        <nav
          aria-label="Điều hướng chính"
          className="fixed right-0 bottom-0 left-0 z-30 flex items-center justify-around border-t border-book-border bg-card/95 px-2 py-2 backdrop-blur lg:hidden"
        >
          {PRIMARY_MOBILE_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-[58px] flex-col items-center gap-0.5 rounded-xl px-2 py-1 text-[11px] ${
                  active ? "font-semibold text-forest" : "text-ink-muted"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "text-forest" : "text-ink-muted"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
