"use client";

import React, { useEffect, useState } from "react";
import { Headphones, Pause, Play, Volume2 } from "lucide-react";
import { ALL_QUESTS } from "@/data/quests";
import { useLearning } from "@/context/LearningContext";
import { speakEnglish, stopSpeaking } from "@/lib/speech";

export default function ListeningPage() {
  const { profile, updateSettings } = useLearning();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showText, setShowText] = useState(false);

  const track = ALL_QUESTS[selectedIdx] ?? ALL_QUESTS[0];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handlePlayToggle = () => {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    speakEnglish(track.listeningScript.textEn, {
      accent: profile.accentPreference,
      rate: profile.speechRate,
      onEnd: () => setPlaying(false),
      onError: () => setPlaying(false),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <Headphones className="h-3.5 w-3.5 text-forest" /> Audio Walk Mode · Khung giờ đi bộ 05:30–06:10
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Luyện Nghe Chủ Động &amp; Đi Bộ
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Thiết kế nút lớn dễ bấm — ưu tiên nghe không nhìn màn hình khi đi bộ buổi sáng, nhắc lại nhẹ (Shadowing) ở những đoạn an toàn.
        </p>
      </div>

      {/* Big Eyes-Free Player */}
      <div className="jb-card-gold space-y-5 p-6 text-center">
        <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
          {track.id} · {track.sublevel} · {track.listeningScript.speaker}
        </span>
        <h2 className="font-serif text-xl font-semibold text-forest">{track.titleVi}</h2>

        {/* Speed & Accent controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          {[0.8, 0.92, 1.05].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => updateSettings({ speechRate: r })}
              className={`rounded-lg border px-3 py-1.5 font-medium ${
                profile.speechRate === r ? "border-forest bg-forest text-card" : "border-book-border bg-parchment"
              }`}
            >
              Tốc độ {r}x
            </button>
          ))}
          <button
            type="button"
            onClick={() =>
              updateSettings({
                accentPreference: profile.accentPreference === "en-GB" ? "en-US" : "en-GB",
              })
            }
            className="rounded-lg border border-gold bg-card px-3 py-1.5 font-semibold text-forest"
          >
            Giọng: {profile.accentPreference === "en-GB" ? "UK (Anh-Anh)" : "US (Anh-Mỹ)"}
          </button>
        </div>

        {/* Single Primary CTA */}
        <button
          type="button"
          onClick={handlePlayToggle}
          className="jb-btn-primary mx-auto flex w-full max-w-sm items-center justify-center gap-2 px-6 text-base"
        >
          {playing ? <Pause className="h-5 w-5 text-gold-soft" /> : <Play className="h-5 w-5 text-gold-soft" />}
          {playing ? "Dừng phát audio" : "Phát đoạn nghe ngay"}
        </button>

        <button
          type="button"
          onClick={() => setShowText((v) => !v)}
          className="text-xs font-medium text-forest underline"
        >
          {showText ? "Ẩn lời thoại (nghe chay)" : "Mở lời thoại để giải mã buổi tối"}
        </button>

        {showText && (
          <div className="rounded-xl bg-parchment p-4 text-left text-sm">
            <p className="font-medium text-forest">&ldquo;{track.listeningScript.textEn}&rdquo;</p>
            <p className="mt-1.5 text-xs text-ink-muted">{track.listeningScript.viSummary}</p>
          </div>
        )}
      </div>

      {/* Playlist from 20 Quests */}
      <div className="jb-card p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Danh sách 20 đoạn nghe theo cấp độ (A1 → B2)
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {ALL_QUESTS.map((q, i) => (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                stopSpeaking();
                setPlaying(false);
                setSelectedIdx(i);
                setShowText(false);
              }}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs ${
                i === selectedIdx
                  ? "border-forest bg-forest text-card font-semibold"
                  : "border-book-border bg-parchment/40 text-ink hover:border-gold"
              }`}
            >
              <span className="truncate pr-2">
                {q.id} · {q.titleVi}
              </span>
              <Volume2 className="h-3.5 w-3.5 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
