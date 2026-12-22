export type MainLevel = "A1" | "A2" | "B1" | "B2";

export type SubLevel =
  | "A1.1"
  | "A1.2"
  | "A1.3"
  | "A2.1"
  | "A2.2"
  | "A2.3"
  | "B1.1"
  | "B1.2"
  | "B1.3"
  | "B2.1"
  | "B2.2"
  | "B2.3";

export type SkillKey =
  | "listening"
  | "speaking"
  | "reading"
  | "writing"
  | "pronunciation"
  | "vocabulary"
  | "grammar"
  | "communication"
  | "professional";

export type DurationMode = 5 | 15 | 30 | 60;

export type SemanticZone =
  | "Village"
  | "Market"
  | "Bakery"
  | "City"
  | "Studio"
  | "Library"
  | "Business District"
  | "Academy";

export interface SkillScore {
  skillKey: SkillKey;
  labelVi: string;
  sublevel: SubLevel | "Unknown";
  score: number | null; // 0-100, null when Insufficient Evidence
  confidence: "insufficient" | "low" | "medium" | "verified";
  evidenceCount: number;
  lastAssessedAt: string | null;
  missingEvidenceNote: string;
}

export interface QuestVocabItem {
  word: string;
  pos: string;
  ipa: string;
  viMeaning: string;
  enDefinition: string;
  example: string;
  collocation: string;
}

export interface QuestPhraseItem {
  phrase: string;
  viMeaning: string;
  context: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  skillTested: SkillKey;
}

export interface MotivationCard {
  quoteEn: string;
  viMeaning: string;
  usageContext: string;
  microNextAction: string;
}

export interface Quest {
  id: string;
  worldLevel: MainLevel;
  worldName: string;
  sublevel: SubLevel;
  zone: SemanticZone;
  titleVi: string;
  titleEn: string;
  moduleRef: string; // e.g. "01 · IPA & 03 · Speaking"
  projectTag: string; // e.g. "Nhạt & Sourdough" | "JB Library" | "Portfolio"
  recommendedDuration: DurationMode;
  focusSkills: SkillKey[];
  xpReward: number;
  coinReward: number;
  storyVi: string;
  storyEn: string;
  recallPrompt: {
    questionVi: string;
    hintEn: string;
    sampleAnswerEn: string;
  };
  vocab: QuestVocabItem[];
  phrases: QuestPhraseItem[];
  grammarFocus: {
    ruleTitle: string;
    formula: string;
    explanationVi: string;
    exercise: MultipleChoiceQuestion;
  };
  listeningScript: {
    speaker: string;
    textEn: string;
    viSummary: string;
    gistQuestion: MultipleChoiceQuestion;
  };
  readingSnippet: {
    title: string;
    textEn: string;
    viTranslation: string;
  };
  speakingPrompt: {
    partnerLineEn: string;
    taskVi: string;
    starterHintEn: string;
    sampleReplyEn: string;
  };
  writingPrompt: {
    taskVi: string;
    minWords: number;
    exampleEn: string;
  };
  /** Fresh unseen questions strictly for Mini Boss Test (never duplicates practice exercise) */
  bossQuestions: MultipleChoiceQuestion[];
  motivation: MotivationCard;
}

export interface VocabItem {
  id: string;
  word: string;
  pos: string;
  sense: string;
  cefr: MainLevel;
  viMeaning: string;
  enDefinition: string;
  ipa: string;
  example: string;
  collocations: string[];
  phrasalVerbs?: string[];
  wordFamily?: string[];
  topic: string;
  source: string;
}

export interface VocabProgress {
  vocabId: string;
  recognitionMastery: number; // 0-100
  activeUsageMastery: number; // 0-100
  listeningMastery: number; // 0-100
  status: "new" | "learning" | "review" | "mastered";
  intervalDays: number;
  easeFactor: number;
  mistakeCount: number;
  reviewCount: number;
  nextReviewAt: string;
  lastReviewedAt: string | null;
}

export interface GrammarRule {
  id: string;
  level: MainLevel;
  sublevel: SubLevel;
  title: string;
  formula: string;
  explanationVi: string;
  examples: { en: string; vi: string }[];
  commonMistake: { wrong: string; right: string; whyVi: string };
  sourceRef: string;
  drills: MultipleChoiceQuestion[];
}

export interface ReadingPassage {
  id: string;
  title: string;
  level: MainLevel;
  sublevel: SubLevel;
  topic: string;
  licenseNote: string;
  sourceName: string;
  paragraphs: {
    id: string;
    en: string;
    vi: string;
  }[];
  glossary: Record<string, { ipa: string; vi: string; en: string }>;
  discussionQuestionEn: string;
  comprehensionQuestions: MultipleChoiceQuestion[];
}

export interface DiaryEntry {
  id: string;
  createdAt: string;
  mood?: string;
  originalText: string;
  correctedText?: string;
  naturalRewrite?: string;
  explanationVi?: string;
  companionReply?: string;
  followUpQuestion?: string;
  sentToAi: boolean;
  isDemoSimulated: boolean;
}

export interface MistakeItem {
  id: string;
  createdAt: string;
  source: "quest" | "diary" | "speaking" | "assessment" | "reading";
  originalSnippet: string;
  correctedSnippet: string;
  category: string;
  explanationVi: string;
  resolved: boolean;
}

export interface QuestAttemptSummary {
  questId: string;
  questTitle: string;
  completedAt: string;
  durationMode: DurationMode;
  bossScorePercent: number;
  passed: boolean;
  xpEarned: number;
  coinsEarned: number;
  writingSample?: string;
  speakingSample?: string;
}

export interface ActiveQuestDraft {
  questId: string;
  durationMode: DurationMode;
  stepIndex: number;
  updatedAt: string;
  answers: Record<string, number>;
  writingText: string;
  speakingText: string;
}

export interface AssessmentRecord {
  id: string;
  type: "placement" | "level_gate_mock";
  targetLevel: MainLevel | "Diagnostic";
  paperVersion: 1 | 2;
  completedAt: string;
  sectionScores: {
    listening: number; // max 25
    speaking: number; // max 25
    reading: number; // max 15
    writing: number; // max 15
    grammar: number; // max 10
    vocabulary: number; // max 10
  };
  totalScore: number; // max 100
  passedGateRule: boolean; // >=80 total & >=70% per skill
  isDemoSimulatedSpeaking: boolean;
}

export interface ResourceEntry {
  id: string;
  title: string;
  url: string;
  source: string;
  category:
    | "Vocabulary"
    | "Grammar"
    | "Listening & Communication"
    | "Reading & Books"
    | "Video"
    | "Assessment";
  cefrLevel: string;
  skill: string;
  topic: string;
  duration: string;
  subtitleTranscriptStatus: string;
  licenseStatus: "Public Domain" | "Link & Metadata Only (Copyrighted)" | "Official Free Resource (Link Out)";
  verifiedDate: string;
  availability: "Active" | "Check Before Use";
}

export interface ProfessionalModule {
  code: string;
  title: string;
  focusVi: string;
  projects: string[];
  deliverableEn: string;
  relatedQuestIds: string[];
}

export interface LearningProfileState {
  displayName: string;
  onboarded: boolean;
  placementCompleted: boolean;
  estimatedOverallLevel: MainLevel | "Unknown";
  preferredDuration: DurationMode;
  accentPreference: "en-GB" | "en-US";
  speechRate: number;
  xp: number;
  coins: number;
  privacy: {
    allowDiaryAiByDefault: boolean; // ALWAYS false by default per Duyên's approval
    autoSaveMistakes: boolean;
    saveDiaryLocally: boolean;
  };
  skills: Record<SkillKey, SkillScore>;
  completedQuestIds: string[];
  questHistory: QuestAttemptSummary[];
  lastResult: QuestAttemptSummary | null;
  activeDraft: ActiveQuestDraft | null;
  vocabProgress: Record<string, VocabProgress>;
  customVocab: VocabItem[];
  diaryEntries: DiaryEntry[];
  mistakes: MistakeItem[];
  assessments: AssessmentRecord[];
  readingBookmarks: Record<string, string[]>; // readingId -> paragraphIds
  completedReadingIds: string[];
  unlockedAchievementIds: string[];
}
