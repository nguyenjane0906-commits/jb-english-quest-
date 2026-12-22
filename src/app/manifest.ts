import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/jb-english-quest",
    name: "JANE BÉ — English Quest",
    short_name: "JB English",
    description:
      "Ứng dụng học tiếng Anh thích ứng dạng phiêu lưu dành riêng cho Duyên Nguyễn (A1–B2), chạy mượt Offline.",
    start_url: "/home",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#F4EBD8",
    theme_color: "#344C3D",
    lang: "vi",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Bắt đầu Quest ngay",
        short_name: "Home Quest",
        url: "/home",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Đi bộ nghe Audio (05:30)",
        short_name: "Đi bộ 05:30",
        url: "/listening",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Ôn Từ Vựng SRS (Offline)",
        short_name: "Từ vựng SRS",
        url: "/vocabulary",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Nhật Ký Riêng Tư",
        short_name: "Nhật ký",
        url: "/diary",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
