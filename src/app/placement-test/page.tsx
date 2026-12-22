"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Volume2 } from "lucide-react";
import { PLACEMENT_QUESTIONS } from "@/data/placement";
import { useLearning } from "@/context/LearningContext";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { SkillKey } from "@/types/learning";
import { CoinMascot } from "@/components/CoinMascot";

export default function PlacementTestPage() {
  const router = useRouter();
  const { profile, savePlacementResult } = useLearning();
  const [step, setStep] = useState(0); // 0..11 = questions, 12 = short writing, 13 = summary
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writingText, setWritingText] = useState("");
  const [showTranscriptFallback, setShowTranscriptFallback] = useState(false);
  const [computed, setComputed] = useState<Partial<Record<SkillKey, number>> | null>(null);

  const totalQuestions = PLACEMENT_QUESTIONS.length;
  const currentQ = step < totalQuestions ? PLACEMENT_QUESTIONS[step] : null;

  const handleSelect = (idx: number) => {
    if (!currentQ) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
  };

  const handleNext = () => {
    stopSpeaking();
    setShowTranscriptFallback(false);
    if (step < totalQuestions) {
      setStep((s) => s + 1);
      return;
    }
    // Calculate honest per-skill baseline
    const buckets: Record<string, { correct: number; total: number }> = {};
    PLACEMENT_QUESTIONS.forEach((q) => {
      const k = q.skillTested;
      if (!buckets[k]) buckets[k] = { correct: 0, total: 0 };
      buckets[k].total += 1;
      if (answers[q.id] === q.correctIndex) buckets[k].correct += 1;
    });

    const scores: Partial<Record<SkillKey, number>> = {};
    (Object.keys(buckets) as SkillKey[]).forEach((k) => {
      const b = buckets[k];
      scores[k] = Math.round((b.correct / b.total) * 100);
    });
    savePlacementResult(scores, writingText);
    setComputed(scores);
    setStep(totalQuestions + 1);
  };

  if (step === totalQuestions + 1 && computed) {
    return (
      <div className="mx-auto max-w-xl space-y-5 py-4">
        <div className="jb-card-gold p-6 text-center">
          <div className="mx-auto mb-3 flex justify-center">
            <CoinMascot size={56} />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-forest">
            Đã khởi tạo hồ sơ đầu vào của bạn
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Đây là mức ước lượng ban đầu cho các kỹ năng vừa làm. Các kỹ năng chưa có dữ liệu (như{" "}
            <strong>Speaking</strong> và <strong>Pronunciation</strong>) được ghi nhận trung thực là{" "}
            <em>Chưa đủ dữ liệu</em>.
          </p>
        </div>

        <div className="jb-card space-y-3 p-5">
          {(["listening", "vocabulary", "grammar", "reading"] as SkillKey[]).map((k) => (
            <div key={k} className="flex items-center justify-between border-b border-book-border/60 pb-2.5 last:border-0 last:pb-0">
              <span className="text-sm font-medium capitalize text-ink">{k}</span>
              <span className="rounded-full bg-forest/10 px-3 py-0.5 text-sm font-semibold text-forest">
                {computed[k] ?? 0}% (Ước lượng sơ bộ)
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between pt-1 text-xs text-ink-muted">
            <span>Speaking & Pronunciation</span>
            <span className="rounded-full bg-muted-paper px-2.5 py-0.5 font-medium">
              Unknown / Insufficient Evidence
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/home")}
          className="jb-btn-primary w-full px-5 text-base"
        >
          Vào màn hình Home & Bắt đầu Quest đầu tiên
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-5 py-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            router.push("/home");
          }}
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-forest"
        >
          <ArrowLeft className="h-4 w-4" /> Thoát về Home
        </button>
        <span className="text-xs font-medium text-forest">
          Bước {step + 1} / {totalQuestions + 1}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted-paper">
        <div
          className="h-full rounded-full bg-forest transition-all"
          style={{ width: `${Math.round(((step + 1) / (totalQuestions + 1)) * 100)}%` }}
        />
      </div>

      {currentQ ? (
        <div className="jb-card space-y-4 p-6">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="rounded-full bg-muted-paper px-2.5 py-0.5 font-medium uppercase text-forest">
              {currentQ.skillTested} · Mức {currentQ.targetLevel}
            </span>
            <span>Không bật dịch trong lúc đo</span>
          </div>

          {currentQ.audioTextEn && (
            <div className="rounded-xl border border-gold/60 bg-parchment/70 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(currentQ.audioTextEn!, {
                      accent: profile.accentPreference,
                      rate: profile.speechRate,
                    })
                  }
                  className="jb-btn-secondary inline-flex items-center gap-2 px-4 text-sm font-semibold"
                >
                  <Volume2 className="h-4 w-4 text-forest" /> Nghe câu hỏi
                </button>
                <button
                  type="button"
                  onClick={() => setShowTranscriptFallback((v) => !v)}
                  className="text-xs text-ink-muted underline"
                >
                  {showTranscriptFallback ? "Ẩn chữ dự phòng" : "Nếu thiết bị không có loa, xem chữ"}
                </button>
              </div>
              {showTranscriptFallback && (
                <p className="mt-3 text-sm italic text-ink">&ldquo;{currentQ.audioTextEn}&rdquo;</p>
              )}
            </div>
          )}

          {currentQ.context && (
            <div className="rounded-xl border border-book-border bg-parchment/70 p-4 text-sm leading-relaxed text-ink">
              {currentQ.context}
            </div>
          )}

          <h2 className="font-serif text-lg font-semibold text-forest">{currentQ.prompt}</h2>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const selected = answers[currentQ.id] === idx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                    selected
                      ? "border-forest bg-forest text-card font-medium"
                      : "border-book-border bg-card text-ink hover:border-gold"
                  }`}
                >
                  <span>{opt}</span>
                  {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-soft" />}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={answers[currentQ.id] === undefined}
            onClick={handleNext}
            className="jb-btn-primary mt-2 w-full px-5 text-base"
          >
            Tiếp tục
          </button>
        </div>
      ) : (
        <div className="jb-card space-y-4 p-6">
          <span className="inline-block rounded-full bg-muted-paper px-2.5 py-0.5 text-xs font-medium text-forest">
            WRITING · Bước cuối (tùy chọn)
          </span>
          <h2 className="font-serif text-xl font-semibold text-forest">
            Viết 2–3 câu ngắn bằng tiếng Anh giới thiệu công việc và mục tiêu của bạn
          </h2>
          <p className="text-xs text-ink-muted">
            Viết tự nhiên theo khả năng hiện tại — không cần tra từ điển. Bạn cũng có thể để trống nếu muốn làm sau.
          </p>
          <textarea
            value={writingText}
            onChange={(e) => setWritingText(e.target.value)}
            rows={4}
            placeholder="Ví dụ: Hi, I'm Duyen. I work as a freelance graphic designer and want to communicate confidently with clients..."
            className="w-full rounded-xl border border-book-border bg-parchment/50 p-3.5 text-sm text-ink"
          />
          <button
            type="button"
            onClick={handleNext}
            className="jb-btn-primary w-full px-5 text-base"
          >
            Hoàn tất Placement Test & Xem kết quả
          </button>
        </div>
      )}
    </div>
  );
}
