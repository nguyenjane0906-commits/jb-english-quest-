"use client";

import React, { useState } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import { RESOURCE_REGISTRY } from "@/data/resources";
import { ResourceEntry } from "@/types/learning";

const CATEGORIES: ("ALL" | ResourceEntry["category"])[] = [
  "ALL",
  "Vocabulary",
  "Grammar",
  "Listening & Communication",
  "Reading & Books",
  "Video",
  "Assessment",
];

export default function ResourcesPage() {
  const [cat, setCat] = useState<"ALL" | ResourceEntry["category"]>("ALL");
  const list = RESOURCE_REGISTRY.filter((r) => cat === "ALL" || r.category === cat);

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <BookOpen className="h-3.5 w-3.5 text-forest" /> Trusted Learning Resource Registry
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Kho Nguồn Học Tin Cậy ({RESOURCE_REGISTRY.length} nguồn xác thực)
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Tuân thủ bản quyền nghiêm ngặt: không scrape hay sao chép trái phép tài liệu có giới hạn; lưu metadata rõ ràng và dẫn thẳng tới trang gốc.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              cat === c ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
            }`}
          >
            {c === "ALL" ? "Tất cả" : c}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((r) => (
          <div key={r.id} className="jb-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="rounded-full bg-forest/10 px-2 py-0.5 font-semibold text-forest">
                    {r.category}
                  </span>
                  <span className="rounded-full bg-muted-paper px-2 py-0.5 text-ink">{r.cefrLevel}</span>
                  <span className="rounded-full border border-gold/60 bg-gold-soft/40 px-2 py-0.5 text-ink">
                    {r.licenseStatus}
                  </span>
                </div>
                <h2 className="mt-1.5 font-serif text-base font-semibold text-forest">{r.title}</h2>
                <p className="text-xs text-ink-muted">
                  {r.source} · Kỹ năng: {r.skill} · {r.duration}
                </p>
                <p className="mt-1 text-xs text-ink">{r.topic}</p>
                <p className="mt-1 text-[11px] text-ink-muted">
                  Trạng thái phụ đề/transcript: {r.subtitleTranscriptStatus} · Xác minh: {r.verifiedDate}
                </p>
              </div>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="jb-btn-secondary inline-flex shrink-0 items-center gap-1.5 px-3 text-xs font-semibold"
              >
                Mở nguồn <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
