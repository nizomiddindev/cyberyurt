import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2, Download, Flag, Lightbulb, Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

type Difficulty = "easy" | "medium" | "hard";

const meterLevel: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
const meterColor: Record<Difficulty, string> = {
  easy: "bg-ok",
  medium: "bg-warn",
  hard: "bg-bad",
};

/** Difficulty as 1-3 rising bars plus its name (never colour alone). */
export function DifficultyMeter({
  difficulty,
  label,
}: {
  difficulty: Difficulty;
  label: string;
}) {
  return (
    <span className="inline-flex min-h-6 items-center gap-2 text-xs font-medium text-ink-muted">
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            style={{ height: `${4 + step * 3}px` }}
            className={`w-1 rounded-[1px] ${
              step <= meterLevel[difficulty] ? meterColor[difficulty] : "bg-line-strong"
            }`}
          />
        ))}
      </span>
      {label}
    </span>
  );
}

/** "Nimani o‘rgandik": shown after a challenge is solved. */
export function TakeawayCard({
  title,
  items,
}: {
  title: string;
  items: { label: string; text: string }[];
}) {
  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-accent/40 bg-card">
      <h2 className="border-b border-line bg-accent-soft px-4 py-3 font-display text-base font-bold text-ink sm:px-6">
        {title}
      </h2>
      <dl className="flex flex-col divide-y divide-line px-4 sm:px-6">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1 py-4">
            <dt className="font-mono text-xs text-accent">{item.label}</dt>
            <dd className="max-w-[68ch] text-[15px] leading-7 text-ink">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Solved / total with a bar, on top of the challenge list. */
export function PracticeProgress({
  title,
  solved,
  total,
}: {
  title: string;
  solved: number;
  total: number;
}) {
  const percent = total > 0 ? Math.round((solved / total) * 100) : 0;
  return (
    <section
      aria-label={title}
      className="animate-rise flex h-full flex-col justify-between gap-4 rounded-lg border border-line bg-card p-5"
    >
      <span className="text-sm font-medium text-ink-muted">{title}</span>
      <div className="flex flex-col gap-3">
        <span className="flex items-baseline justify-between gap-3">
          <span className="font-display text-4xl font-bold leading-none text-ink tabular-nums">
            {solved}
            <span className="text-xl text-ink-subtle">/{total}</span>
          </span>
          <span className="font-mono text-sm tabular-nums text-ink-muted">{percent}%</span>
        </span>
        <ProgressBar value={solved} max={total || 1} label={title} />
      </div>
    </section>
  );
}

export function ChallengeRow({
  href,
  title,
  category,
  difficulty,
  difficultyLabel,
  pointsLabel,
  statsLabel,
  solved,
  solvedLabel,
  daily,
  dailyLabel,
}: {
  href: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  /** "12 kishi yechgan" (left out when statistics are not available). */
  statsLabel?: string;
  solved: boolean;
  solvedLabel: string;
  daily?: boolean;
  dailyLabel: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-16 items-center gap-3 border-b border-line px-1 py-3 text-ink transition-colors duration-150 last:border-b-0 hover:bg-card-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:px-4"
    >
      {solved ? (
        <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-accent" />
      ) : (
        <Flag
          size={18}
          aria-hidden="true"
          className="shrink-0 text-ink-subtle transition-colors group-hover:text-accent"
        />
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-base font-medium transition-colors group-hover:text-accent">
            {title}
          </span>
          {daily ? <Badge tone="accent">{dailyLabel}</Badge> : null}
          {solved ? <span className="sr-only">{solvedLabel}</span> : null}
        </span>
        <span className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle">
          <span>{category}</span>
          {statsLabel ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{statsLabel}</span>
            </>
          ) : null}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-0.5 sm:flex-row sm:items-center sm:gap-6">
        <span className="sm:w-20">
          <DifficultyMeter difficulty={difficulty} label={difficultyLabel} />
        </span>
        <span className="font-mono text-sm font-medium tabular-nums text-ink sm:w-20 sm:text-right">
          {pointsLabel}
        </span>
      </span>
    </Link>
  );
}

/** One bordered panel that holds ChallengeRow lines (a list, not floating cards). */
export function RowList({ children }: { children: ReactNode }) {
  return (
    <div className="animate-rise overflow-hidden rounded-lg border border-line bg-card px-3 sm:px-0">
      {children}
    </div>
  );
}

export function ChallengeFileLink({
  href,
  fileName,
}: {
  href: string;
  fileName: string;
}) {
  return (
    <a
      href={href}
      download={fileName}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-deep px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-line-strong hover:text-accent"
    >
      <Download size={14} aria-hidden="true" />
      <span>{fileName}</span>
    </a>
  );
}

export function HintRow({
  costLabel,
  unlockLabel,
  unlocked,
  text,
  loading,
  onUnlock,
}: {
  costLabel: string;
  unlockLabel: string;
  unlocked: boolean;
  text: string | null;
  loading: boolean;
  onUnlock: () => void;
}) {
  return (
    <div className="rounded-md border border-line bg-deep/70 p-3">
      {unlocked && text ? (
        <div className="animate-rise flex items-start gap-2 text-sm leading-6 text-ink">
          <Lightbulb size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
          <p>{text}</p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Lock size={16} aria-hidden="true" className="text-ink-subtle" />
            <Badge tone="accent">{costLabel}</Badge>
          </span>
          <Button variant="secondary" onClick={onUnlock} disabled={loading}>
            {unlockLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-md border px-3 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line bg-card text-ink-muted hover:border-line-strong hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
