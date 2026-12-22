"use client";

import React, { useEffect, useRef, useState } from "react";
import { Lightbulb, Mic, Send, ShieldAlert, Square, Volume2 } from "lucide-react";
import { DemoBadge } from "@/components/DemoBadge";
import { useLearning } from "@/context/LearningContext";
import { releaseMediaStream, speakEnglish, stopSpeaking } from "@/lib/speech";

const DEMO_TURNS = [
  {
    ai: "Good evening, Duyen! Welcome to the quiet Speaking Room. What is one small project or design task you worked on recently?",
    hint: "Recently, I worked on a poster / packaging prototype for...",
  },
  {
    ai: "That sounds thoughtful! What was the trickiest part of that task, and how did you handle it?",
    hint: "The trickiest part was..., so I decided to...",
  },
  {
    ai: "Nice explanation! If you had ten more minutes to improve it, what one detail would you refine next?",
    hint: "If I had ten more minutes, I would refine...",
  },
];

export default function SpeakingRoomPage() {
  const { profile } = useLearning();
  const [turnIndex, setTurnIndex] = useState(0);
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([
    { role: "ai", text: DEMO_TURNS[0].ai },
  ]);
  const [inputText, setInputText] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micStatus, setMicStatus] = useState<string>(
    "Microphone đang TẮT. Bấm Push-to-talk khi muốn nói thử, hoặc dùng Text Mode."
  );
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
      releaseMediaStream(streamRef.current);
      streamRef.current = null;
    };
  }, []);

  const handleToggleMic = async () => {
    if (micActive) {
      releaseMediaStream(streamRef.current);
      streamRef.current = null;
      setMicActive(false);
      setMicStatus("Đã kết thúc phiên mic — luồng thu âm đã đóng hoàn toàn (không nghe ngầm).");
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicStatus("Thiết bị không hỗ trợ thu âm trình duyệt — dùng Text Mode bên dưới.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setMicActive(true);
      setMicStatus("Microphone đang bật cục bộ (Demo Phase 1 — chưa gửi âm thanh ra ngoài). Bấm Dừng khi xong.");
    } catch {
      setMicStatus("Microphone bị từ chối quyền — tự động giữ chế độ gõ chữ (Text Mode) an toàn.");
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const userLine = inputText.trim();
    const nextIdx = Math.min(turnIndex + 1, DEMO_TURNS.length - 1);
    const nextAi =
      turnIndex + 1 < DEMO_TURNS.length
        ? DEMO_TURNS[nextIdx].ai
        : "Thank you for practicing! (Kết thúc 3 lượt Demo Phase 1 — sang Phase 2/3, Gemini Live sẽ phản hồi linh hoạt và chấm phát âm thật.)";

    setMessages((prev) => [...prev, { role: "user", text: userLine }, { role: "ai", text: nextAi }]);
    setTurnIndex(nextIdx);
    setInputText("");
    setShowHint(false);
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Mic className="h-3.5 w-3.5 text-forest" /> AI Speaking Room · 1 Câu Hỏi / Lượt
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Phòng Luyện Nói (Speaking Room)
        </h1>
        <div className="mt-2">
          <DemoBadge label="Chế độ Demo (Phase 1) — Chưa chấm phát âm thật; Phase 2/3 sẽ nối Gemini Live API" />
        </div>
      </div>

      {/* Chat Transcript Card */}
      <div className="jb-card-gold space-y-3 p-5">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-xl p-3.5 text-sm ${
              m.role === "ai"
                ? "border border-book-border bg-parchment/70 text-ink"
                : "ml-8 bg-forest text-card"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p>{m.text}</p>
              {m.role === "ai" && (
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(m.text, {
                      accent: profile.accentPreference,
                      rate: profile.speechRate,
                    })
                  }
                  className="shrink-0 rounded-lg border border-book-border bg-card p-1.5 text-forest"
                  aria-label="Nghe câu thoại"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Hint pill when stuck */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-parchment px-3 py-1 text-xs font-medium text-forest"
          >
            <Lightbulb className="h-3.5 w-3.5 text-gold" />
            {showHint ? "Ẩn gợi ý" : "Gợi ý khi bí từ"}
          </button>
          {showHint && (
            <p className="mt-2 rounded-lg bg-muted-paper/70 p-2.5 text-xs text-forest">
              Gợi ý mở câu: <strong>{DEMO_TURNS[turnIndex].hint}</strong>
            </p>
          )}
        </div>

        {/* Push-to-talk + Text Fallback */}
        <div className="rounded-xl border border-book-border bg-parchment/50 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleToggleMic}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-sm font-semibold ${
                micActive
                  ? "border-err bg-err text-card"
                  : "border-gold bg-gold-soft/70 text-forest"
              }`}
            >
              {micActive ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              {micActive ? "Dừng phiên Micro ngay" : "Push-to-talk (Thử Micro)"}
            </button>
            <span className="text-[11px] text-ink-muted">
              Giọng nghe: {profile.accentPreference === "en-GB" ? "UK" : "US"} · {profile.speechRate}x
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-muted">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-forest" /> {micStatus}
          </p>
        </div>

        <form onSubmit={handleSend} className="flex gap-2">
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Gõ câu trả lời của bạn (Text Mode fallback)..."
            className="flex-1 rounded-xl border border-book-border bg-card px-3.5 py-2.5 text-sm"
          />
          <button type="submit" className="jb-btn-primary inline-flex items-center gap-1.5 px-4 text-sm">
            <Send className="h-4 w-4 text-gold-soft" /> Gửi
          </button>
        </form>
      </div>
    </div>
  );
}
