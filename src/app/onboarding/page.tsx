"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Sparkles } from "lucide-react";
import { CoinMascot } from "@/components/CoinMascot";
import { DemoBadge } from "@/components/DemoBadge";
import { useLearning } from "@/context/LearningContext";
import { DurationMode } from "@/types/learning";

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = useLearning();
  const [duration, setDuration] = useState<DurationMode>(15);
  const [accent, setAccent] = useState<"en-GB" | "en-US">("en-GB");

  const handleStartPlacement = () => {
    completeOnboarding(duration, accent);
    router.push("/placement-test");
  };

  return (
    <div className="mx-auto max-w-xl space-y-6 py-4">
      <div className="jb-card-gold p-6 sm:p-8 text-center">
        <div className="mx-auto mb-4 flex justify-center">
          <CoinMascot size={72} />
        </div>
        <DemoBadge label="Phase 1 MVP — Chạy thật trên máy, chưa cần API key" />
        <h1 className="mt-4 font-serif text-3xl font-semibold text-forest">
          Chào Duyên đến với JANE BÉ — English Quest
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Không gian học tiếng Anh yên tĩnh, ngắn gọn và thực chiến cho hành trình từ{" "}
          <strong className="text-ink">Graphic Designer → Creative Technologist → Founder</strong>.
          Mở ứng dụng ra là biết ngay hôm nay làm 1 việc gì — không khóa ngày, không phạt tụt tiến độ.
        </p>
      </div>

      <div className="jb-card space-y-5 p-6">
        <div>
          <p className="text-sm font-semibold text-forest">
            1. Mỗi ngày bạn thường có khoảng bao nhiêu thời gian rảnh?
          </p>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {([5, 15, 30, 60] as DurationMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setDuration(m)}
                className={`min-h-[44px] rounded-xl border text-sm font-semibold transition ${
                  duration === m
                    ? "border-forest bg-forest text-card"
                    : "border-book-border bg-parchment/60 text-ink hover:border-gold"
                }`}
              >
                {m} phút
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-ink-muted">
            Bạn có thể đổi thời lượng bất cứ lúc nào ngay trên màn hình Home.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-forest">2. Giọng nghe ưa thích (có thể đổi sau)</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setAccent("en-GB")}
              className={`min-h-[44px] rounded-xl border px-3 text-sm font-medium ${
                accent === "en-GB"
                  ? "border-forest bg-forest text-card"
                  : "border-book-border bg-parchment/60 text-ink"
              }`}
            >
              Anh – Anh (UK)
            </button>
            <button
              type="button"
              onClick={() => setAccent("en-US")}
              className={`min-h-[44px] rounded-xl border px-3 text-sm font-medium ${
                accent === "en-US"
                  ? "border-forest bg-forest text-card"
                  : "border-book-border bg-parchment/60 text-ink"
              }`}
            >
              Anh – Mỹ (US)
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-book-border bg-parchment/60 p-3.5 text-xs leading-relaxed text-ink-muted">
          <p className="flex items-center gap-1.5 font-semibold text-forest">
            <Lock className="h-3.5 w-3.5" /> Cam kết minh bạch & riêng tư
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            <li>Hệ thống <strong>không tự đoán trước</strong> bạn ở A1 hay B1 — ta sẽ đo nhanh đầu vào ngay sau đây.</li>
            <li>Nhật ký cá nhân mặc định <strong>TẮT gửi AI</strong> và chỉ lưu riêng trên máy của bạn.</li>
          </ul>
        </div>

        {/* Single Primary CTA */}
        <button
          type="button"
          onClick={handleStartPlacement}
          className="jb-btn-primary flex w-full items-center justify-center gap-2 px-5 text-base"
        >
          <Sparkles className="h-4 w-4 text-gold-soft" />
          Làm Placement Test nhanh (5 phút)
        </button>

        <button
          type="button"
          onClick={() => {
            completeOnboarding(duration, accent);
            router.push("/home");
          }}
          className="w-full py-2 text-center text-xs text-ink-muted underline hover:text-forest"
        >
          Vào Home xem trước (trạng thái trình độ sẽ giữ là Chưa đủ dữ liệu)
        </button>
      </div>
    </div>
  );
}
