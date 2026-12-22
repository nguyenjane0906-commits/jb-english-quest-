"use client";

import React, { useState } from "react";
import { Download, Lock, RotateCcw, Settings, Smartphone, Upload } from "lucide-react";
import { useLearning } from "@/context/LearningContext";
import { DurationMode } from "@/types/learning";

export default function SettingsPage() {
  const { profile, updateSettings, updatePrivacy, importProfileJson, resetProfile } = useLearning();
  const [importText, setImportText] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExportAll = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `JANEBE_EnglishQuest_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Đã tải xuống bản sao lưu toàn bộ hồ sơ học tập (JSON).");
  };

  const handleImport = () => {
    const ok = importProfileJson(importText);
    if (ok) {
      setStatusMsg("Đã khôi phục dữ liệu thành công!");
      setImportText("");
    } else {
      setStatusMsg("File JSON chưa đúng định dạng sao lưu của JANE BÉ English Quest.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Settings className="h-3.5 w-3.5 text-forest" /> Cài Đặt, Quyền Riêng Tư &amp; Sao Lưu
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Cài Đặt Hệ Thống
        </h1>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-moss bg-moss/15 p-3.5 text-xs font-medium text-forest">
          {statusMsg}
        </div>
      )}

      {/* Learning Preferences */}
      <section className="jb-card space-y-4 p-5">
        <h2 className="font-serif text-lg font-semibold text-forest">1. Tùy chọn học tập cá nhân</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-ink-muted">Thời lượng mặc định mỗi ngày</label>
            <select
              value={profile.preferredDuration}
              onChange={(e) => updateSettings({ preferredDuration: Number(e.target.value) as DurationMode })}
              className="mt-1 w-full rounded-xl border border-book-border bg-parchment/40 px-3 py-2.5 text-sm"
            >
              <option value={5}>5 phút (Micro Quest)</option>
              <option value={15}>15 phút (Mini Quest)</option>
              <option value={30}>30 phút (Standard Quest)</option>
              <option value={60}>60 phút (Deep / Boss Quest)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-muted">Giọng đọc tiếng Anh ưa thích</label>
            <select
              value={profile.accentPreference}
              onChange={(e) => updateSettings({ accentPreference: e.target.value as "en-GB" | "en-US" })}
              className="mt-1 w-full rounded-xl border border-book-border bg-parchment/40 px-3 py-2.5 text-sm"
            >
              <option value="en-GB">Anh – Anh (UK)</option>
              <option value="en-US">Anh – Mỹ (US)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Privacy & AI Consent */}
      <section className="jb-card space-y-3.5 p-5">
        <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-forest">
          <Lock className="h-4 w-4" /> 2. Quyền riêng tư &amp; Kiểm soát AI
        </h2>
        <label className="flex cursor-pointer items-start gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={profile.privacy.allowDiaryAiByDefault}
            onChange={(e) => updatePrivacy({ allowDiaryAiByDefault: e.target.checked })}
            className="mt-1 h-4 w-4 accent-forest"
          />
          <span>
            Bật sẵn gửi Nhật ký cho AI phân tích{" "}
            <span className="block text-xs text-ink-muted">
              Khuyến nghị giữ <strong>TẮT</strong> để bảo vệ nhật ký cá nhân khi dùng gói Free Tier (bạn vẫn bật riêng từng bài được).
            </span>
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={profile.privacy.autoSaveMistakes}
            onChange={(e) => updatePrivacy({ autoSaveMistakes: e.target.checked })}
            className="mt-1 h-4 w-4 accent-forest"
          />
          <span>
            Tự động lưu lỗi sai từ Quest Boss Test vào Sổ Tay Lỗi (/mistake-notebook)
          </span>
        </label>

        <div className="rounded-xl bg-parchment/70 p-3 text-xs text-ink-muted">
          <strong>Trạng thái API hiện tại (Phase 1):</strong> Đang chạy hoàn toàn cục bộ không cần API key (0đ chi phí). Không tự động bật billing hay kết nối dịch vụ trả phí. Khi sang Phase 2, khóa <code>GEMINI_API_KEY</code> và <code>SUPABASE_URL</code> sẽ chỉ đặt trong file <code>.env.local</code> ở phía máy chủ.
        </div>
      </section>

      {/* Backup / Restore / Reset */}
      <section className="jb-card space-y-4 p-5">
        <h2 className="font-serif text-lg font-semibold text-forest">3. Sao lưu &amp; Dữ liệu cá nhân</h2>
        <button
          type="button"
          onClick={handleExportAll}
          className="jb-btn-secondary inline-flex items-center gap-2 px-4 text-sm font-semibold"
        >
          <Download className="h-4 w-4" /> Tải bản sao lưu toàn bộ dữ liệu (.json)
        </button>

        <div className="space-y-2 border-t border-book-border pt-3">
          <p className="text-xs font-semibold text-ink-muted">Khôi phục từ file JSON đã sao lưu:</p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={3}
            placeholder="Dán nội dung file JSON sao lưu vào đây..."
            className="w-full rounded-xl border border-book-border bg-parchment/40 p-2.5 font-mono text-xs"
          />
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={handleImport}
            className="jb-btn-secondary inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold disabled:opacity-50"
          >
            <Upload className="h-3.5 w-3.5" /> Khôi phục dữ liệu
          </button>
        </div>

        <div className="border-t border-book-border pt-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-err hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Đặt lại toàn bộ tiến độ cục bộ
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-err/40 bg-err/5 p-3 text-xs">
              <span className="text-err font-medium">Bạn chắc chắn muốn xóa toàn bộ tiến độ cục bộ?</span>
              <button
                type="button"
                onClick={() => {
                  resetProfile();
                  setConfirmReset(false);
                  setStatusMsg("Đã đặt lại hồ sơ sạch ban đầu.");
                }}
                className="rounded-lg bg-err px-3 py-1 font-semibold text-card"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-book-border bg-card px-3 py-1"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PWA Install & Offline Guide */}
      <section className="jb-card space-y-3 p-5">
        <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-forest">
          <Smartphone className="h-4 w-4 text-gold" /> 4. Cài thành App 1-chạm trên Điện thoại &amp; Máy tính (PWA · 0đ)
        </h2>
        <p className="text-xs leading-relaxed text-ink-muted">
          Dự án đã tích hợp sẵn bộ <strong>Icon Đồng Xu Cổ</strong> và <strong>Service Worker Offline</strong> (tự lưu trang &amp; từ vựng để mở khi mất mạng). Sau khi đưa lên link miễn phí (Vercel Hobby), bạn cài 1 lần dùng mãi:
        </p>
        <ul className="list-disc space-y-1.5 pl-4 text-xs text-ink">
          <li><strong>Máy tính (Chrome / Edge):</strong> Bấm nút <em>Cài đặt (Install)</em> ở góc phải thanh địa chỉ hoặc hộp gợi ý góc dưới màn hình.</li>
          <li><strong>iPhone (Safari):</strong> Bấm nút <em>Chia sẻ (ô vuông có mũi tên lên)</em> → chọn <em>Thêm vào Màn hình chính</em>.</li>
          <li><strong>Android (Chrome):</strong> Bấm dấu <em>3 chấm</em> góc trên phải → chọn <em>Cài đặt ứng dụng</em>.</li>
        </ul>
      </section>
    </div>
  );
}
