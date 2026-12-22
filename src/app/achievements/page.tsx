"use client";

import React from "react";
import { Award, CheckCircle2, Lock } from "lucide-react";
import { ACHIEVEMENT_DEFS } from "@/data/resources";
import { useLearning } from "@/context/LearningContext";
import { CoinMascot } from "@/components/CoinMascot";

export default function AchievementsPage() {
  const { profile } = useLearning();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <Award className="h-3.5 w-3.5 text-forest" /> Achievement Room · Chỉ Mở Khóa Bằng Bằng Chứng Thật
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
            Phòng Danh Hiệu JANE BÉ
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Đã mở khóa: <strong className="text-forest">{profile.unlockedAchievementIds.length}/{ACHIEVEMENT_DEFS.length}</strong> danh hiệu · Không tặng thành tích ảo để giữ người dùng.
          </p>
        </div>
        <CoinMascot size={50} className="hidden sm:block" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {ACHIEVEMENT_DEFS.map((ach) => {
          const unlocked = profile.unlockedAchievementIds.includes(ach.id);
          return (
            <div
              key={ach.id}
              className={`rounded-2xl border p-5 transition ${
                unlocked
                  ? "border-gold bg-card shadow-sm"
                  : "border-book-border bg-parchment/50 opacity-80"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {ach.titleEn}
                  </p>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-forest">
                    {ach.titleVi}
                  </h2>
                </div>
                {unlocked ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-moss" />
                ) : (
                  <Lock className="h-4 w-4 shrink-0 text-ink-muted" />
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">{ach.descriptionVi}</p>
              <p className="mt-3 rounded-lg bg-parchment px-2.5 py-1.5 text-[11px] text-forest">
                <strong>Điều kiện thật:</strong> {ach.criteriaVi}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
