"use client";

import React, { useEffect, useState } from "react";
import { Download, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Register production offline Service Worker cleanly
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore registration errors in restricted browser contexts
      });
    }

    // Check if already running in standalone installed PWA mode
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true)
    ) {
      setInstalled(true);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setInstalled(true);
    }
    setDeferredPrompt(null);
  };

  // Gentle, calm floating install pill only when browser supports 1-click install and user hasn't dismissed it
  if (installed || dismissed || !deferredPrompt) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-20 z-40 max-w-xs rounded-2xl border border-gold bg-card p-3.5 shadow-lg lg:bottom-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-forest">
          <Smartphone className="h-4 w-4 text-gold" />
          <span>Cài ra màn hình (1 chạm, 0đ)</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="rounded-md p-0.5 text-ink-muted hover:text-forest"
          aria-label="Đóng gợi ý cài đặt"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
        Ghim JANE BÉ English Quest thành app riêng trên máy tính hoặc điện thoại để mở nhanh &amp; học Offline.
      </p>
      <button
        type="button"
        onClick={handleInstall}
        className="jb-btn-primary mt-2.5 flex min-h-[38px] w-full items-center justify-center gap-1.5 px-3 text-xs"
      >
        <Download className="h-3.5 w-3.5 text-gold-soft" />
        Cài đặt ngay (Miễn phí)
      </button>
    </div>
  );
}
