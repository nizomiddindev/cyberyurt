import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "accent" | "success";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border-line text-ink-muted",
  accent: "border-accent/40 text-accent",
  success: "border-accent/40 bg-accent-soft text-accent",
};

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

/** Small tag: outlined, mono-spaced numbers, no filled pills. */
export function Badge({ tone = "neutral", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex min-h-6 items-center gap-1 rounded-sm border px-2 py-0.5 text-xs font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
