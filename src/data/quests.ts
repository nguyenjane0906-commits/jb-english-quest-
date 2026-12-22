import { MainLevel, Quest } from "@/types/learning";
import { QUESTS_A1_A2 } from "./questsA1A2";
import { QUESTS_B1_B2 } from "./questsB1B2";

export const ALL_QUESTS: Quest[] = [...QUESTS_A1_A2, ...QUESTS_B1_B2];

export interface WorldMeta {
  level: MainLevel;
  titleEn: string;
  titleVi: string;
  subtitleVi: string;
  zones: string[];
  sublevels: string[];
}

export const WORLDS: WorldMeta[] = [
  {
    level: "A1",
    titleEn: "The Little Explorer",
    titleVi: "Thế giới 1 — Người Khám Phá Nhỏ",
    subtitleVi: "44 âm IPA nền, chào hỏi, gọi bánh Nhạt, chỉ đường đời sống, giới thiệu nghề & ảnh sản phẩm.",
    zones: ["Village", "Bakery", "Market", "Studio", "Academy"],
    sublevels: ["A1.1", "A1.2", "A1.3"],
  },
  {
    level: "A2",
    titleEn: "The Conversation Adventurer",
    titleVi: "Thế giới 2 — Nhà Thám Hiểm Giao Tiếp",
    subtitleVi: "Tư vấn bánh, small talk & nhật ký, thông số in bao bì, README JB Library & kể chuyện văn hóa Việt.",
    zones: ["Bakery", "City", "Studio", "Library", "Academy"],
    sublevels: ["A2.1", "A2.2", "A2.3"],
  },
  {
    level: "B1",
    titleEn: "The Independent Communicator",
    titleVi: "Thế giới 3 — Người Giao Tiếp Độc Lập",
    subtitleVi: "Design Rationale & Critique, bảo vệ Scope freelance, UX Microcopy & AI Prompt, Case Study & IELTS Part 2–3.",
    zones: ["Studio", "Business District", "Library", "Academy"],
    sublevels: ["B1.1", "B1.2", "B1.3"],
  },
  {
    level: "B2",
    titleEn: "The Confident Professional",
    titleVi: "Thế giới 4 — Chuyên Gia Tự Tin",
    subtitleVi: "Họp nhóm & khách khó tính, tài liệu kỹ thuật AI/API, Q&A cuộc thi quốc tế, IELTS Task 2 & Phỏng vấn.",
    zones: ["Business District", "Studio", "Academy"],
    sublevels: ["B2.1", "B2.2", "B2.3"],
  },
];

export function getQuestById(questId: string): Quest | undefined {
  return ALL_QUESTS.find((q) => q.id.toLowerCase() === questId.toLowerCase());
}
