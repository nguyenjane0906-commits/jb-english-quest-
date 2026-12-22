import { VocabProgress } from "@/types/learning";

export function createInitialVocabProgress(vocabId: string): VocabProgress {
  return {
    vocabId,
    recognitionMastery: 0,
    activeUsageMastery: 0,
    listeningMastery: 0,
    status: "new",
    intervalDays: 0,
    easeFactor: 2.5,
    mistakeCount: 0,
    reviewCount: 0,
    nextReviewAt: new Date().toISOString(),
    lastReviewedAt: null,
  };
}

/**
 * Pure logic Spaced Repetition (SM-2 adapted) — 0 AI calls.
 * Strictly requires evidence across recognition + active usage + listening
 * before marking a word "mastered" (never mastered just from viewing).
 */
export function applyVocabReview(
  current: VocabProgress | undefined,
  vocabId: string,
  channel: "recognition" | "active" | "listening",
  quality: "again" | "good" | "easy"
): VocabProgress {
  const prev = current ?? createInitialVocabProgress(vocabId);
  const now = new Date();
  const delta = quality === "again" ? -20 : quality === "good" ? 35 : 50;

  let recognitionMastery = prev.recognitionMastery;
  let activeUsageMastery = prev.activeUsageMastery;
  let listeningMastery = prev.listeningMastery;

  if (channel === "recognition") {
    recognitionMastery = Math.max(0, Math.min(100, recognitionMastery + delta));
  } else if (channel === "active") {
    activeUsageMastery = Math.max(0, Math.min(100, activeUsageMastery + delta));
  } else {
    listeningMastery = Math.max(0, Math.min(100, listeningMastery + delta));
  }

  let intervalDays = prev.intervalDays;
  let easeFactor = prev.easeFactor;
  let mistakeCount = prev.mistakeCount;

  if (quality === "again") {
    intervalDays = 1;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
    mistakeCount += 1;
  } else if (quality === "good") {
    intervalDays = prev.reviewCount === 0 ? 1 : prev.reviewCount === 1 ? 3 : Math.round(intervalDays * easeFactor);
  } else {
    intervalDays = prev.reviewCount === 0 ? 2 : Math.round(Math.max(2, intervalDays) * (easeFactor + 0.15));
    easeFactor = Math.min(3.0, Number((easeFactor + 0.1).toFixed(2)));
  }

  const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  // Strict mastery rule: must prove recognition >= 80, active usage >= 70, and listening >= 60
  const isMastered =
    recognitionMastery >= 80 && activeUsageMastery >= 70 && listeningMastery >= 60;
  const status: VocabProgress["status"] = isMastered
    ? "mastered"
    : prev.reviewCount >= 1
      ? "review"
      : "learning";

  return {
    vocabId,
    recognitionMastery,
    activeUsageMastery,
    listeningMastery,
    status,
    intervalDays,
    easeFactor,
    mistakeCount,
    reviewCount: prev.reviewCount + 1,
    nextReviewAt: nextDate.toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}

export function isDueForReview(progress: VocabProgress | undefined): boolean {
  if (!progress) return true;
  return new Date(progress.nextReviewAt).getTime() <= Date.now();
}
