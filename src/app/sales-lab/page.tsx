"use client";

import React, { useState } from "react";
import { Send, Store, Volume2 } from "lucide-react";
import { SALES_LAB_SCENARIOS } from "@/data/resources";
import { DemoBadge } from "@/components/DemoBadge";
import { useLearning } from "@/context/LearningContext";
import { speakEnglish } from "@/lib/speech";

export default function SalesLabPage() {
  const { profile } = useLearning();
  const [selectedId, setSelectedId] = useState(SALES_LAB_SCENARIOS[0].id);
  const [replyInput, setReplyInput] = useState("");
  const [history, setHistory] = useState<{ role: "partner" | "you"; text: string }[]>([]);

  const scenario = SALES_LAB_SCENARIOS.find((s) => s.id === selectedId) ?? SALES_LAB_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setHistory([]);
    setReplyInput("");
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyInput.trim()) return;
    const nextPartner =
      history.length === 0
        ? scenario.followUpLineEn
        : "Thank you for the clear and respectful conversation! (Hết 2 lượt kịch bản Demo — Phase 2 nối Gemini để nhập vai linh hoạt theo câu trả lời thật.)";
    setHistory((prev) => [
      ...prev,
      { role: "you", text: replyInput.trim() },
      { role: "partner", text: nextPartner },
    ]);
    setReplyInput("");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Store className="h-3.5 w-3.5 text-forest" /> Ethical Sales &amp; Business Simulation
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Phòng Tập Bán Hàng &amp; Thương Lượng
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Giao tiếp trung thực, tôn trọng quyền từ chối của khách hàng — tuyệt đối không dùng chiêu trò thao túng.
        </p>
        <div className="mt-2">
          <DemoBadge label="Chế độ Demo (Phase 1) — Phase 2 nối Gemini chấm đủ 8 tiêu chí bán hàng đạo đức" />
        </div>
      </div>

      {/* Scenario Picker */}
      <div className="grid gap-2 sm:grid-cols-2">
        {SALES_LAB_SCENARIOS.map((sc) => {
          const active = sc.id === scenario.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc.id)}
              className={`rounded-xl border p-3.5 text-left transition ${
                active ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink hover:border-gold"
              }`}
            >
              <span className={`text-[11px] font-semibold ${active ? "text-gold-soft" : "text-forest"}`}>
                {sc.level} · {sc.roleTitleEn}
              </span>
              <p className="mt-0.5 font-serif text-sm font-semibold">{sc.roleTitleVi}</p>
            </button>
          );
        })}
      </div>

      {/* Active Roleplay Box */}
      <div className="jb-card-gold space-y-4 p-5">
        <div className="rounded-xl bg-parchment/80 p-3.5 text-xs">
          <p className="font-semibold text-forest">Bối cảnh: {scenario.contextVi}</p>
          <p className="mt-1 text-ink-muted">
            <strong>Chiến lược đạo đức:</strong> {scenario.keyTipVi}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {scenario.rubricFocus.map((r) => (
              <span key={r} className="rounded-full bg-card px-2 py-0.5 text-[11px] text-forest border border-book-border">
                {r}
              </span>
            ))}
          </div>
        </div>

        {/* Opening partner line */}
        <div className="space-y-2.5">
          <div className="rounded-xl border border-book-border bg-parchment/60 p-3.5 text-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase text-forest">{scenario.roleTitleEn}</p>
                <p className="mt-1 text-ink">&ldquo;{scenario.openingLineEn}&rdquo;</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(scenario.openingLineEn, {
                    accent: profile.accentPreference,
                    rate: profile.speechRate,
                  })
                }
                className="shrink-0 rounded-lg border border-book-border bg-card p-1.5 text-forest"
                aria-label="Nghe khách nói"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {history.map((h, i) => (
            <div
              key={i}
              className={`rounded-xl p-3.5 text-sm ${
                h.role === "you"
                  ? "ml-8 bg-forest text-card"
                  : "border border-book-border bg-parchment/60 text-ink"
              }`}
            >
              {h.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex gap-2">
          <input
            value={replyInput}
            onChange={(e) => setReplyInput(e.target.value)}
            placeholder="Nhập câu phản hồi lịch sự, rõ ràng của bạn bằng tiếng Anh..."
            className="flex-1 rounded-xl border border-book-border bg-card px-3.5 py-2.5 text-sm"
          />
          <button type="submit" className="jb-btn-primary inline-flex items-center gap-1.5 px-4 text-sm">
            <Send className="h-4 w-4 text-gold-soft" /> Trả lời
          </button>
        </form>
      </div>
    </div>
  );
}
