"use client";

import React, { useState } from "react";
import { Bookmark, BookOpen, CheckCircle2, Eye, EyeOff, Lock, Volume2 } from "lucide-react";
import { READING_PASSAGES } from "@/data/readings";
import { useLearning } from "@/context/LearningContext";
import { speakEnglish, stopSpeaking } from "@/lib/speech";

export default function ReadingLibraryPage() {
  const {
    profile,
    toggleReadingBookmark,
    markReadingCompleted,
    addCustomVocab,
  } = useLearning();

  const [selectedId, setSelectedId] = useState(READING_PASSAGES[0].id);
  const [showTranslation, setShowTranslation] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [inTestMode, setInTestMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const passage = READING_PASSAGES.find((p) => p.id === selectedId) ?? READING_PASSAGES[0];
  const bookmarks = profile.readingBookmarks[passage.id] ?? [];

  const handleSwitchPassage = (id: string) => {
    stopSpeaking();
    setSelectedId(id);
    setSelectedWord(null);
    setInTestMode(false);
    setAnswers({});
    setSubmittedScore(null);
    setShowTranslation(false);
  };

  const handleSubmitTest = () => {
    let correct = 0;
    passage.comprehensionQuestions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const pct = Math.round((correct / passage.comprehensionQuestions.length) * 100);
    setSubmittedScore(pct);
    markReadingCompleted(passage.id, pct);
  };

  const glossaryEntry = selectedWord ? passage.glossary[selectedWord] : null;

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <BookOpen className="h-3.5 w-3.5 text-forest" /> Adaptive Reading Library · Offline OK
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Thư Viện Đọc Thích Ứng (A1–B2)
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Chạm vào từ gạch chân để tra nghĩa &amp; lưu ngay vào Vault. Bản dịch sẽ <strong>tự động khóa</strong> khi bạn bấm làm bài kiểm tra đọc hiểu.
        </p>
      </div>

      {/* Passage Selector */}
      <div className="grid gap-2 sm:grid-cols-2">
        {READING_PASSAGES.map((p) => {
          const active = p.id === passage.id;
          const done = profile.completedReadingIds.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSwitchPassage(p.id)}
              className={`rounded-xl border p-3.5 text-left transition ${
                active ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink hover:border-gold"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className={active ? "text-gold-soft font-semibold" : "text-forest font-semibold"}>
                  {p.sublevel} · {p.topic}
                </span>
                {done && <CheckCircle2 className={`h-4 w-4 ${active ? "text-gold-soft" : "text-moss"}`} />}
              </div>
              <p className="mt-1 font-serif text-sm font-semibold">{p.title}</p>
            </button>
          );
        })}
      </div>

      {/* Active Reading Surface */}
      <div className="jb-card-gold space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-book-border pb-3">
          <div>
            <p className="text-xs font-semibold text-gold">{passage.sourceName}</p>
            <h2 className="font-serif text-xl font-semibold text-forest">{passage.title}</h2>
            <p className="text-[11px] text-ink-muted">{passage.licenseNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                speakEnglish(passage.paragraphs.map((p) => p.en).join(" "), {
                  accent: profile.accentPreference,
                  rate: profile.speechRate,
                })
              }
              className="jb-btn-secondary inline-flex h-9 min-h-0 items-center gap-1.5 px-3 text-xs font-semibold"
            >
              <Volume2 className="h-3.5 w-3.5" /> Nghe đọc to
            </button>
            {!inTestMode ? (
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className="jb-btn-secondary inline-flex h-9 min-h-0 items-center gap-1.5 px-3 text-xs"
              >
                {showTranslation ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showTranslation ? "Ẩn dịch" : "Hiện dịch"}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg bg-forest/10 px-2.5 py-1 text-xs font-medium text-forest">
                <Lock className="h-3.5 w-3.5" /> Đã khóa bản dịch trong bài test
              </span>
            )}
          </div>
        </div>

        {/* Paragraphs with interactive glossary lookup */}
        <div className="space-y-4">
          {passage.paragraphs.map((para) => {
            const isBookmarked = bookmarks.includes(para.id);
            const tokens = para.en.split(/(\s+)/);
            return (
              <div
                key={para.id}
                className={`rounded-xl border p-4 ${
                  isBookmarked ? "border-gold bg-gold-soft/20" : "border-book-border/70 bg-parchment/45"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm leading-relaxed text-ink">
                    {tokens.map((tok, i) => {
                      const clean = tok.toLowerCase().replace(/[^a-z-]/g, "");
                      if (clean && passage.glossary[clean] && !inTestMode) {
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setSelectedWord(clean);
                              setSavedNotice(null);
                            }}
                            className="mx-0.5 inline border-b border-dashed border-forest font-medium text-forest hover:bg-gold-soft/60"
                          >
                            {tok}
                          </button>
                        );
                      }
                      return <span key={i}>{tok}</span>;
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleReadingBookmark(passage.id, para.id)}
                    className={`shrink-0 rounded-lg p-1.5 ${
                      isBookmarked ? "text-gold" : "text-ink-muted hover:text-forest"
                    }`}
                    aria-label="Đánh dấu đoạn văn"
                  >
                    <Bookmark className="h-4 w-4" fill={isBookmarked ? "currentColor" : "none"} />
                  </button>
                </div>
                {showTranslation && !inTestMode && (
                  <p className="mt-2 border-t border-book-border/60 pt-2 text-xs text-ink-muted">
                    {para.vi}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Tap-Word Glossary Popover */}
        {glossaryEntry && selectedWord && !inTestMode && (
          <div className="rounded-xl border border-gold bg-card p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-serif text-base font-semibold text-forest">{selectedWord}</span>{" "}
                <span className="font-mono text-xs text-ink-muted">{glossaryEntry.ipa}</span>
                <p className="mt-1 text-sm font-medium text-ink">{glossaryEntry.vi}</p>
                <p className="text-xs text-ink-muted">EN: {glossaryEntry.en}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  addCustomVocab({
                    word: selectedWord,
                    pos: "word",
                    sense: glossaryEntry.vi,
                    cefr: passage.level,
                    viMeaning: glossaryEntry.vi,
                    enDefinition: glossaryEntry.en,
                    ipa: glossaryEntry.ipa,
                    example: `Encountered in "${passage.title}"`,
                    collocations: [],
                    topic: passage.topic,
                    source: passage.sourceName,
                  });
                  setSavedNotice(`Đã lưu "${selectedWord}" vào Kho Từ Vựng!`);
                }}
                className="jb-btn-secondary px-3 text-xs font-semibold"
              >
                + Lưu vào Vault
              </button>
            </div>
            {savedNotice && <p className="mt-2 text-xs font-medium text-moss">{savedNotice}</p>}
          </div>
        )}

        {/* Switch to Comprehension Test */}
        {!inTestMode ? (
          <div className="space-y-3 pt-2">
            <p className="rounded-xl bg-muted-paper/60 p-3 text-xs text-ink">
              <strong>Câu hỏi suy ngẫm (Discussion):</strong> {passage.discussionQuestionEn}
            </p>
            <button
              type="button"
              onClick={() => {
                setShowTranslation(false);
                setSelectedWord(null);
                setInTestMode(true);
              }}
              className="jb-btn-primary w-full px-5 text-sm sm:text-base"
            >
              Khóa bản dịch &amp; Làm bài kiểm tra đọc hiểu
            </button>
          </div>
        ) : (
          <div className="space-y-4 border-t border-book-border pt-4">
            <h3 className="font-serif text-lg font-semibold text-forest">Kiểm tra đọc hiểu</h3>
            {passage.comprehensionQuestions.map((q, idx) => (
              <div key={q.id} className="space-y-2">
                <p className="text-sm font-semibold text-ink">
                  Câu {idx + 1}. {q.prompt}
                </p>
                {q.options.map((opt, oi) => {
                  const selected = answers[q.id] === oi;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submittedScore !== null}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                      className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm ${
                        selected
                          ? "border-forest bg-forest text-card font-medium"
                          : "border-book-border bg-card hover:border-gold"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
                {submittedScore !== null && (
                  <p className="rounded-lg bg-parchment p-2.5 text-xs text-ink">{q.explanationVi}</p>
                )}
              </div>
            ))}

            {submittedScore === null ? (
              <button
                type="button"
                disabled={passage.comprehensionQuestions.some((q) => answers[q.id] === undefined)}
                onClick={handleSubmitTest}
                className="jb-btn-primary w-full px-5 text-sm"
              >
                Nộp bài kiểm tra đọc hiểu
              </button>
            ) : (
              <div className="rounded-xl bg-moss/15 p-4 text-center">
                <p className="font-serif text-lg font-semibold text-forest">
                  Kết quả đọc hiểu: {submittedScore}% (+25 XP, +10 Coin)
                </p>
                <button
                  type="button"
                  onClick={() => setInTestMode(false)}
                  className="mt-2 text-xs font-semibold text-forest underline"
                >
                  Mở lại chế độ đọc &amp; tra từ
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
