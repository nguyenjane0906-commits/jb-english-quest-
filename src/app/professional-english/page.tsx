"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import { PROFESSIONAL_MODULES } from "@/data/resources";
import { useLearning } from "@/context/LearningContext";

export default function ProfessionalEnglishPage() {
  const { profile } = useLearning();

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Briefcase className="h-3.5 w-3.5 text-forest" /> Career-First English · 18 Học Phần Từ Master Book Ed.02
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          18 Học Phần Tiếng Anh Chuyên Ngành
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Tất cả 18 học phần đều gắn trực tiếp vào dự án thực tế (Nhạt, JB Library, Creative Tools, AI, Freelance, Portfolio, Cuộc thi &amp; Hackathon) để tạo sản phẩm tiếng Anh thật.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {PROFESSIONAL_MODULES.map((m) => (
          <div key={m.code} className="jb-card flex flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-gold">Học phần {m.code}</span>
                <span className="text-[11px] text-ink-muted">{m.projects.join(" · ")}</span>
              </div>
              <h2 className="mt-1 font-serif text-base font-semibold text-forest">{m.title}</h2>
              <p className="mt-1 text-xs text-ink-muted">{m.focusVi}</p>
              <p className="mt-2 rounded-lg bg-parchment/70 px-2.5 py-1.5 text-[11px] text-forest">
                <strong>Sản phẩm EN đầu ra:</strong> {m.deliverableEn}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-book-border/60">
              {m.relatedQuestIds.map((qid) => {
                const done = profile.completedQuestIds.includes(qid);
                return (
                  <Link
                    key={qid}
                    href={`/quest/${qid}?mode=${profile.preferredDuration}`}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${
                      done
                        ? "bg-moss/20 text-forest"
                        : "bg-forest text-card hover:bg-forest-hover"
                    }`}
                  >
                    {qid} <ArrowRight className="h-3 w-3" />
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
