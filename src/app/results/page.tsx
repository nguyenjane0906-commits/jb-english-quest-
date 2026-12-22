"use client";

import React from "react";
import Link from "next/link";
import { Award, CheckCircle2, Coins, PlayCircle, RotateCcw, Sparkles } from "lucide-react";
import { useLearning } from "@/context/LearningContext";
import { getQuestById } from "@/data/quests";
import { CoinMascot } from "@/components/CoinMascot";

export default function ResultsPage() {
  const { profile, recommendedQuest } = useLearning();
  const res = profile.lastResult;

  if (!res) {
    return (
      <div className="jb-card p-6 text-center">
        <p className="font-serif text-xl text-forest">Chưa có kết quả Quest nào gần đây</p>
        <p className="mt-2 text-sm text-ink-muted">
          Hãy hoàn thành 1 Quest bất kỳ (kể cả Micro Quest 5 phút) để nhận đánh giá thật và Thẻ Động Lực.
        </p>
        <Link href="/home" className="jb-btn-primary mt-5 inline-flex items-center px-5 text-sm">
          Về màn hình Home
        </Link>
      </div>
    );
  }

  const quest = getQuestById(res.questId);

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div className="jb-card-gold p-6 text-center">
        <div className="mx-auto mb-3 flex justify-center">
          <CoinMascot size={64} />
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            res.passed ? "bg-moss/20 text-forest" : "bg-warn/15 text-warn"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {res.passed ? "Hoàn thành Quest đạt chuẩn!" : "Chưa đạt 70% — Đã lưu lỗi để ôn nhẹ lại"}
        </span>
        <h1 className="mt-3 font-serif text-2xl font-semibold text-forest">{res.questTitle}</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Điểm Mini Boss Test (đề mới): <strong className="text-forest">{res.bossScorePercent}%</strong> · Chế độ {res.durationMode} phút
        </p>

        <div className="mt-4 flex items-center justify-center gap-4 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-parchment px-3.5 py-2 font-semibold text-forest">
            <Sparkles className="h-4 w-4 text-gold" /> +{res.xpEarned} XP
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-parchment px-3.5 py-2 font-semibold text-warn">
            <Coins className="h-4 w-4 text-gold" /> +{res.coinsEarned} Coin
          </span>
        </div>
      </div>

      {/* Motivation Card */}
      {quest && (
        <div className="jb-card space-y-2.5 border-l-4 border-l-gold p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            Thẻ Động Lực · Motivation Card
          </p>
          <p className="font-serif text-lg italic text-forest">&ldquo;{quest.motivation.quoteEn}&rdquo;</p>
          <p className="text-sm font-medium text-ink">{quest.motivation.viMeaning}</p>
          <p className="text-xs text-ink-muted">
            <strong>Ngữ cảnh:</strong> {quest.motivation.usageContext}
          </p>
          <div className="rounded-xl bg-parchment p-3 text-xs text-forest">
            <strong>1 việc nhỏ tiếp theo (30 giây):</strong> {quest.motivation.microNextAction}
          </div>
        </div>
      )}

      {/* Next Recommended Action (Single Primary CTA) */}
      <div className="jb-card space-y-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Đề xuất tiếp theo (không giới hạn số Quest/ngày)
        </p>
        <p className="font-serif text-base font-semibold text-forest">
          {recommendedQuest.id}: {recommendedQuest.titleVi}
        </p>
        <Link
          href={`/quest/${recommendedQuest.id}?mode=${profile.preferredDuration}`}
          className="jb-btn-primary flex w-full items-center justify-center gap-2 px-5 text-base"
        >
          <PlayCircle className="h-5 w-5 text-gold-soft" />
          Chơi Quest tiếp theo ngay
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <Link
            href={`/quest/${res.questId}?mode=${res.durationMode}`}
            className="inline-flex items-center gap-1 text-ink-muted underline hover:text-forest"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Làm lại Quest này
          </Link>
          <Link
            href="/achievements"
            className="inline-flex items-center gap-1 text-forest underline"
          >
            <Award className="h-3.5 w-3.5" /> Xem Phòng Danh Hiệu
          </Link>
        </div>
      </div>
    </div>
  );
}
