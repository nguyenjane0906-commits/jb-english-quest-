"use client";

import React, { useState } from "react";
import { AlertTriangle, ExternalLink, PlaySquare } from "lucide-react";
import { DemoBadge } from "@/components/DemoBadge";
import { useLearning } from "@/context/LearningContext";

const CURATED_VIDEOS = [
  {
    id: "heycg7D5VZw",
    title: "VOA Learning English — Everyday Lesson",
    level: "A1–A2",
    source: "VOA Learning English (YouTube)",
    url: "https://www.youtube.com/watch?v=heycg7D5VZw",
  },
];

function extractYoutubeId(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl.trim());
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return id.length === 11 ? id : null;
    }
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v && v.length === 11) return v;
      const parts = u.pathname.split("/").filter(Boolean);
      const embedIdx = parts.indexOf("embed");
      if (embedIdx >= 0 && parts[embedIdx + 1]?.length === 11) return parts[embedIdx + 1];
    }
    return null;
  } catch {
    return null;
  }
}

export default function VideoLibraryPage() {
  const { addCustomVocab } = useLearning();
  const [urlInput, setUrlInput] = useState(CURATED_VIDEOS[0].url);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(CURATED_VIDEOS[0].id);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [retellingText, setRetellingText] = useState("");
  const [newVocabWord, setNewVocabWord] = useState("");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const handleLoadUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYoutubeId(urlInput);
    if (!id) {
      setActiveVideoId(null);
      setUrlError(
        "URL YouTube chưa đúng định dạng công khai (cần dạng youtube.com/watch?v=... hoặc youtu.be/...). Hệ thống KHÔNG đoán nội dung khi chưa truy cập được video."
      );
      return;
    }
    setUrlError(null);
    setActiveVideoId(id);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <PlaySquare className="h-3.5 w-3.5 text-forest" /> YouTube Listening &amp; Retelling
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Thư Viện Video &amp; Luyện Kể Lại
        </h1>
        <div className="mt-2">
          <DemoBadge label="Phase 1: Nhúng YouTube Player hợp lệ · Phase 3 nối Gemini Video Understanding (không bịa transcript)" />
        </div>
      </div>

      {/* Paste YouTube URL */}
      <form onSubmit={handleLoadUrl} className="jb-card space-y-3 p-5">
        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Dán URL YouTube công khai hoặc chọn nguồn gợi ý
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="flex-1 rounded-xl border border-book-border bg-parchment/40 px-3.5 py-2.5 text-sm"
          />
          <button type="submit" className="jb-btn-primary px-5 text-sm">
            Kiểm tra &amp; Mở Player
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <a
            href="https://www.youtube.com/@TEDEd"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-book-border bg-parchment/60 px-2.5 py-1 text-forest hover:border-gold"
          >
            Mở kênh TED-Ed <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://learningenglish.voanews.com/p/5609.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-book-border bg-parchment/60 px-2.5 py-1 text-forest hover:border-gold"
          >
            VOA Learning English <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {urlError && (
          <div className="flex items-start gap-2 rounded-xl border border-warn/40 bg-warn/10 p-3 text-xs text-warn">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{urlError}</span>
          </div>
        )}
      </form>

      {/* Embedded Player */}
      {activeVideoId && (
        <div className="jb-card-gold space-y-4 p-5">
          <div className="aspect-video w-full overflow-hidden rounded-xl border border-book-border bg-ink">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${activeVideoId}`}
              title="YouTube Listening Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="rounded-xl bg-parchment p-3.5 text-xs leading-relaxed text-ink-muted">
            <strong className="text-forest">Quy trình 4 bước nghe chủ động:</strong>
            <ol className="mt-1 list-decimal space-y-0.5 pl-4">
              <li>Xem 1–2 phút đầu <strong>không bật phụ đề</strong>, nắm ý chính (Gist).</li>
              <li>Xem lại có phụ đề tiếng Anh (nếu video hỗ trợ trên YouTube) và nhại giọng (Shadowing).</li>
              <li>Tự tóm tắt lại nội dung bằng tiếng Anh ở khung dưới.</li>
              <li>*(Phase 3 sẽ bật Gemini Video Understanding chấm đối chiếu ý đúng/thiếu theo mốc thời gian thực — hiện không chấm giả bằng tiêu đề.)*</li>
            </ol>
          </div>

          <textarea
            value={retellingText}
            onChange={(e) => setRetellingText(e.target.value)}
            rows={4}
            placeholder="Kể lại nội dung đoạn video bạn vừa nghe bằng tiếng Anh..."
            className="w-full rounded-xl border border-book-border bg-card p-3.5 text-sm"
          />

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={newVocabWord}
              onChange={(e) => setNewVocabWord(e.target.value)}
              placeholder="Gõ 1 từ mới nghe được từ video để lưu nhanh..."
              className="flex-1 rounded-xl border border-book-border bg-parchment/40 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                if (!newVocabWord.trim()) return;
                addCustomVocab({
                  word: newVocabWord.trim(),
                  pos: "word/phrase",
                  sense: "Từ ghi nhận từ YouTube Listening",
                  cefr: "B1",
                  viMeaning: "(Cần tra & điền nghĩa tiếng Việt)",
                  enDefinition: "Captured while watching YouTube video",
                  ipa: "—",
                  example: retellingText.slice(0, 120) || "Heard in YouTube practice.",
                  collocations: [],
                  topic: "YouTube Listening",
                  source: `YouTube (${activeVideoId})`,
                });
                setSavedMsg(`Đã chuyển "${newVocabWord.trim()}" vào Kho Từ Vựng (/vocabulary).`);
                setNewVocabWord("");
              }}
              className="jb-btn-secondary px-4 text-xs font-semibold"
            >
              + Thêm vào Vocabulary Vault
            </button>
          </div>
          {savedMsg && <p className="text-xs font-medium text-moss">{savedMsg}</p>}
        </div>
      )}
    </div>
  );
}
