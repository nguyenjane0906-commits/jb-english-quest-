"use client";

import React, { useState } from "react";
import { Download, Feather, Lock, Shield, Trash2 } from "lucide-react";
import { useLearning } from "@/context/LearningContext";
import { DemoBadge } from "@/components/DemoBadge";

const MOODS = ["Bình yên", "Tập trung", "Hơi mệt", "Tò mò", "Biết ơn"];

function runDemoLocalFeedback(text: string) {
  let corrected = text.trim();
  const tips: string[] = [];
  if (/\balthough\b.*\bbut\b/i.test(corrected)) {
    corrected = corrected.replace(/,\s*but\b/i, ",");
    tips.push("Đã bỏ 'but' thừa vì đầu câu đã dùng 'Although'.");
  }
  if (/\bdidn't\s+(\w+ed)\b/i.test(corrected)) {
    tips.push("Lưu ý: Sau 'didn't' động từ luôn quay về dạng nguyên mẫu (không thêm -ed).");
  }
  if (/\bi\s+enjoy\s+to\b/i.test(corrected)) {
    corrected = corrected.replace(/\bi\s+enjoy\s+to\b/gi, "I enjoy");
    tips.push("Sau 'enjoy' dùng V-ing thay vì 'to V'.");
  }
  if (!/[.!?]$/.test(corrected)) {
    corrected = `${corrected}.`;
  }
  return {
    correctedText: corrected,
    naturalRewrite: `Today was a meaningful step forward: ${corrected}`,
    explanationVi:
      tips.length > 0
        ? tips.join(" ")
        : "Câu của bạn rõ ý! (Phân tích sâu ngữ pháp & nâng cấp từ vựng tự nhiên sẽ kích hoạt khi nối Gemini ở Phase 2.)",
    companionReply:
      "Cảm ơn bạn đã dành vài phút viết tiếng Anh cuối ngày — giữ nhịp nhẹ nhàng thế này rất tốt cho phản xạ viết.",
    followUpQuestion: "What is one small win you'd like to keep for tomorrow?",
  };
}

export default function DiaryPage() {
  const { profile, addDiaryEntry, deleteDiaryEntry, addMistake } = useLearning();
  const [mood, setMood] = useState<string>("");
  const [text, setText] = useState("");
  const [doNotSave, setDoNotSave] = useState(false);
  // STRICTLY OFF BY DEFAULT per Duyên's approval
  const [sendToAiDemo, setSendToAiDemo] = useState(profile.privacy.allowDiaryAiByDefault);
  const [ephemeralPreview, setEphemeralPreview] = useState<{
    original: string;
    correctedText?: string;
    naturalRewrite?: string;
    explanationVi?: string;
    companionReply?: string;
    followUpQuestion?: string;
  } | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const fb = sendToAiDemo ? runDemoLocalFeedback(text) : null;

    if (doNotSave) {
      setEphemeralPreview({
        original: text.trim(),
        ...(fb ?? {}),
      });
      setStatusMsg("Đã xử lý ở chế độ KHÔNG LƯU — nội dung sẽ biến mất khi bạn rời trang.");
      setText("");
      return;
    }

    addDiaryEntry({
      mood: mood || undefined,
      originalText: text.trim(),
      correctedText: fb?.correctedText,
      naturalRewrite: fb?.naturalRewrite,
      explanationVi: fb?.explanationVi,
      companionReply: fb?.companionReply,
      followUpQuestion: fb?.followUpQuestion,
      sentToAi: sendToAiDemo,
      isDemoSimulated: sendToAiDemo,
    });
    setEphemeralPreview(null);
    setStatusMsg(
      sendToAiDemo
        ? "Đã lưu nhật ký riêng tư trên máy + phân tích mô phỏng Demo."
        : "Đã lưu 100% riêng tư trên máy (KHÔNG gửi tới AI)."
    );
    setText("");
    setMood("");
  };

  const handleExportDiary = () => {
    const blob = new Blob([JSON.stringify(profile.diaryEntries, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `JANEBE_Private_Diary_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <Feather className="h-3.5 w-3.5 text-forest" /> AI Diary &amp; Language Companion
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
            Nhật Ký Tiếng Anh Riêng Tư
          </h1>
        </div>
        {profile.diaryEntries.length > 0 && (
          <button
            type="button"
            onClick={handleExportDiary}
            className="jb-btn-secondary inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" /> Xuất nhật ký (JSON)
          </button>
        )}
      </div>

      {/* Privacy Notice Banner */}
      <div className="rounded-xl border border-forest/30 bg-forest/5 p-3.5 text-xs leading-relaxed text-forest">
        <p className="flex items-center gap-1.5 font-semibold">
          <Lock className="h-3.5 w-3.5" /> Mặc định RIÊNG TƯ &amp; TẮT gửi AI
        </p>
        <p className="mt-1 text-ink-muted">
          Nhật ký chỉ lưu trên thiết bị của bạn, không bao giờ dùng cho tình huống công khai. Bạn đồng hành chỉ hỗ trợ luyện ngôn ngữ — <strong>không thay thế trị liệu hay chẩn đoán tâm lý</strong>.
        </p>
      </div>

      {/* Diary Composer */}
      <form onSubmit={handleSubmit} className="jb-card-gold space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold text-ink-muted">Tâm trạng hôm nay (tùy chọn)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {MOODS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(mood === m ? "" : m)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  mood === m ? "border-forest bg-forest text-card font-medium" : "border-book-border bg-parchment/60 text-ink"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          placeholder="Viết 3–5 câu tiếng Anh về ngày hôm nay của bạn (dùng Past Simple: First..., Then..., Finally...)..."
          className="w-full rounded-xl border border-book-border bg-parchment/40 p-3.5 text-sm text-ink"
        />

        {/* Explicit Privacy Toggles */}
        <div className="space-y-2 rounded-xl border border-book-border bg-parchment/50 p-3 text-xs">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={sendToAiDemo}
              onChange={(e) => setSendToAiDemo(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
            <span>
              <strong>Bật nhận phản hồi sửa câu</strong>{" "}
              <span className="text-ink-muted">(Mặc định TẮT để bảo vệ quyền riêng tư; Phase 1 chạy bộ kiểm Demo cục bộ)</span>
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={doNotSave}
              onChange={(e) => setDoNotSave(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
            <span>Chế độ <strong>Không lưu</strong> (chỉ xem phản hồi tạm, xóa sạch ngay khi đóng trang)</span>
          </label>
        </div>

        <button type="submit" disabled={!text.trim()} className="jb-btn-primary w-full px-5 text-sm sm:text-base">
          {doNotSave ? "Xem phản hồi tạm (Không lưu)" : "Lưu trang nhật ký riêng tư"}
        </button>

        {statusMsg && <p className="text-xs font-medium text-moss">{statusMsg}</p>}
      </form>

      {/* Ephemeral preview if Do Not Save was checked */}
      {ephemeralPreview && (
        <div className="jb-card space-y-2 border-dashed border-gold p-5 text-sm">
          <p className="text-xs font-semibold text-warn">Bản xem tạm (KHÔNG lưu vào lịch sử)</p>
          <p><strong>1. Câu gốc:</strong> {ephemeralPreview.original}</p>
          {ephemeralPreview.correctedText && (
            <>
              <p className="text-forest"><strong>2. Câu đã sửa:</strong> {ephemeralPreview.correctedText}</p>
              <p className="text-moss"><strong>3. Cách viết tự nhiên hơn:</strong> {ephemeralPreview.naturalRewrite}</p>
              <p className="text-xs text-ink-muted">{ephemeralPreview.explanationVi}</p>
            </>
          )}
        </div>
      )}

      {/* Saved Private Entries */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Nhật ký đã lưu ({profile.diaryEntries.length} trang)
        </p>
        {profile.diaryEntries.length === 0 ? (
          <div className="jb-card p-5 text-center text-sm text-ink-muted">
            Chưa có trang nhật ký nào. Chỉ cần 3 câu ngắn mỗi tối là đủ!
          </div>
        ) : (
          profile.diaryEntries.map((entry) => (
            <article key={entry.id} className="jb-card space-y-2.5 p-5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <div className="flex items-center gap-2">
                  <span>{new Date(entry.createdAt).toLocaleString("vi-VN")}</span>
                  {entry.mood && (
                    <span className="rounded-full bg-muted-paper px-2 py-0.5 text-forest">{entry.mood}</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[11px]">
                    <Shield className="h-3 w-3" /> {entry.sentToAi ? "Đã phân tích Demo" : "100% Cục bộ"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => deleteDiaryEntry(entry.id)}
                  className="inline-flex items-center gap-1 text-err hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Xóa bài
                </button>
              </div>

              <div className="rounded-lg bg-parchment/60 p-3">
                <p className="text-[11px] font-semibold uppercase text-ink-muted">1. Câu gốc của bạn</p>
                <p className="mt-0.5 text-ink">{entry.originalText}</p>
              </div>

              {entry.correctedText && (
                <>
                  <div className="rounded-lg bg-forest/5 p-3">
                    <p className="text-[11px] font-semibold uppercase text-forest">2. Câu được sửa</p>
                    <p className="mt-0.5 text-forest">{entry.correctedText}</p>
                  </div>
                  <div className="rounded-lg bg-moss/10 p-3">
                    <p className="text-[11px] font-semibold uppercase text-moss">3. Câu viết tự nhiên hơn</p>
                    <p className="mt-0.5 text-ink">{entry.naturalRewrite}</p>
                  </div>
                  {entry.explanationVi && <p className="text-xs text-ink-muted">{entry.explanationVi}</p>}
                  {entry.companionReply && (
                    <div className="rounded-lg border border-gold/40 bg-card p-3 text-xs">
                      <p className="text-forest">{entry.companionReply}</p>
                      {entry.followUpQuestion && (
                        <p className="mt-1 italic text-ink-muted">Gợi mở: {entry.followUpQuestion}</p>
                      )}
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-1">
                    {entry.isDemoSimulated && <DemoBadge compact label="Phản hồi mô phỏng Demo" />}
                    <button
                      type="button"
                      onClick={() =>
                        addMistake({
                          source: "diary",
                          originalSnippet: entry.originalText,
                          correctedSnippet: entry.correctedText!,
                          category: "diary_writing",
                          explanationVi: entry.explanationVi ?? "Ghi chú từ Nhật ký",
                        })
                      }
                      className="text-xs font-medium text-forest underline"
                    >
                      + Lưu vào Mistake Notebook
                    </button>
                  </div>
                </>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
