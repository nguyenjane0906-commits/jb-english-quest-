"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, ShieldCheck, Volume2 } from "lucide-react";
import { LEVEL_GATE_MOCK_PAPERS } from "@/data/placement";
import { useLearning } from "@/context/LearningContext";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { DemoBadge } from "@/components/DemoBadge";

export default function AssessmentPage() {
  const { profile, saveAssessmentRecord } = useLearning();
  const [selectedPaper, setSelectedPaper] = useState<1 | 2 | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [speakingText, setSpeakingText] = useState("");
  const [writingText, setWritingText] = useState("");
  const [result, setResult] = useState<{
    total: number;
    passed: boolean;
    sections: { listening: number; speaking: number; reading: number; writing: number; grammar: number; vocabulary: number };
  } | null>(null);

  const paper = selectedPaper
    ? LEVEL_GATE_MOCK_PAPERS.find((p) => p.paperVersion === selectedPaper)
    : null;

  const handleSubmit = () => {
    if (!paper) return;
    stopSpeaking();

    const scoreGroup = (qs: typeof paper.listening, maxPts: number) => {
      const hit = qs.filter((q) => answers[q.id] === q.correctIndex).length;
      return Math.round((hit / qs.length) * maxPts);
    };

    const listening = scoreGroup(paper.listening, 25);
    const reading = scoreGroup(paper.reading, 15);
    const grammar = scoreGroup(paper.grammar, 10);
    const vocabulary = scoreGroup(paper.vocabulary, 10);

    // Phase 1 transparent estimate for Writing/Speaking (never pretends AI live voice graded pronunciation)
    const wWords = writingText.trim() ? writingText.trim().split(/\s+/).length : 0;
    const sWords = speakingText.trim() ? speakingText.trim().split(/\s+/).length : 0;
    const writing = Math.min(15, Math.round((Math.min(wWords, 45) / 45) * 15));
    const speaking = Math.min(25, Math.round((Math.min(sWords, 35) / 35) * 25));

    const total = listening + speaking + reading + writing + grammar + vocabulary;
    const passed =
      total >= 80 &&
      listening / 25 >= 0.7 &&
      speaking / 25 >= 0.7 &&
      reading / 15 >= 0.7 &&
      writing / 15 >= 0.7 &&
      grammar / 10 >= 0.7 &&
      vocabulary / 10 >= 0.7;

    const sections = { listening, speaking, reading, writing, grammar, vocabulary };
    setResult({ total, passed, sections });
    saveAssessmentRecord({
      type: "level_gate_mock",
      targetLevel: "B2",
      paperVersion: paper.paperVersion,
      sectionScores: sections,
      totalScore: total,
      passedGateRule: passed,
      isDemoSimulatedSpeaking: true,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-forest" /> Boss Test &amp; Mastery Engine · Rubric Nội Bộ 100 Điểm
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Kiểm Tra Tổng Hợp &amp; Vượt Cấp (Level Gate)
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Đây là rubric nội bộ của JANE BÉ, <strong>không phải chứng chỉ CEFR, Cambridge hay IELTS chính thức</strong>. Điều kiện mở khóa cấp: Tổng <strong>&ge; 80/100</strong>, mỗi kỹ năng <strong>&ge; 70%</strong>, vượt qua <strong>2 bộ đề mới độc lập</strong>.
        </p>
      </div>

      {/* Rubric Summary Grid */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {[
          ["Listening", "25đ"],
          ["Speaking", "25đ"],
          ["Reading", "15đ"],
          ["Writing", "15đ"],
          ["Grammar", "10đ"],
          ["Vocab", "10đ"],
        ].map(([name, pts]) => (
          <div key={name} className="jb-card p-3 text-center">
            <p className="text-[11px] text-ink-muted">{name}</p>
            <p className="font-serif text-base font-semibold text-forest">{pts}</p>
          </div>
        ))}
      </div>

      {!paper ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {LEVEL_GATE_MOCK_PAPERS.map((p) => {
              const past = profile.assessments.find((a) => a.paperVersion === p.paperVersion);
              return (
                <div key={p.paperVersion} className="jb-card-gold flex flex-col justify-between p-5">
                  <div>
                    <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                      Đề số {p.paperVersion}
                    </span>
                    <h2 className="mt-2 font-serif text-lg font-semibold text-forest">{p.titleVi}</h2>
                    {past && (
                      <p className="mt-1.5 text-xs text-ink-muted">
                        Lần gần nhất: <strong className="text-forest">{past.totalScore}/100</strong> ({past.passedGateRule ? "Đạt ngưỡng" : "Chưa đạt ngưỡng"})
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPaper(p.paperVersion);
                      setAnswers({});
                      setSpeakingText("");
                      setWritingText("");
                      setResult(null);
                    }}
                    className="jb-btn-primary mt-4 w-full px-4 text-sm"
                  >
                    Bắt đầu làm Bộ đề {p.paperVersion}
                  </button>
                </div>
              );
            })}
          </div>
          <DemoBadge label="Phase 1: Nghe/Đọc/Ngữ pháp/Từ vựng chấm thật; Speaking/Writing tính ước lượng mô phỏng cho tới Phase 2 Gemini" />
        </div>
      ) : result ? (
        <div className="jb-card-gold space-y-4 p-6">
          <div className="text-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                result.passed ? "bg-moss/20 text-forest" : "bg-warn/15 text-warn"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {result.passed ? "ĐẠT NGƯỠNG BỘ ĐỀ NÀY (>= 80 & >= 70%/kỹ năng)" : "CHƯA ĐẠT NGƯỠNG LEVEL GATE"}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest">{result.total} / 100 điểm</h2>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            <div className="rounded-xl bg-parchment p-3">Listening: <strong>{result.sections.listening}/25</strong></div>
            <div className="rounded-xl bg-parchment p-3">Speaking (Demo): <strong>{result.sections.speaking}/25</strong></div>
            <div className="rounded-xl bg-parchment p-3">Reading: <strong>{result.sections.reading}/15</strong></div>
            <div className="rounded-xl bg-parchment p-3">Writing (Demo): <strong>{result.sections.writing}/15</strong></div>
            <div className="rounded-xl bg-parchment p-3">Grammar: <strong>{result.sections.grammar}/10</strong></div>
            <div className="rounded-xl bg-parchment p-3">Vocabulary: <strong>{result.sections.vocabulary}/10</strong></div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedPaper(null)}
            className="jb-btn-primary w-full px-5 text-sm"
          >
            Quay lại danh sách Bộ đề
          </button>
        </div>
      ) : (
        <div className="jb-card space-y-6 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-book-border pb-3">
            <h2 className="font-serif text-lg font-semibold text-forest">{paper.titleVi}</h2>
            <span className="inline-flex items-center gap-1 rounded-lg bg-forest/10 px-2.5 py-1 text-xs font-medium text-forest">
              <Lock className="h-3.5 w-3.5" /> Đã khóa gợi ý &amp; bản dịch
            </span>
          </div>

          {/* Listening */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">1. Listening (25 điểm)</h3>
            {paper.listening.map((q) => (
              <div key={q.id} className="space-y-2 rounded-xl border border-book-border p-4">
                <button
                  type="button"
                  onClick={() => speakEnglish(q.audioTextEn!, { accent: profile.accentPreference, rate: 0.92 })}
                  className="jb-btn-secondary inline-flex h-9 min-h-0 items-center gap-1.5 px-3 text-xs font-semibold"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe đoạn audio
                </button>
                <p className="text-sm font-medium">{q.prompt}</p>
                {q.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                    className={`w-full rounded-xl border px-3.5 py-2 text-left text-sm ${
                      answers[q.id] === idx ? "border-forest bg-forest text-card" : "border-book-border bg-card"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Reading */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">2. Reading (15 điểm)</h3>
            {paper.reading.map((q) => (
              <div key={q.id} className="space-y-2 rounded-xl border border-book-border p-4">
                <p className="rounded-lg bg-parchment/70 p-3 text-xs leading-relaxed text-ink">{q.context}</p>
                <p className="text-sm font-medium">{q.prompt}</p>
                {q.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                    className={`w-full rounded-xl border px-3.5 py-2 text-left text-sm ${
                      answers[q.id] === idx ? "border-forest bg-forest text-card" : "border-book-border bg-card"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Grammar + Vocab */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">3. Grammar (10đ) &amp; Vocabulary (10đ)</h3>
            {[...paper.grammar, ...paper.vocabulary].map((q) => (
              <div key={q.id} className="space-y-2 rounded-xl border border-book-border p-4">
                <p className="text-sm font-medium">{q.prompt}</p>
                {q.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                    className={`w-full rounded-xl border px-3.5 py-2 text-left text-sm ${
                      answers[q.id] === idx ? "border-forest bg-forest text-card" : "border-book-border bg-card"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Speaking + Writing */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">4. Speaking (25đ — Text fallback Demo)</h3>
            <p className="text-sm text-ink">{paper.speakingPromptEn}</p>
            <textarea
              value={speakingText}
              onChange={(e) => setSpeakingText(e.target.value)}
              rows={3}
              placeholder="Gõ câu trả lời Speaking (3–4 câu) để ghi nhận bản nháp..."
              className="w-full rounded-xl border border-book-border bg-parchment/40 p-3 text-sm"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">5. Writing (15đ)</h3>
            <p className="text-sm text-ink">{paper.writingPromptVi}</p>
            <textarea
              value={writingText}
              onChange={(e) => setWritingText(e.target.value)}
              rows={4}
              placeholder="Viết đoạn văn 40–70 từ tiếng Anh..."
              className="w-full rounded-xl border border-book-border bg-parchment/40 p-3 text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setSelectedPaper(null)}
              className="jb-btn-secondary px-4 text-sm"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="jb-btn-primary flex-1 px-5 text-sm sm:text-base"
            >
              Nộp bài &amp; Chấm theo Rubric 100 điểm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
