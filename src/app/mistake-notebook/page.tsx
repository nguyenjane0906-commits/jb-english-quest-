"use client";

import React, { useState } from "react";
import { CheckCircle2, NotebookPen } from "lucide-react";
import { useLearning } from "@/context/LearningContext";

export default function MistakeNotebookPage() {
  const { profile, toggleMistakeResolved } = useLearning();
  const [filter, setFilter] = useState<"open" | "resolved" | "all">("open");

  const items = profile.mistakes.filter((m) => {
    if (filter === "open") return !m.resolved;
    if (filter === "resolved") return m.resolved;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <NotebookPen className="h-3.5 w-3.5 text-forest" /> Personal Mistake Notebook
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Sổ Tay Lỗi Cá Nhân
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Tự động gom các lỗi bạn gặp trong Quest Boss Test, Nhật ký (khi bạn bật cho phép) và bài kiểm tra để ôn đúng chỗ hổng.
        </p>
      </div>

      <div className="flex gap-2">
        {(["open", "resolved", "all"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold ${
              filter === f ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
            }`}
          >
            {f === "open" ? "Cần ôn lại" : f === "resolved" ? "Đã khắc phục" : `Tất cả (${profile.mistakes.length})`}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="jb-card p-6 text-center text-sm text-ink-muted">
          {filter === "open"
            ? "Tuyệt vời! Hiện không có lỗi tồn đọng nào cần sửa."
            : "Chưa có mục lỗi nào trong danh sách này."}
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((m) => (
            <div key={m.id} className="jb-card space-y-2 p-4 text-sm">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-muted-paper px-2.5 py-0.5 font-medium text-forest uppercase">
                  {m.source} · {m.category}
                </span>
                <button
                  type="button"
                  onClick={() => toggleMistakeResolved(m.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    m.resolved ? "bg-moss/20 text-forest" : "border border-book-border text-ink-muted hover:text-forest"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {m.resolved ? "Đã khắc phục" : "Đánh dấu đã sửa"}
                </button>
              </div>
              <p className="text-err">{m.originalSnippet}</p>
              <p className="font-medium text-forest">{m.correctedSnippet}</p>
              <p className="text-xs text-ink-muted">{m.explanationVi}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
