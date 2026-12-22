"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Library, Plus, RotateCw, Search, Volume2 } from "lucide-react";
import { useLearning } from "@/context/LearningContext";
import { isDueForReview } from "@/lib/srs";
import { speakEnglish } from "@/lib/speech";
import { MainLevel } from "@/types/learning";

export default function VocabularyPage() {
  const { profile, allVocab, dueVocabCount, reviewVocab, addCustomVocab } = useLearning();
  const [tab, setTab] = useState<"review" | "vault" | "add">("review");
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<MainLevel | "ALL">("ALL");

  // SRS Review state (pure logic, 0 AI calls)
  const dueList = useMemo(
    () => allVocab.filter((v) => isDueForReview(profile.vocabProgress[v.id])),
    [allVocab, profile.vocabProgress]
  );
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [channel, setChannel] = useState<"recognition" | "active" | "listening">("recognition");
  const [activeSentence, setActiveSentence] = useState("");

  // Add custom word form
  const [newWord, setNewWord] = useState("");
  const [newMeaning, setNewMeaning] = useState("");
  const [newExample, setNewExample] = useState("");
  const [newLevel, setNewLevel] = useState<MainLevel>("A2");
  const [addedMsg, setAddedMsg] = useState<string | null>(null);

  const currentCard = dueList[cardIdx % Math.max(1, dueList.length)];
  const currentProgress = currentCard ? profile.vocabProgress[currentCard.id] : undefined;

  const filteredVault = useMemo(() => {
    return allVocab.filter((v) => {
      const matchLvl = levelFilter === "ALL" || v.cefr === levelFilter;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        v.word.toLowerCase().includes(q) ||
        v.viMeaning.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q);
      return matchLvl && matchQ;
    });
  }, [allVocab, levelFilter, search]);

  const handleGrade = (quality: "again" | "good" | "easy") => {
    if (!currentCard) return;
    reviewVocab(currentCard.id, channel, quality);
    setRevealed(false);
    setActiveSentence("");
    setCardIdx((i) => i + 1);
  };

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;
    addCustomVocab({
      word: newWord.trim(),
      pos: "phrase/word",
      sense: newMeaning.trim(),
      cefr: newLevel,
      viMeaning: newMeaning.trim(),
      enDefinition: "Từ cá nhân bạn tự thêm vào Vault",
      ipa: "—",
      example: newExample.trim() || `I practiced using "${newWord.trim()}" today.`,
      collocations: [],
      topic: "Personal Vault",
      source: "User Added",
    });
    setAddedMsg(`Đã lưu "${newWord.trim()}" vào Kho Từ Vựng.`);
    setNewWord("");
    setNewMeaning("");
    setNewExample("");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Library className="h-3.5 w-3.5 text-forest" /> Master Vocabulary Vault · Logic SRS thuần (0đ API · Offline OK)
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Kho Từ Vựng &amp; Spaced Repetition
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Chỉ tính <strong>Mastered</strong> khi bạn đạt đủ cả 3 lớp bằng chứng: <em>Nhận biết (&ge;80%) + Dùng chủ động (&ge;70%) + Nghe hiểu (&ge;60%)</em>.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setTab("review")}
          className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold ${
            tab === "review" ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
          }`}
        >
          Ôn tập SRS ({dueVocabCount})
        </button>
        <button
          type="button"
          onClick={() => setTab("vault")}
          className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold ${
            tab === "vault" ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
          }`}
        >
          Tra cứu ({allVocab.length} mục)
        </button>
        <button
          type="button"
          onClick={() => setTab("add")}
          className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold ${
            tab === "add" ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
          }`}
        >
          + Thêm từ mới
        </button>
      </div>

      {/* TAB 1: SRS REVIEW */}
      {tab === "review" && (
        <div className="space-y-4">
          {dueList.length === 0 ? (
            <div className="jb-card-gold p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-moss" />
              <p className="mt-2 font-serif text-xl text-forest">Bạn đã ôn hết thẻ đến hạn hôm nay!</p>
              <p className="mt-1 text-sm text-ink-muted">
                Chuyển sang tab Tra cứu để xem thêm hoặc quay về Home chơi tiếp Quest.
              </p>
            </div>
          ) : (
            currentCard && (
              <div className="jb-card-gold space-y-4 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-forest/10 px-2.5 py-0.5 font-semibold text-forest">
                    {currentCard.cefr} · {currentCard.topic}
                  </span>
                  <div className="flex gap-1.5">
                    {(["recognition", "active", "listening"] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setChannel(c);
                          setRevealed(false);
                        }}
                        className={`rounded-lg px-2 py-1 text-[11px] font-medium ${
                          channel === c ? "bg-forest text-card" : "bg-muted-paper text-ink"
                        }`}
                      >
                        {c === "recognition" ? "Nhận biết" : c === "active" ? "Đặt câu" : "Nghe nhận diện"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Front of Card */}
                <div className="rounded-xl border border-book-border bg-parchment/70 p-5 text-center">
                  {channel === "listening" && !revealed ? (
                    <div className="space-y-2">
                      <p className="text-xs text-ink-muted">Bấm nghe rồi tự đoán nghĩa trước khi lật thẻ</p>
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(`${currentCard.word}. ${currentCard.example}`, {
                            accent: profile.accentPreference,
                            rate: profile.speechRate,
                          })
                        }
                        className="jb-btn-secondary inline-flex items-center gap-2 px-5 text-sm font-semibold"
                      >
                        <Volume2 className="h-4 w-4 text-forest" /> Nghe từ &amp; câu ví dụ
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="font-serif text-3xl font-semibold text-forest">{currentCard.word}</p>
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        {currentCard.ipa} · {currentCard.pos} · {currentCard.sense}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(currentCard.word, {
                            accent: profile.accentPreference,
                            rate: profile.speechRate,
                          })
                        }
                        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-forest underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Nghe phát âm
                      </button>
                    </>
                  )}
                </div>

                {channel === "active" && !revealed && (
                  <textarea
                    value={activeSentence}
                    onChange={(e) => setActiveSentence(e.target.value)}
                    rows={2}
                    placeholder={`Thử đặt 1 câu tiếng Anh có dùng từ "${currentCard.word}"...`}
                    className="w-full rounded-xl border border-book-border bg-card p-3 text-sm"
                  />
                )}

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="jb-btn-primary flex w-full items-center justify-center gap-2 text-base"
                  >
                    <RotateCw className="h-4 w-4 text-gold-soft" /> Lật thẻ kiểm tra đáp án
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-xl bg-parchment/80 p-4 text-sm space-y-1.5">
                      <p className="font-semibold text-forest">{currentCard.viMeaning}</p>
                      <p className="text-xs text-ink-muted">EN: {currentCard.enDefinition}</p>
                      <p className="italic text-ink">&ldquo;{currentCard.example}&rdquo;</p>
                      {currentCard.collocations.length > 0 && (
                        <p className="text-xs text-ink-muted">
                          Cụm hay đi kèm: <strong>{currentCard.collocations.join(" · ")}</strong>
                        </p>
                      )}
                      {currentProgress && (
                        <div className="mt-2 flex flex-wrap gap-2 pt-1 text-[11px] text-ink-muted">
                          <span>Nhận biết: {currentProgress.recognitionMastery}%</span>
                          <span>· Chủ động: {currentProgress.activeUsageMastery}%</span>
                          <span>· Nghe: {currentProgress.listeningMastery}%</span>
                          <span>· Trạng thái: <strong>{currentProgress.status}</strong></span>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleGrade("again")}
                        className="min-h-[44px] rounded-xl border border-err/50 bg-err/10 text-xs font-semibold text-err"
                      >
                        Quên · Ôn lại sớm
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGrade("good")}
                        className="min-h-[44px] rounded-xl border border-forest bg-forest text-xs font-semibold text-card"
                      >
                        Nhớ tốt (+SRS)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGrade("easy")}
                        className="min-h-[44px] rounded-xl border border-moss bg-moss/15 text-xs font-semibold text-forest"
                      >
                        Rất rõ · Giãn lịch
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* TAB 2: SEARCH VAULT */}
      {tab === "vault" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-ink-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm từ, nghĩa tiếng Việt hoặc chủ đề (Nhạt, Packaging, AI)..."
                className="w-full rounded-xl border border-book-border bg-card py-2.5 pr-3 pl-9 text-sm"
              />
            </div>
            <div className="flex gap-1.5">
              {(["ALL", "A1", "A2", "B1", "B2"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-xl border px-3 text-xs font-semibold ${
                    levelFilter === lvl ? "border-forest bg-forest text-card" : "border-book-border bg-card text-ink"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredVault.map((v) => {
              const prog = profile.vocabProgress[v.id];
              return (
                <div key={v.id} className="jb-card p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-lg font-semibold text-forest">{v.word}</span>
                        <span className="font-mono text-xs text-ink-muted">{v.ipa}</span>
                        <span className="rounded bg-muted-paper px-1.5 py-0.5 text-[11px]">{v.cefr}</span>
                        <span className="rounded bg-forest/10 px-2 py-0.5 text-[11px] font-medium text-forest">
                          {prog?.status ?? "new"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-ink">{v.viMeaning} <span className="text-xs font-normal text-ink-muted">({v.sense})</span></p>
                      <p className="mt-1 text-xs italic text-ink-muted">&ldquo;{v.example}&rdquo;</p>
                    </div>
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
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ADD WORD */}
      {tab === "add" && (
        <form onSubmit={handleAddWord} className="jb-card space-y-4 p-5">
          <h2 className="font-serif text-lg font-semibold text-forest">Thêm từ hoặc cụm từ mới vào Vault</h2>
          {addedMsg && (
            <p className="rounded-xl bg-moss/15 p-3 text-xs font-medium text-forest">{addedMsg}</p>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-ink-muted">Từ / Cụm tiếng Anh *</label>
              <input
                value={newWord}
                onChange={(e) => setNewWord(e.target.value)}
                required
                placeholder="vd: visual rhythm"
                className="mt-1 w-full rounded-xl border border-book-border bg-parchment/40 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-muted">Cấp độ ước lượng</label>
              <select
                value={newLevel}
                onChange={(e) => setNewLevel(e.target.value as MainLevel)}
                className="mt-1 w-full rounded-xl border border-book-border bg-parchment/40 px-3 py-2.5 text-sm"
              >
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-muted">Nghĩa tiếng Việt *</label>
            <input
              value={newMeaning}
              onChange={(e) => setNewMeaning(e.target.value)}
              required
              placeholder="vd: nhịp điệu thị giác trong bố cục"
              className="mt-1 w-full rounded-xl border border-book-border bg-parchment/40 px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-muted">Câu ví dụ tự đặt (tùy chọn)</label>
            <input
              value={newExample}
              onChange={(e) => setNewExample(e.target.value)}
              placeholder="vd: Consistent spacing creates clear visual rhythm."
              className="mt-1 w-full rounded-xl border border-book-border bg-parchment/40 px-3 py-2.5 text-sm"
            />
          </div>
          <button type="submit" className="jb-btn-primary inline-flex w-full items-center justify-center gap-2 text-sm">
            <Plus className="h-4 w-4 text-gold-soft" /> Lưu vào Vocabulary Vault
          </button>
        </form>
      )}
    </div>
  );
}
