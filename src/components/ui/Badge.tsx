import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "accent" | "success" | "info" | "warn" | "danger";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border-line bg-deep/70 text-ink-muted",
  accent: "border-accent/40 bg-accent-soft text-accent",
  success: "border-ok/40 bg-ok-soft text-ok",
  info: "border-info/50 bg-info-soft text-ink",
  warn: "border-warn/40 bg-warn-soft text-warn",
  danger: "border-bad/40 bg-bad-soft text-bad",
};

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

/** Compact metadata tag (4px radius, tabular numbers). */
export function Badge({ tone = "neutral", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex min-h-6 items-center gap-1 rounded-[4px] border px-2 py-0.5 text-xs font-semibold tabular-nums ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
