"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Compass, Play, ShieldCheck } from "lucide-react";
import { ALL_QUESTS, WORLDS } from "@/data/quests";
import { useLearning } from "@/context/LearningContext";
import { MainLevel } from "@/types/learning";

export default function AdventurePage() {
  const { profile } = useLearning();
  const [selectedWorld, setSelectedWorld] = useState<MainLevel>(
    profile.estimatedOverallLevel === "Unknown" ? "A1" : profile.estimatedOverallLevel
  );

  const worldMeta = WORLDS.find((w) => w.level === selectedWorld) ?? WORLDS[0];
  const worldQuests = ALL_QUESTS.filter((q) => q.worldLevel === selectedWorld);
  const doneInWorld = worldQuests.filter((q) => profile.completedQuestIds.includes(q.id)).length;
  const nextInWorld =
    worldQuests.find((q) => !profile.completedQuestIds.includes(q.id)) ?? worldQuests[0];

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Compass className="h-3.5 w-3.5 text-forest" /> Bản đồ 4 Thế giới · 20 Quest Nguyên Bản
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Adventure Map (A1 → B2)
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Không khóa nội dung theo ngày hay tháng. Bạn có thể chơi nhiều Quest trong một ngày hoặc nhảy thẳng sang thế giới phù hợp năng lực.
        </p>
      </div>

      {/* World Switcher Tabs */}
      <div className="grid grid-cols-4 gap-2">
        {WORLDS.map((w) => {
          const active = w.level === selectedWorld;
          const count = ALL_QUESTS.filter(
            (q) => q.worldLevel === w.level && profile.completedQuestIds.includes(q.id)
          ).length;
          return (
            <button
              key={w.level}
              type="button"
              onClick={() => setSelectedWorld(w.level)}
              className={`rounded-xl border px-2 py-2.5 text-center transition ${
                active
                  ? "border-forest bg-forest text-card shadow-xs"
                  : "border-book-border bg-card text-ink hover:border-gold"
              }`}
            >
              <p className="font-serif text-base font-semibold">{w.level}</p>
              <p className={`text-[11px] ${active ? "text-gold-soft" : "text-ink-muted"}`}>
                {count}/5 xong
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected World Header Card */}
      <div className="jb-card-gold p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {worldMeta.titleEn} · Tiểu cấp {worldMeta.sublevels.join(" → ")}
            </p>
            <h2 className="mt-0.5 font-serif text-xl font-semibold text-forest">
              {worldMeta.titleVi}
            </h2>
          </div>
          <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
            Hoàn thành {doneInWorld}/{worldQuests.length}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{worldMeta.subtitleVi}</p>

        {/* Single Primary CTA for Selected World */}
        <Link
          href={`/quest/${nextInWorld.id}?mode=${profile.preferredDuration}`}
          className="jb-btn-primary mt-4 flex w-full items-center justify-center gap-2 px-5 text-sm sm:text-base"
        >
          <Play className="h-4 w-4 text-gold-soft" />
          Vào trạm tiếp theo: {nextInWorld.id} ({profile.preferredDuration} phút)
        </Link>
      </div>

      {/* Editorial Storybook Path */}
      <div className="relative space-y-4 pl-6 before:absolute before:top-4 before:bottom-4 before:left-2.5 before:w-0.5 before:border-l-2 before:border-dashed before:border-gold">
        {worldQuests.map((q) => {
          const isDone = profile.completedQuestIds.includes(q.id);
          const isCurrent = q.id === nextInWorld.id;
          return (
            <div
              key={q.id}
              className={`relative rounded-2xl border p-4 transition ${
                isCurrent
                  ? "border-gold bg-card shadow-sm"
                  : "border-book-border bg-card/85"
              }`}
            >
              {/* Node dot on path */}
              <span
                className={`absolute top-5 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  isDone
                    ? "border-forest bg-moss"
                    : isCurrent
                      ? "border-forest bg-gold"
                      : "border-gold bg-parchment"
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-forest">{q.id}</span>
                    <span className="rounded-full bg-muted-paper px-2 py-0.5 text-ink">
                      {q.zone}
                    </span>
                    <span className="text-ink-muted">{q.sublevel} · {q.projectTag}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-base font-semibold text-forest">
                    {q.titleVi}
                  </h3>
                  <p className="text-xs text-ink-muted">{q.titleEn}</p>
                </div>

                <Link
                  href={`/quest/${q.id}?mode=${profile.preferredDuration}`}
                  className="jb-btn-secondary inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold"
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-moss" /> Chơi lại
                    </>
                  ) : (
                    <>Mở Quest</>
                  )}
                </Link>
              </div>
            </div>
          );
        })}

        {/* Level Gate Checkpoint */}
        <div className="relative rounded-2xl border border-dashed border-gold bg-parchment/80 p-4">
          <span className="absolute top-5 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-forest bg-gold" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                <ShieldCheck className="h-4 w-4 text-gold" /> LEVEL GATE — KIỂM TRA VƯỢT CẤP {selectedWorld}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Yêu cầu tổng &ge; 80/100, không kỹ năng nào &lt; 70% qua 2 bộ đề mới.
              </p>
            </div>
            <Link
              href="/assessment"
              className="jb-btn-secondary inline-flex items-center px-3.5 text-xs font-semibold"
            >
              Mở phòng thi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
