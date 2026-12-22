"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Headphones, Library, PlayCircle, Sparkles } from "lucide-react";
import { CoinMascot } from "@/components/CoinMascot";
import { DemoBadge } from "@/components/DemoBadge";
import { useLearning } from "@/context/LearningContext";
import { DurationMode } from "@/types/learning";
import { ALL_QUESTS } from "@/data/quests";

export default function HomePage() {
  const { profile, dueVocabCount, recommendedQuest, setPreferredDuration } = useLearning();
  const hasDraft = Boolean(profile.activeDraft);
  const completedCount = profile.completedQuestIds.length;

  return (
    <div className="space-y-6">
      {/* Calm Greeting Header */}
      <section className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <CoinMascot size={50} />
          <div>
            <h1 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Chào {profile.displayName}
            </h1>
            <p className="text-sm text-ink-muted">
              {profile.placementCompleted
                ? `Ước lượng hiện tại: ${profile.estimatedOverallLevel} · Đã xong ${completedCount}/${ALL_QUESTS.length} Quest`
                : "Chưa đo đầu vào — mở app là bắt đầu nhẹ nhàng ngay"}
            </p>
          </div>
        </div>
        <Link
          href="/progress"
          className="hidden sm:inline-flex items-center gap-1 rounded-full border border-book-border bg-card px-3.5 py-1.5 text-xs font-medium text-forest hover:border-gold"
        >
          9 trục kỹ năng <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      <DemoBadge compact label="Phase 1 Playable MVP · Chạy thật cục bộ (0đ API)" />

      {/* Duration Picker — Instant Low-Friction Choice */}
      <section className="jb-card p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Thời gian rảnh hiện tại của bạn
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-forest">
            <Clock className="h-3.5 w-3.5" /> Tự chọn · Không khóa ngày
          </span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {([5, 15, 30, 60] as DurationMode[]).map((mins) => {
            const active = profile.preferredDuration === mins;
            return (
              <button
                key={mins}
                type="button"
                onClick={() => setPreferredDuration(mins)}
                className={`min-h-[44px] rounded-xl border text-sm font-semibold transition ${
                  active
                    ? "border-forest bg-moss text-card shadow-xs"
                    : "border-book-border bg-parchment/60 text-ink hover:border-gold"
                }`}
              >
                {mins}&apos;
              </button>
            );
          })}
        </div>
      </section>

      {/* Hero Single-CTA Quest Card */}
      <section className="jb-card-gold relative overflow-hidden p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-forest">
          <span className="rounded-full bg-forest/10 px-2.5 py-0.5">
            World {recommendedQuest.worldLevel} · {recommendedQuest.sublevel}
          </span>
          <span className="rounded-full bg-gold-soft/70 px-2.5 py-0.5 text-ink">
            {recommendedQuest.zone}
          </span>
          <span className="text-ink-muted">· {recommendedQuest.projectTag}</span>
        </div>

        <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-forest sm:text-2xl">
          {hasDraft ? "Tiếp tục Quest đang làm dở: " : "Quest gợi ý ngay bây giờ: "}
          {recommendedQuest.titleVi}
        </h2>
        <p className="mt-1 text-sm text-ink-muted">{recommendedQuest.titleEn}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink">{recommendedQuest.storyVi}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
          <span>Chế độ: <strong className="text-forest">{profile.preferredDuration} phút</strong></span>
          <span>· Học phần: {recommendedQuest.moduleRef}</span>
          <span>· Thưởng: +{recommendedQuest.xpReward} XP / +{recommendedQuest.coinReward} Coin</span>
        </div>

        {/* ONLY ONE Primary CTA on Home */}
        <Link
          href={`/quest/${recommendedQuest.id}?mode=${profile.preferredDuration}`}
          className="jb-btn-primary mt-5 flex w-full items-center justify-center gap-2 px-5 text-base"
        >
          <PlayCircle className="h-5 w-5 text-gold-soft" />
          {hasDraft ? "Tiếp tục Quest đang lưu" : `Bắt đầu Quest ngay (${profile.preferredDuration} phút)`}
        </Link>

        {!profile.placementCompleted && (
          <div className="mt-3 text-center">
            <Link
              href="/placement-test"
              className="inline-flex items-center gap-1 text-xs font-medium text-forest underline"
            >
              <Sparkles className="h-3.5 w-3.5" /> Hoặc làm Placement Test (5 phút) để hệ thống gợi ý đúng trình độ
            </Link>
          </div>
        )}
      </section>

      {/* Calm Secondary Shortcuts (Zero-AI / Offline Ready) */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/vocabulary"
          className="jb-card flex items-center justify-between p-4 transition hover:border-gold"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10 text-forest">
              <Library className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-forest">Ôn từ vựng SRS (Offline)</p>
              <p className="text-xs text-ink-muted">{dueVocabCount} từ đến hạn ôn · 0đ API</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-ink-muted" />
        </Link>

        <Link
          href="/listening"
          className="jb-card flex items-center justify-between p-4 transition hover:border-gold"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-moss/15 text-forest">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-forest">Chế độ đi bộ 05:30–06:10</p>
              <p className="text-xs text-ink-muted">Nghe audio không cần nhìn màn hình</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-ink-muted" />
        </Link>
      </section>
    </div>
  );
}
