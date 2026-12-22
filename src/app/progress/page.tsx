"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useLearning } from "@/context/LearningContext";
import { SkillScore } from "@/types/learning";

export default function ProgressPage() {
  const { profile, recommendedQuest } = useLearning();
  const skillList: SkillScore[] = Object.values(profile.skills);

  const verifiedSkills = skillList.filter((s) => s.score !== null);
  const missingSkills = skillList.filter((s) => s.score === null);
  const strongest = [...verifiedSkills].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
  const lowestTested = [...verifiedSkills].sort((a, b) => (a.score ?? 0) - (b.score ?? 0))[0];
  const weakestLabel =
    lowestTested && (lowestTested.score ?? 100) < 80
      ? `${lowestTested.labelVi.split(" (")[0]} (${lowestTested.score}%)`
      : missingSkills.length > 0
        ? `${missingSkills[0].labelVi.split(" (")[0]} (Chưa có dữ liệu)`
        : "Cần làm Placement Test";

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <TrendingUp className="h-3.5 w-3.5 text-forest" /> Evidence-Based Skill Mastery · 9 Trục Kỹ Năng
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Hồ Sơ Năng Lực &amp; Bằng Chứng
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Hệ thống không tự phong cấp B2 theo điểm XP hay số ngày học. Kỹ năng nào chưa có bài kiểm tra đều ghi rõ <strong>Unknown / Insufficient Evidence</strong>.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="jb-card p-4">
          <p className="text-xs text-ink-muted">Ước lượng tổng thể (nội bộ)</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-forest">
            {profile.estimatedOverallLevel === "Unknown" ? "Chưa đủ dữ liệu" : profile.estimatedOverallLevel}
          </p>
        </div>
        <div className="jb-card p-4">
          <p className="text-xs text-ink-muted">Điểm mạnh hiện tại</p>
          <p className="mt-1 font-serif text-base font-semibold text-moss">
            {strongest ? `${strongest.labelVi.split(" (")[0]} (${strongest.score}%)` : "Chưa đủ dữ liệu"}
          </p>
        </div>
        <div className="jb-card p-4">
          <p className="text-xs text-ink-muted">Kỹ năng cần bổ sung sớm</p>
          <p className="mt-1 font-serif text-base font-semibold text-warn">
            {weakestLabel}
          </p>
        </div>
      </div>

      {/* 9 Individual Skills */}
      <div className="space-y-3">
        {skillList.map((s) => (
          <div key={s.skillKey} className="jb-card space-y-2 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-forest">{s.labelVi}</h2>
                <p className="text-[11px] text-ink-muted">
                  Bằng chứng: <strong>{s.evidenceCount}</strong> lượt · Độ tin cậy:{" "}
                  <strong>
                    {s.confidence === "insufficient"
                      ? "Chưa đủ bằng chứng"
                      : s.confidence === "low"
                        ? "Ước lượng sơ bộ"
                        : s.confidence === "medium"
                          ? "Khá tin cậy"
                          : "Đã xác minh qua Gate"}
                  </strong>
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  s.score === null
                    ? "bg-muted-paper text-ink-muted"
                    : "bg-forest/10 text-forest"
                }`}
              >
                {s.score === null ? "Unknown / Insufficient Evidence" : `${s.sublevel} (${s.score}%)`}
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-muted-paper">
              <div
                className="h-full rounded-full bg-moss transition-all"
                style={{ width: `${s.score ?? 0}%` }}
              />
            </div>

            <p className="text-xs text-ink-muted">{s.missingEvidenceNote}</p>
          </div>
        ))}
      </div>

      {/* Single Primary CTA */}
      <div className="jb-card-gold p-5">
        <p className="text-xs font-semibold uppercase text-gold">Quest đề xuất để tăng bằng chứng tiếp theo</p>
        <p className="mt-1 font-serif text-lg font-semibold text-forest">
          {recommendedQuest.id}: {recommendedQuest.titleVi}
        </p>
        <Link
          href={`/quest/${recommendedQuest.id}?mode=${profile.preferredDuration}`}
          className="jb-btn-primary mt-3 flex w-full items-center justify-center gap-2 px-5 text-sm sm:text-base"
        >
          Làm Quest này ngay <ArrowRight className="h-4 w-4 text-gold-soft" />
        </Link>
      </div>
    </div>
  );
}
