"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ALL_QUESTS } from "@/data/quests";
import { SEED_VOCABULARY } from "@/data/vocabulary";
import { applyVocabReview, isDueForReview } from "@/lib/srs";
import {
  ActiveQuestDraft,
  AssessmentRecord,
  DiaryEntry,
  DurationMode,
  LearningProfileState,
  MainLevel,
  MistakeItem,
  Quest,
  QuestAttemptSummary,
  SkillKey,
  SkillScore,
  SubLevel,
  VocabItem,
} from "@/types/learning";

const STORAGE_KEY = "jb_english_quest_profile_v1";

function createInitialSkills(): Record<SkillKey, SkillScore> {
  const defs: { key: SkillKey; labelVi: string; missing: string }[] = [
    { key: "listening", labelVi: "Nghe hiểu (Listening)", missing: "Chưa có bài nghe được kiểm chứng" },
    { key: "speaking", labelVi: "Nói & Phản xạ (Speaking)", missing: "Cần bài nói có chấm thực tế (Phase 2/3 AI hoặc tự kiểm)" },
    { key: "reading", labelVi: "Đọc hiểu (Reading)", missing: "Chưa hoàn thành bài đọc kiểm chứng" },
    { key: "writing", labelVi: "Viết & Nhật ký (Writing)", missing: "Chưa có bài viết nộp trong bài kiểm tra" },
    { key: "pronunciation", labelVi: "Phát âm & IPA (Pronunciation)", missing: "Chưa có dữ liệu âm thanh đủ để chấm phát âm" },
    { key: "vocabulary", labelVi: "Từ vựng (Vocabulary)", missing: "Chưa có đủ lượt kiểm tra Active Recall" },
    { key: "grammar", labelVi: "Ngữ pháp ứng dụng (Grammar)", missing: "Chưa làm bài kiểm tra ngữ pháp" },
    { key: "communication", labelVi: "Giao tiếp thực tế (Communication)", missing: "Chưa hoàn thành tình huống hội thoại" },
    { key: "professional", labelVi: "Tiếng Anh chuyên ngành (Professional)", missing: "Chưa hoàn thành Quest chuyên ngành 07–18" },
  ];

  const out = {} as Record<SkillKey, SkillScore>;
  for (const d of defs) {
    out[d.key] = {
      skillKey: d.key,
      labelVi: d.labelVi,
      sublevel: "Unknown",
      score: null,
      confidence: "insufficient",
      evidenceCount: 0,
      lastAssessedAt: null,
      missingEvidenceNote: d.missing,
    };
  }
  return out;
}

export function createInitialProfile(): LearningProfileState {
  return {
    displayName: "Duyên",
    onboarded: false,
    placementCompleted: false,
    estimatedOverallLevel: "Unknown",
    preferredDuration: 15,
    accentPreference: "en-GB",
    speechRate: 0.92,
    xp: 0,
    coins: 0,
    privacy: {
      allowDiaryAiByDefault: false, // STRICTLY OFF BY DEFAULT
      autoSaveMistakes: true,
      saveDiaryLocally: true,
    },
    skills: createInitialSkills(),
    completedQuestIds: [],
    questHistory: [],
    lastResult: null,
    activeDraft: null,
    vocabProgress: {},
    customVocab: [],
    diaryEntries: [],
    mistakes: [],
    assessments: [],
    readingBookmarks: {},
    completedReadingIds: [],
    unlockedAchievementIds: [],
  };
}

function scoreToSublevel(score: number): SubLevel {
  if (score < 28) return "A1.1";
  if (score < 40) return "A1.2";
  if (score < 50) return "A1.3";
  if (score < 58) return "A2.1";
  if (score < 66) return "A2.2";
  if (score < 74) return "A2.3";
  if (score < 80) return "B1.1";
  if (score < 86) return "B1.2";
  if (score < 91) return "B1.3";
  if (score < 95) return "B2.1";
  if (score < 98) return "B2.2";
  return "B2.3";
}

function scoreToMainLevel(score: number): MainLevel {
  if (score < 50) return "A1";
  if (score < 74) return "A2";
  if (score < 90) return "B1";
  return "B2";
}

function evaluateAchievements(state: LearningProfileState): string[] {
  const unlocked = new Set(state.unlockedAchievementIds);
  if (state.placementCompleted) unlocked.add("ach-placement");
  if (state.questHistory.some((q) => q.passed)) unlocked.add("ach-first-quest");

  const totalVocabReviews = Object.values(state.vocabProgress).reduce(
    (sum, p) => sum + p.reviewCount,
    0
  );
  if (totalVocabReviews >= 5) unlocked.add("ach-vocab-master");
  if (state.diaryEntries.length >= 1) unlocked.add("ach-diary");

  const countDone = (lvl: MainLevel) =>
    ALL_QUESTS.filter((q) => q.worldLevel === lvl && state.completedQuestIds.includes(q.id)).length;
  if (countDone("A1") >= 5) unlocked.add("ach-world-a1");
  if (countDone("A2") >= 5) unlocked.add("ach-world-a2");
  if (countDone("B1") >= 5) unlocked.add("ach-world-b1");

  const passedGatePapers = new Set(
    state.assessments
      .filter((a) => a.type === "level_gate_mock" && a.passedGateRule)
      .map((a) => a.paperVersion)
  );
  if (countDone("B2") >= 5 && passedGatePapers.size >= 2) {
    unlocked.add("ach-b2-champion");
  }
  return Array.from(unlocked);
}

interface LearningContextValue {
  profile: LearningProfileState;
  hydrated: boolean;
  isOffline: boolean;
  allVocab: VocabItem[];
  dueVocabCount: number;
  recommendedQuest: Quest;
  completeOnboarding: (duration: DurationMode, accent: "en-GB" | "en-US") => void;
  setPreferredDuration: (duration: DurationMode) => void;
  updateSettings: (patch: Partial<LearningProfileState>) => void;
  updatePrivacy: (patch: Partial<LearningProfileState["privacy"]>) => void;
  savePlacementResult: (skillScores: Partial<Record<SkillKey, number>>, writingSample?: string) => void;
  saveQuestDraft: (draft: ActiveQuestDraft | null) => void;
  completeQuestAttempt: (
    quest: Quest,
    payload: {
      durationMode: DurationMode;
      bossScorePercent: number;
      skillHits: Partial<Record<SkillKey, { correct: number; total: number }>>;
      writingSample?: string;
      speakingSample?: string;
      mistakesFound?: Omit<MistakeItem, "id" | "createdAt" | "resolved">[];
    }
  ) => QuestAttemptSummary;
  reviewVocab: (
    vocabId: string,
    channel: "recognition" | "active" | "listening",
    quality: "again" | "good" | "easy"
  ) => void;
  addCustomVocab: (item: Omit<VocabItem, "id">) => void;
  addDiaryEntry: (entry: Omit<DiaryEntry, "id" | "createdAt">) => void;
  deleteDiaryEntry: (id: string) => void;
  addMistake: (mistake: Omit<MistakeItem, "id" | "createdAt" | "resolved">) => void;
  toggleMistakeResolved: (id: string) => void;
  saveAssessmentRecord: (record: Omit<AssessmentRecord, "id" | "completedAt">) => void;
  toggleReadingBookmark: (readingId: string, paragraphId: string) => void;
  markReadingCompleted: (readingId: string, scorePercent: number) => void;
  importProfileJson: (jsonText: string) => boolean;
  resetProfile: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<LearningProfileState>(() => createInitialProfile());
  const [hydrated, setHydrated] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<LearningProfileState>;
        const base = createInitialProfile();
        setProfile({
          ...base,
          ...parsed,
          privacy: { ...base.privacy, ...(parsed.privacy ?? {}) },
          skills: { ...base.skills, ...(parsed.skills ?? {}) },
        });
      }
    } catch {
      // Ignore corrupt storage and use clean default
    }
    setHydrated(true);

    const syncOnline = () => setIsOffline(!navigator.onLine);
    syncOnline();
    window.addEventListener("online", syncOnline);
    window.addEventListener("offline", syncOnline);
    return () => {
      window.removeEventListener("online", syncOnline);
      window.removeEventListener("offline", syncOnline);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Storage quota full fallback ignored cleanly
    }
  }, [profile, hydrated]);

  const allVocab = useMemo(() => {
    const existingKeys = new Set(
      SEED_VOCABULARY.map((v) => `${v.word.toLowerCase()}|${v.pos}|${v.sense}`)
    );
    const uniqueCustom = profile.customVocab.filter(
      (c) => !existingKeys.has(`${c.word.toLowerCase()}|${c.pos}|${c.sense}`)
    );
    return [...SEED_VOCABULARY, ...uniqueCustom];
  }, [profile.customVocab]);

  const dueVocabCount = useMemo(() => {
    return allVocab.filter((v) => isDueForReview(profile.vocabProgress[v.id])).length;
  }, [allVocab, profile.vocabProgress]);

  const recommendedQuest = useMemo(() => {
    if (profile.activeDraft) {
      const draftQ = ALL_QUESTS.find((q) => q.id === profile.activeDraft?.questId);
      if (draftQ) return draftQ;
    }
    const targetLevel: MainLevel =
      profile.estimatedOverallLevel === "Unknown" ? "A1" : profile.estimatedOverallLevel;
    const sameLevelUnfinished = ALL_QUESTS.find(
      (q) => q.worldLevel === targetLevel && !profile.completedQuestIds.includes(q.id)
    );
    if (sameLevelUnfinished) return sameLevelUnfinished;
    const anyUnfinished = ALL_QUESTS.find((q) => !profile.completedQuestIds.includes(q.id));
    return anyUnfinished ?? ALL_QUESTS[0];
  }, [profile.activeDraft, profile.estimatedOverallLevel, profile.completedQuestIds]);

  const updateWithAchievements = (
    updater: (prev: LearningProfileState) => LearningProfileState
  ) => {
    setProfile((prev) => {
      const next = updater(prev);
      return {
        ...next,
        unlockedAchievementIds: evaluateAchievements(next),
      };
    });
  };

  const completeOnboarding = (duration: DurationMode, accent: "en-GB" | "en-US") => {
    updateWithAchievements((prev) => ({
      ...prev,
      onboarded: true,
      preferredDuration: duration,
      accentPreference: accent,
    }));
  };

  const setPreferredDuration = (duration: DurationMode) => {
    setProfile((prev) => ({ ...prev, preferredDuration: duration }));
  };

  const updateSettings = (patch: Partial<LearningProfileState>) => {
    updateWithAchievements((prev) => ({ ...prev, ...patch }));
  };

  const updatePrivacy = (patch: Partial<LearningProfileState["privacy"]>) => {
    setProfile((prev) => ({
      ...prev,
      privacy: { ...prev.privacy, ...patch },
    }));
  };

  const savePlacementResult = (
    skillScores: Partial<Record<SkillKey, number>>,
    writingSample?: string
  ) => {
    const now = new Date().toISOString();
    updateWithAchievements((prev) => {
      const nextSkills = { ...prev.skills };
      const numericScores: number[] = [];

      (Object.keys(skillScores) as SkillKey[]).forEach((key) => {
        const val = skillScores[key];
        if (typeof val === "number") {
          numericScores.push(val);
          nextSkills[key] = {
            ...nextSkills[key],
            score: val,
            sublevel: scoreToSublevel(val),
            confidence: "low", // Placement alone is an initial estimate, not verified mastery
            evidenceCount: nextSkills[key].evidenceCount + 1,
            lastAssessedAt: now,
            missingEvidenceNote:
              "Mới có ước lượng đầu vào — cần thêm bài Quest & Boss Test để xác minh.",
          };
        }
      });

      if (writingSample && writingSample.trim().split(/\s+/).length >= 10) {
        const wordCount = writingSample.trim().split(/\s+/).length;
        const estWrite = Math.min(82, Math.max(40, 35 + wordCount));
        numericScores.push(estWrite);
        nextSkills.writing = {
          ...nextSkills.writing,
          score: estWrite,
          sublevel: scoreToSublevel(estWrite),
          confidence: "low",
          evidenceCount: nextSkills.writing.evidenceCount + 1,
          lastAssessedAt: now,
          missingEvidenceNote: "Bài viết đầu vào đang chấm ước lượng độ dài/từ — chờ chấm sâu Phase 2.",
        };
      }

      // Speaking & Pronunciation explicitly stay Insufficient Evidence until voice/AI check
      nextSkills.speaking = {
        ...nextSkills.speaking,
        missingEvidenceNote: "Placement cơ bản chưa thu âm chấm nói — vẫn ghi nhận Chưa đủ dữ liệu.",
      };
      nextSkills.pronunciation = {
        ...nextSkills.pronunciation,
        missingEvidenceNote: "Cần dữ liệu âm thanh thật (Phase 3) để chấm phát âm.",
      };

      const avg =
        numericScores.length > 0
          ? Math.round(numericScores.reduce((a, b) => a + b, 0) / numericScores.length)
          : 45;

      return {
        ...prev,
        onboarded: true,
        placementCompleted: true,
        estimatedOverallLevel: scoreToMainLevel(avg),
        skills: nextSkills,
        xp: prev.xp + 30,
        coins: prev.coins + 10,
      };
    });
  };

  const saveQuestDraft = (draft: ActiveQuestDraft | null) => {
    setProfile((prev) => ({ ...prev, activeDraft: draft }));
  };

  const completeQuestAttempt: LearningContextValue["completeQuestAttempt"] = (quest, payload) => {
    const passed = payload.bossScorePercent >= 70;
    const xpEarned = passed ? quest.xpReward : Math.round(quest.xpReward * 0.4);
    const coinsEarned = passed ? quest.coinReward : Math.round(quest.coinReward * 0.3);
    const now = new Date().toISOString();

    const summary: QuestAttemptSummary = {
      questId: quest.id,
      questTitle: quest.titleVi,
      completedAt: now,
      durationMode: payload.durationMode,
      bossScorePercent: payload.bossScorePercent,
      passed,
      xpEarned,
      coinsEarned,
      writingSample: payload.writingSample,
      speakingSample: payload.speakingSample,
    };

    updateWithAchievements((prev) => {
      const nextSkills = { ...prev.skills };

      // Update skills tested during this quest
      const touched = new Set<SkillKey>([
        ...quest.focusSkills,
        ...(Object.keys(payload.skillHits) as SkillKey[]),
      ]);
      touched.forEach((key) => {
        // Never fabricate pronunciation score without real audio analysis
        if (key === "pronunciation") return;
        const hit = payload.skillHits[key];
        const earnedPct = hit && hit.total > 0 ? Math.round((hit.correct / hit.total) * 100) : payload.bossScorePercent;
        const currentSkill = nextSkills[key];
        const blended =
          currentSkill.score === null ? earnedPct : Math.round(currentSkill.score * 0.6 + earnedPct * 0.4);
        const nextEv = currentSkill.evidenceCount + 1;
        // Honest sublevel cap: completing an A1 quest at 100% proves up to that Quest's sublevel, never auto-jumps to B2!
        const SUBLEVEL_ORDER: SubLevel[] = [
          "A1.1", "A1.2", "A1.3", "A2.1", "A2.2", "A2.3",
          "B1.1", "B1.2", "B1.3", "B2.1", "B2.2", "B2.3",
        ];
        const prevRank = currentSkill.sublevel === "Unknown" ? -1 : SUBLEVEL_ORDER.indexOf(currentSkill.sublevel);
        const questRank = SUBLEVEL_ORDER.indexOf(quest.sublevel);
        const earnedSublevel =
          earnedPct >= 70
            ? SUBLEVEL_ORDER[Math.max(prevRank, questRank)]
            : currentSkill.sublevel === "Unknown"
              ? quest.sublevel
              : currentSkill.sublevel;
        nextSkills[key] = {
          ...currentSkill,
          score: blended,
          sublevel: earnedSublevel,
          evidenceCount: nextEv,
          confidence: nextEv >= 3 ? "medium" : "low",
          lastAssessedAt: now,
          missingEvidenceNote:
            nextEv >= 3
              ? "Đã có nhiều lượt luyện tập; cần Level Gate Boss Test để xác nhận vượt cấp."
              : "Cần thêm 1–2 Quest hoặc bài thi mới để tăng độ tin cậy.",
        };
      });

      const nextCompleted =
        passed && !prev.completedQuestIds.includes(quest.id)
          ? [...prev.completedQuestIds, quest.id]
          : prev.completedQuestIds;

      const addedMistakes: MistakeItem[] =
        prev.privacy.autoSaveMistakes && payload.mistakesFound
          ? payload.mistakesFound.map((m, idx) => ({
              ...m,
              id: `mst-${Date.now()}-${idx}`,
              createdAt: now,
              resolved: false,
            }))
          : [];

      return {
        ...prev,
        xp: prev.xp + xpEarned,
        coins: prev.coins + coinsEarned,
        completedQuestIds: nextCompleted,
        questHistory: [summary, ...prev.questHistory].slice(0, 60),
        lastResult: summary,
        activeDraft: null,
        skills: nextSkills,
        mistakes: [...addedMistakes, ...prev.mistakes].slice(0, 120),
      };
    });

    return summary;
  };

  const reviewVocab: LearningContextValue["reviewVocab"] = (vocabId, channel, quality) => {
    updateWithAchievements((prev) => {
      const updated = applyVocabReview(prev.vocabProgress[vocabId], vocabId, channel, quality);
      return {
        ...prev,
        xp: prev.xp + (quality === "again" ? 2 : 5),
        vocabProgress: {
          ...prev.vocabProgress,
          [vocabId]: updated,
        },
      };
    });
  };

  const addCustomVocab: LearningContextValue["addCustomVocab"] = (item) => {
    updateWithAchievements((prev) => ({
      ...prev,
      customVocab: [
        {
          ...item,
          id: `v-custom-${Date.now()}`,
        },
        ...prev.customVocab,
      ],
    }));
  };

  const addDiaryEntry: LearningContextValue["addDiaryEntry"] = (entry) => {
    const now = new Date().toISOString();
    updateWithAchievements((prev) => ({
      ...prev,
      xp: prev.xp + 15,
      diaryEntries: [
        {
          ...entry,
          id: `diary-${Date.now()}`,
          createdAt: now,
        },
        ...prev.diaryEntries,
      ],
    }));
  };

  const deleteDiaryEntry = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      diaryEntries: prev.diaryEntries.filter((e) => e.id !== id),
    }));
  };

  const addMistake: LearningContextValue["addMistake"] = (mistake) => {
    setProfile((prev) => ({
      ...prev,
      mistakes: [
        {
          ...mistake,
          id: `mst-${Date.now()}`,
          createdAt: new Date().toISOString(),
          resolved: false,
        },
        ...prev.mistakes,
      ],
    }));
  };

  const toggleMistakeResolved = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      mistakes: prev.mistakes.map((m) => (m.id === id ? { ...m, resolved: !m.resolved } : m)),
    }));
  };

  const saveAssessmentRecord: LearningContextValue["saveAssessmentRecord"] = (record) => {
    const now = new Date().toISOString();
    updateWithAchievements((prev) => {
      const nextSkills = { ...prev.skills };
      const mapPct: [SkillKey, number][] = [
        ["listening", Math.round((record.sectionScores.listening / 25) * 100)],
        ["reading", Math.round((record.sectionScores.reading / 15) * 100)],
        ["writing", Math.round((record.sectionScores.writing / 15) * 100)],
        ["grammar", Math.round((record.sectionScores.grammar / 10) * 100)],
        ["vocabulary", Math.round((record.sectionScores.vocabulary / 10) * 100)],
      ];
      mapPct.forEach(([k, pct]) => {
        nextSkills[k] = {
          ...nextSkills[k],
          score: pct,
          sublevel: scoreToSublevel(pct),
          evidenceCount: nextSkills[k].evidenceCount + 1,
          confidence: record.passedGateRule ? "verified" : "medium",
          lastAssessedAt: now,
          missingEvidenceNote: record.passedGateRule
            ? "Đạt chuẩn đề thi tổng hợp nội bộ."
            : "Cần đạt >= 70% kỹ năng này ở cả 2 bộ đề mới.",
        };
      });

      return {
        ...prev,
        assessments: [
          {
            ...record,
            id: `asm-${Date.now()}`,
            completedAt: now,
          },
          ...prev.assessments,
        ],
        skills: nextSkills,
        xp: prev.xp + 50,
        coins: prev.coins + 25,
      };
    });
  };

  const toggleReadingBookmark = (readingId: string, paragraphId: string) => {
    setProfile((prev) => {
      const cur = prev.readingBookmarks[readingId] ?? [];
      const next = cur.includes(paragraphId)
        ? cur.filter((p) => p !== paragraphId)
        : [...cur, paragraphId];
      return {
        ...prev,
        readingBookmarks: {
          ...prev.readingBookmarks,
          [readingId]: next,
        },
      };
    });
  };

  const markReadingCompleted = (readingId: string, scorePercent: number) => {
    const now = new Date().toISOString();
    updateWithAchievements((prev) => {
      const prevRead = prev.skills.reading;
      const blended = prevRead.score === null ? scorePercent : Math.round(prevRead.score * 0.5 + scorePercent * 0.5);
      return {
        ...prev,
        xp: prev.xp + 25,
        coins: prev.coins + 10,
        completedReadingIds: prev.completedReadingIds.includes(readingId)
          ? prev.completedReadingIds
          : [...prev.completedReadingIds, readingId],
        skills: {
          ...prev.skills,
          reading: {
            ...prevRead,
            score: blended,
            sublevel: scoreToSublevel(blended),
            evidenceCount: prevRead.evidenceCount + 1,
            confidence: prevRead.evidenceCount + 1 >= 3 ? "medium" : "low",
            lastAssessedAt: now,
          },
        },
      };
    });
  };

  const importProfileJson = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as LearningProfileState;
      if (!parsed || typeof parsed !== "object" || !parsed.skills) return false;
      const base = createInitialProfile();
      setProfile({
        ...base,
        ...parsed,
        privacy: { ...base.privacy, ...(parsed.privacy ?? {}) },
        skills: { ...base.skills, ...(parsed.skills ?? {}) },
      });
      return true;
    } catch {
      return false;
    }
  };

  const resetProfile = () => {
    const clean = createInitialProfile();
    setProfile(clean);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <LearningContext.Provider
      value={{
        profile,
        hydrated,
        isOffline,
        allVocab,
        dueVocabCount,
        recommendedQuest,
        completeOnboarding,
        setPreferredDuration,
        updateSettings,
        updatePrivacy,
        savePlacementResult,
        saveQuestDraft,
        completeQuestAttempt,
        reviewVocab,
        addCustomVocab,
        addDiaryEntry,
        deleteDiaryEntry,
        addMistake,
        toggleMistakeResolved,
        saveAssessmentRecord,
        toggleReadingBookmark,
        markReadingCompleted,
        importProfileJson,
        resetProfile,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error("useLearning must be used inside LearningProvider");
  return ctx;
}
