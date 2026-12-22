import React from "react";
import { Info } from "lucide-react";

interface DemoBadgeProps {
  label?: string;
  compact?: boolean;
}

export function DemoBadge({
  label = "Chế độ Demo — Dữ liệu mô phỏng (chưa kết nối Gemini API)",
  compact = false,
}: DemoBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-gold bg-gold-soft/50 text-ink ${
        compact ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-xs sm:text-sm"
      }`}
    >
      <Info className="h-3.5 w-3.5 shrink-0 text-forest" />
      <span>{label}</span>
    </span>
  );
}
