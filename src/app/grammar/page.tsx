"use client";

import React, { useState } from "react";
import { GraduationCap } from "lucide-react";
import { GRAMMAR_RULES } from "@/data/grammar";
import { MainLevel } from "@/types/learning";

export default function GrammarPage() {
  const [filter, setFilter] = useState<MainLevel | "ALL">("ALL");
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const rules = GRAMMAR_RULES.filter((r) => filter === "ALL" || r.level === filter);

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <GraduationCap className="h-3.5 w-3.5 text-forest" /> Functional Grammar A1–B2 · Offline OK (0đ API)
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Ngữ Pháp Ứng Dụng Cho Nói &amp; Viết
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Tập trung đúng các cấu trúc hay dùng nhất trong giao tiếp, thiết kế, thương lượng và IELTS — tránh lý thuyết hàn lâm dài dòng.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["ALL", "A1", "A2", "B1", "B2"] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setFilter(lvl)}
            className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold ${
              filter === lvl ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
            }`}
          >
            {lvl === "ALL" ? "Tất cả A1–B2" : lvl}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {rules.map((r) => (
          <article key={r.id} className="jb-card space-y-3.5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                {r.sublevel}
              </span>
              <span className="text-[11px] text-ink-muted">{r.sourceRef}</span>
            </div>

            <h2 className="font-serif text-lg font-semibold text-forest">{r.title}</h2>
            <p className="rounded-xl bg-parchment px-3.5 py-2.5 font-mono text-xs text-forest">
              {r.formula}
            </p>
            <p className="text-sm leading-relaxed text-ink">{r.explanationVi}</p>

            <div className="space-y-1.5 rounded-xl border border-book-border bg-parchment/50 p-3.5 text-sm">
              {r.examples.map((ex) => (
                <div key={ex.en}>
                  <p className="font-medium text-forest">{ex.en}</p>
                  <p className="text-xs text-ink-muted">{ex.vi}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-err/30 bg-err/5 p-3.5 text-xs">
              <p className="font-semibold text-err">Lỗi hay gặp: <span className="line-through">{r.commonMistake.wrong}</span></p>
              <p className="mt-1 font-semibold text-forest">Sửa đúng: {r.commonMistake.right}</p>
              <p className="mt-0.5 text-ink-muted">{r.commonMistake.whyVi}</p>
            </div>

            {/* Interactive Drill */}
            {r.drills.map((d) => (
              <div key={d.id} className="space-y-2 border-t border-book-border pt-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">Bài luyện nhanh</p>
                <p className="text-sm font-medium text-ink">{d.prompt}</p>
                <div className="space-y-1.5">
                  {d.options.map((opt, idx) => {
                    const picked = answers[d.id];
                    const selected = picked === idx;
                    const right = idx === d.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [d.id]: idx }))}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm ${
                          selected
                            ? right
                              ? "border-moss bg-moss/15 font-semibold text-forest"
                              : "border-err bg-err/10 text-err"
                            : "border-book-border bg-card hover:border-gold"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answers[d.id] !== undefined && (
                  <p className="rounded-lg bg-parchment p-2.5 text-xs text-ink">{d.explanationVi}</p>
                )}
              </div>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}
