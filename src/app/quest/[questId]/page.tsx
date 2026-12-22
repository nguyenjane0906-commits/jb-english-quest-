"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Lock,
  Mic,
  Square,
  Volume2,
} from "lucide-react";
import { getQuestById } from "@/data/quests";
import { useLearning } from "@/context/LearningContext";
import { releaseMediaStream, speakEnglish, stopSpeaking } from "@/lib/speech";
import { DemoBadge } from "@/components/DemoBadge";
import { DurationMode, MistakeItem, SkillKey } from "@/types/learning";

type StepKind =
  | "story_recall"
  | "vocab_phrases"
  | "grammar"
  | "listening"
  | "reading"
  | "speaking"
  | "writing"
  | "boss_test";

function QuestPlayerInner() {
  const params = useParams<{ questId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { profile, saveQuestDraft, completeQuestAttempt, addCustomVocab } = useLearning();

  const quest = getQuestById(params.questId);
  const modeParam = Number(searchParams.get("mode"));
  const durationMode: DurationMode =
    modeParam === 5 || modeParam === 15 || modeParam === 30 || modeParam === 60
      ? modeParam
      : profile.preferredDuration;

  // Build steps dynamically according to duration mode (5' Micro -> 60' Deep)
  const steps: { kind: StepKind; labelVi: string }[] = useMemo(() => {
    if (durationMode === 5) {
      return [
        { kind: "story_recall", labelVi: "Tình huống & Nhớ lại" },
        { kind: "vocab_phrases", labelVi: "Từ vựng & Cụm cốt lõi" },
        { kind: "boss_test", labelVi: "Mini Boss Test (Bắt buộc)" },
      ];
    }
    if (durationMode === 15) {
      return [
        { kind: "story_recall", labelVi: "Tình huống & Nhớ lại" },
        { kind: "vocab_phrases", labelVi: "Từ vựng & Cụm thông dụng" },
        { kind: "grammar", labelVi: "Ngữ pháp ứng dụng" },
        { kind: "listening", labelVi: "Nghe hiểu & Shadowing" },
        { kind: "speaking", labelVi: "Phản xạ Nói (Demo)" },
        { kind: "boss_test", labelVi: "Mini Boss Test (Bắt buộc)" },
      ];
    }
    return [
      { kind: "story_recall", labelVi: "Tình huống & Nhớ lại" },
      { kind: "vocab_phrases", labelVi: "Từ vựng & Cụm thông dụng" },
      { kind: "grammar", labelVi: "Ngữ pháp ứng dụng" },
      { kind: "listening", labelVi: "Nghe hiểu & Shadowing" },
      { kind: "reading", labelVi: "Đọc hiểu ngắn" },
      { kind: "speaking", labelVi: "Phản xạ Nói (Demo)" },
      { kind: "writing", labelVi: "Viết thực chiến" },
      { kind: "boss_test", labelVi: "Final Boss Test (Bắt buộc)" },
    ];
  }, [durationMode]);

  const initialDraft =
    profile.activeDraft && quest && profile.activeDraft.questId === quest.id
      ? profile.activeDraft
      : null;

  const [stepIndex, setStepIndex] = useState<number>(
    initialDraft ? Math.min(initialDraft.stepIndex, steps.length - 1) : 0
  );
  const [answers, setAnswers] = useState<Record<string, number>>(initialDraft?.answers ?? {});
  const [writingText, setWritingText] = useState<string>(initialDraft?.writingText ?? "");
  const [speakingText, setSpeakingText] = useState<string>(initialDraft?.speakingText ?? "");
  const [showRecallSample, setShowRecallSample] = useState(false);
  const [showListeningSub, setShowListeningSub] = useState(false);
  const [showReadingVi, setShowReadingVi] = useState(false);
  const [showSpeakHint, setShowSpeakHint] = useState(false);
  const [savedVocabWords, setSavedVocabWords] = useState<string[]>([]);

  // Safe Push-to-talk Mic check
  const [micActive, setMicActive] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
      releaseMediaStream(streamRef.current);
      streamRef.current = null;
    };
  }, []);

  // Autosave on every step or answer change
  useEffect(() => {
    if (!quest) return;
    saveQuestDraft({
      questId: quest.id,
      durationMode,
      stepIndex,
      updatedAt: new Date().toISOString(),
      answers,
      writingText,
      speakingText,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quest?.id, durationMode, stepIndex, answers, writingText, speakingText]);

  if (!quest) {
    return (
      <div className="jb-card p-6 text-center">
        <p className="font-serif text-lg text-forest">Không tìm thấy Quest này.</p>
        <button
          type="button"
          onClick={() => router.push("/adventure")}
          className="jb-btn-primary mt-4 px-5 text-sm"
        >
          Quay về Bản đồ Phiêu lưu
        </button>
      </div>
    );
  }

  const currentStep = steps[stepIndex] ?? steps[0];

  const handleToggleMic = async () => {
    if (micActive) {
      releaseMediaStream(streamRef.current);
      streamRef.current = null;
      setMicActive(false);
      setMicNote("Đã dừng micro an toàn (đã ngắt toàn bộ luồng thu âm). Bạn hãy ghi lại câu vừa nói vào khung chữ bên dưới để lưu minh chứng.");
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicNote("Trình duyệt không hỗ trợ micro — tự động dùng chế độ gõ chữ (Text fallback).");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setMicActive(true);
      setMicNote("Đang thu thử bằng micro cục bộ (chưa gửi AI ở Phase 1). Bấm Dừng ngay khi nói xong.");
    } catch {
      setMicNote("Quyền microphone đã bị từ chối — hệ thống tự chuyển êm sang chế độ gõ chữ (Text fallback).");
    }
  };

  const handleFinishQuest = () => {
    stopSpeaking();
    releaseMediaStream(streamRef.current);
    streamRef.current = null;

    const skillHits: Partial<Record<SkillKey, { correct: number; total: number }>> = {};
    const mistakesFound: Omit<MistakeItem, "id" | "createdAt" | "resolved">[] = [];

    let bossCorrect = 0;
    quest.bossQuestions.forEach((bq) => {
      const k = bq.skillTested;
      if (!skillHits[k]) skillHits[k] = { correct: 0, total: 0 };
      skillHits[k]!.total += 1;
      const picked = answers[bq.id];
      if (picked === bq.correctIndex) {
        bossCorrect += 1;
        skillHits[k]!.correct += 1;
      } else if (picked !== undefined) {
        mistakesFound.push({
          source: "quest",
          originalSnippet: `${bq.prompt} → Đã chọn: "${bq.options[picked]}"`,
          correctedSnippet: `Đáp án đúng: "${bq.options[bq.correctIndex]}"`,
          category: bq.skillTested,
          explanationVi: bq.explanationVi,
        });
      }
    });

    const bossScorePercent = Math.round((bossCorrect / quest.bossQuestions.length) * 100);
    completeQuestAttempt(quest, {
      durationMode,
      bossScorePercent,
      skillHits,
      writingSample: writingText.trim() || undefined,
      speakingSample: speakingText.trim() || undefined,
      mistakesFound,
    });
    router.push("/results");
  };

  const bossAllAnswered = quest.bossQuestions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Top Focus Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            releaseMediaStream(streamRef.current);
            router.push("/home");
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-forest"
        >
          <ArrowLeft className="h-4 w-4" /> Dừng &amp; Tự động lưu
        </button>
        <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
          {quest.id} · Bước {stepIndex + 1}/{steps.length} · {durationMode}&apos;
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted-paper">
        <div
          className="h-full rounded-full bg-forest transition-all"
          style={{ width: `${Math.round(((stepIndex + 1) / steps.length) * 100)}%` }}
        />
      </div>

      {/* Step Content Card */}
      <div className="jb-card space-y-5 p-5 sm:p-7">
        <div className="border-b border-book-border pb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            {currentStep.labelVi}
          </p>
          <h1 className="mt-1 font-serif text-xl font-semibold text-forest">
            {quest.titleVi}
          </h1>
        </div>

        {/* STEP 1: STORY & RECALL */}
        {currentStep.kind === "story_recall" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-gold/50 bg-parchment/70 p-4">
              <p className="text-xs font-semibold uppercase text-forest">Tình huống ({quest.zone})</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">{quest.storyVi}</p>
              <p className="mt-2 text-xs italic text-ink-muted">{quest.storyEn}</p>
            </div>

            <div className="rounded-xl border border-book-border bg-card p-4">
              <p className="text-xs font-semibold uppercase text-moss">Gợi nhớ kiến thức cũ (Active Recall)</p>
              <p className="mt-1.5 text-sm font-medium text-ink">{quest.recallPrompt.questionVi}</p>
              <button
                type="button"
                onClick={() => setShowRecallSample((v) => !v)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-forest underline"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showRecallSample ? "Ẩn gợi ý mẫu" : "Tự nghĩ 5 giây rồi bấm xem gợi ý"}
              </button>
              {showRecallSample && (
                <div className="mt-2.5 rounded-lg bg-parchment p-3 text-sm">
                  <p className="text-xs text-ink-muted">Gợi ý: {quest.recallPrompt.hintEn}</p>
                  <p className="mt-1 font-medium text-forest">{quest.recallPrompt.sampleAnswerEn}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: VOCAB & PHRASES */}
        {currentStep.kind === "vocab_phrases" && (
          <div className="space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Từ vựng cốt lõi (bấm loa để nghe phát âm)
              </p>
              {quest.vocab.map((v) => {
                const isSaved = savedVocabWords.includes(v.word);
                return (
                  <div key={v.word} className="rounded-xl border border-book-border bg-parchment/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-lg font-semibold text-forest">{v.word}</span>
                        <span className="font-mono text-xs text-ink-muted">{v.ipa}</span>
                        <span className="rounded bg-muted-paper px-1.5 py-0.5 text-[11px]">{v.pos}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(`${v.word}. ${v.example}`, {
                              accent: profile.accentPreference,
                              rate: profile.speechRate,
                            })
                          }
                          className="jb-btn-secondary inline-flex h-9 min-h-0 items-center gap-1 px-2.5 text-xs"
                        >
                          <Volume2 className="h-3.5 w-3.5" /> Nghe
                        </button>
                        <button
                          type="button"
                          disabled={isSaved}
                          onClick={() => {
                            addCustomVocab({
                              word: v.word,
                              pos: v.pos,
                              sense: v.viMeaning,
                              cefr: quest.worldLevel,
                              viMeaning: v.viMeaning,
                              enDefinition: v.enDefinition,
                              ipa: v.ipa,
                              example: v.example,
                              collocations: [v.collocation],
                              topic: quest.projectTag,
                              source: `Quest ${quest.id}`,
                            });
                            setSavedVocabWords((prev) => [...prev, v.word]);
                          }}
                          className="rounded-lg border border-gold/60 bg-card px-2.5 py-1 text-xs font-medium text-forest disabled:opacity-50"
                        >
                          {isSaved ? "✓ Đã lưu Vault" : "+ Lưu Vault"}
                        </button>
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-ink">{v.viMeaning}</p>
                    <p className="mt-1 text-xs text-ink-muted">EN: {v.enDefinition}</p>
                    <p className="mt-1.5 text-sm italic text-forest">&ldquo;{v.example}&rdquo;</p>
                    <p className="mt-1 text-xs text-ink-muted">Cụm hay đi kèm: <strong>{v.collocation}</strong></p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Cụm giao tiếp dùng được ngay
              </p>
              {quest.phrases.map((p) => (
                <div key={p.phrase} className="rounded-xl border border-gold/50 bg-card p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-forest">&ldquo;{p.phrase}&rdquo;</p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(p.phrase, {
                          accent: profile.accentPreference,
                          rate: profile.speechRate,
                        })
                      }
                      className="shrink-0 rounded-lg border border-book-border p-1.5 text-forest"
                      aria-label="Nghe cụm câu"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-ink">{p.viMeaning}</p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">Ngữ cảnh: {p.context}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: GRAMMAR */}
        {currentStep.kind === "grammar" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-gold/50 bg-parchment/70 p-4">
              <p className="font-serif text-base font-semibold text-forest">{quest.grammarFocus.ruleTitle}</p>
              <p className="mt-1.5 rounded-lg bg-card px-3 py-2 font-mono text-xs text-forest">
                {quest.grammarFocus.formula}
              </p>
              <p className="mt-2 text-sm text-ink-muted">{quest.grammarFocus.explanationVi}</p>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-ink">{quest.grammarFocus.exercise.prompt}</p>
              {quest.grammarFocus.exercise.options.map((opt, idx) => {
                const picked = answers[quest.grammarFocus.exercise.id];
                const isSelected = picked === idx;
                const isRight = idx === quest.grammarFocus.exercise.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [quest.grammarFocus.exercise.id]: idx }))
                    }
                    className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                      isSelected
                        ? isRight
                          ? "border-moss bg-moss/15 font-semibold text-forest"
                          : "border-err bg-err/10 text-err"
                        : "border-book-border bg-card hover:border-gold"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
              {answers[quest.grammarFocus.exercise.id] !== undefined && (
                <p className="rounded-lg bg-parchment p-3 text-xs text-ink">
                  <strong>Giải thích:</strong> {quest.grammarFocus.exercise.explanationVi}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 4: LISTENING */}
        {currentStep.kind === "listening" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-gold/60 bg-parchment/70 p-4">
              <p className="text-xs font-semibold text-forest">
                Người nói: {quest.listeningScript.speaker} (Thử nghe không phụ đề trước 1 lượt)
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(quest.listeningScript.textEn, {
                      accent: profile.accentPreference,
                      rate: 0.88,
                    })
                  }
                  className="jb-btn-secondary inline-flex items-center gap-2 px-4 text-sm font-semibold"
                >
                  <Volume2 className="h-4 w-4 text-forest" /> Nghe chậm (0.88x)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(quest.listeningScript.textEn, {
                      accent: profile.accentPreference,
                      rate: 1.0,
                    })
                  }
                  className="jb-btn-secondary inline-flex items-center gap-2 px-3.5 text-xs"
                >
                  Tốc độ tự nhiên (1.0x)
                </button>
                <button
                  type="button"
                  onClick={() => setShowListeningSub((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs text-ink-muted underline"
                >
                  {showListeningSub ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showListeningSub ? "Ẩn phụ đề" : "Xem phụ đề & Shadowing"}
                </button>
              </div>
              {showListeningSub && (
                <div className="mt-3 space-y-1 rounded-lg bg-card p-3 text-sm">
                  <p className="font-medium text-forest">&ldquo;{quest.listeningScript.textEn}&rdquo;</p>
                  <p className="text-xs text-ink-muted">{quest.listeningScript.viSummary}</p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-ink">{quest.listeningScript.gistQuestion.prompt}</p>
              {quest.listeningScript.gistQuestion.options.map((opt, idx) => {
                const picked = answers[quest.listeningScript.gistQuestion.id];
                const isSelected = picked === idx;
                const isRight = idx === quest.listeningScript.gistQuestion.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [quest.listeningScript.gistQuestion.id]: idx,
                      }))
                    }
                    className={`w-full rounded-xl border px-4 py-3 text-left text-sm ${
                      isSelected
                        ? isRight
                          ? "border-moss bg-moss/15 font-semibold text-forest"
                          : "border-err bg-err/10 text-err"
                        : "border-book-border bg-card hover:border-gold"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
              {answers[quest.listeningScript.gistQuestion.id] !== undefined && (
                <p className="rounded-lg bg-parchment p-3 text-xs text-ink">
                  {quest.listeningScript.gistQuestion.explanationVi}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 5: READING */}
        {currentStep.kind === "reading" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold text-forest">{quest.readingSnippet.title}</h2>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(quest.readingSnippet.textEn, {
                    accent: profile.accentPreference,
                    rate: profile.speechRate,
                  })
                }
                className="jb-btn-secondary inline-flex h-9 min-h-0 items-center gap-1.5 px-3 text-xs"
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe đọc mẫu
              </button>
            </div>
            <p className="rounded-xl border border-book-border bg-parchment/60 p-4 text-sm leading-relaxed text-ink">
              {quest.readingSnippet.textEn}
            </p>
            <button
              type="button"
              onClick={() => setShowReadingVi((v) => !v)}
              className="text-xs font-medium text-forest underline"
            >
              {showReadingVi ? "Ẩn bản dịch tiếng Việt" : "Bật/tắt bản dịch tham khảo"}
            </button>
            {showReadingVi && (
              <p className="rounded-xl bg-muted-paper/70 p-3.5 text-sm text-ink-muted">
                {quest.readingSnippet.viTranslation}
              </p>
            )}
          </div>
        )}

        {/* STEP 6: SPEAKING (DEMO + SAFE PUSH-TO-TALK) */}
        {currentStep.kind === "speaking" && (
          <div className="space-y-4">
            <DemoBadge
              compact
              label="Phòng Nói Demo — Chưa kết nối Gemini Live (Phase 2/3 sẽ chấm giọng nói thật)"
            />
            <div className="rounded-xl border border-gold/60 bg-parchment/70 p-4">
              <p className="text-xs font-semibold text-forest">Người đối thoại nói:</p>
              <p className="mt-1 font-serif text-base text-ink">
                &ldquo;{quest.speakingPrompt.partnerLineEn}&rdquo;
              </p>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(quest.speakingPrompt.partnerLineEn, {
                    accent: profile.accentPreference,
                    rate: 0.9,
                  })
                }
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-forest underline"
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe câu hỏi này
              </button>
            </div>

            <p className="text-sm text-ink">{quest.speakingPrompt.taskVi}</p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleMic}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-sm font-semibold ${
                  micActive
                    ? "border-err bg-err text-card"
                    : "border-gold bg-gold-soft/60 text-forest"
                }`}
              >
                {micActive ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {micActive ? "Dừng micro ngay" : "Bật thử Micro (Push-to-talk)"}
              </button>
              <button
                type="button"
                onClick={() => setShowSpeakHint((v) => !v)}
                className="text-xs font-medium text-forest underline"
              >
                {showSpeakHint ? "Ẩn gợi ý bí từ" : "Gợi ý khi bí từ"}
              </button>
            </div>

            {micNote && <p className="text-xs text-ink-muted">{micNote}</p>}

            {showSpeakHint && (
              <div className="rounded-xl bg-muted-paper/70 p-3 text-xs">
                <p><strong>Gợi ý mở câu:</strong> {quest.speakingPrompt.starterHintEn}</p>
                <p className="mt-1 text-forest"><strong>Câu mẫu tham khảo:</strong> {quest.speakingPrompt.sampleReplyEn}</p>
              </div>
            )}

            <textarea
              value={speakingText}
              onChange={(e) => setSpeakingText(e.target.value)}
              rows={3}
              placeholder="Gõ lại câu trả lời của bạn (chế độ Text fallback) để lưu minh chứng..."
              className="w-full rounded-xl border border-book-border bg-parchment/40 p-3 text-sm"
            />
          </div>
        )}

        {/* STEP 7: WRITING */}
        {currentStep.kind === "writing" && (
          <div className="space-y-4">
            <p className="text-sm font-medium text-ink">{quest.writingPrompt.taskVi}</p>
            <textarea
              value={writingText}
              onChange={(e) => setWritingText(e.target.value)}
              rows={4}
              placeholder="Viết câu trả lời tiếng Anh của bạn tại đây..."
              className="w-full rounded-xl border border-book-border bg-parchment/40 p-3.5 text-sm"
            />
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>
                Số từ hiện tại:{" "}
                <strong className="text-forest">
                  {writingText.trim() ? writingText.trim().split(/\s+/).length : 0}
                </strong>{" "}
                / tối thiểu {quest.writingPrompt.minWords} từ
              </span>
            </div>
            <details className="rounded-xl border border-book-border bg-parchment/50 p-3 text-xs">
              <summary className="cursor-pointer font-semibold text-forest">
                Xem bài mẫu đối chiếu sau khi tự viết
              </summary>
              <p className="mt-2 italic text-ink">{quest.writingPrompt.exampleEn}</p>
            </details>
          </div>
        )}

        {/* FINAL STEP: MANDATORY MINI BOSS TEST (FRESH UNSEEN QUESTIONS, HINTS & TRANSLATION LOCKED) */}
        {currentStep.kind === "boss_test" && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 rounded-xl border border-forest/30 bg-forest/5 p-3 text-xs text-forest">
              <Lock className="h-4 w-4 shrink-0" />
              <span>
                <strong>Mini Boss Test (Đề mới):</strong> Bản dịch và gợi ý đã được khóa cho đến khi bạn nộp bài. Đạt &ge; 70% để hoàn thành Quest này.
              </span>
            </div>

            {quest.bossQuestions.map((bq, qIdx) => (
              <div key={bq.id} className="space-y-2 border-b border-book-border/60 pb-4 last:border-0">
                <p className="text-sm font-semibold text-ink">
                  Câu {qIdx + 1}. {bq.prompt}
                </p>
                <div className="space-y-2">
                  {bq.options.map((opt, idx) => {
                    const selected = answers[bq.id] === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [bq.id]: idx }))}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm ${
                          selected
                            ? "border-forest bg-forest text-card font-medium"
                            : "border-book-border bg-card hover:border-gold"
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && <CheckCircle2 className="h-4 w-4 text-gold-soft" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Navigation Row — ONE Clear Primary CTA */}
        <div className="flex items-center justify-between gap-3 pt-2">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setStepIndex((i) => Math.max(0, i - 1));
              }}
              className="jb-btn-secondary px-4 text-sm"
            >
              Quay lại
            </button>
          ) : (
            <span />
          )}

          {currentStep.kind === "boss_test" ? (
            <button
              type="button"
              disabled={!bossAllAnswered}
              onClick={handleFinishQuest}
              className="jb-btn-primary flex-1 px-5 text-sm sm:text-base"
            >
              Nộp Mini Boss Test &amp; Xem kết quả
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setStepIndex((i) => Math.min(steps.length - 1, i + 1));
              }}
              className="jb-btn-primary flex-1 px-5 text-sm sm:text-base"
            >
              Tiếp tục bước kế tiếp
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function QuestPlayerPage() {
  return (
    <Suspense
      fallback={
        <div className="jb-card p-6 text-center text-sm text-forest">
          Đang tải Quest...
        </div>
      }
    >
      <QuestPlayerInner />
    </Suspense>
  );
}
