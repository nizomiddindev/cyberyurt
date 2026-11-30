import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Fish,
  Flag,
  Lightbulb,
  Lock,
} from "lucide-react";
import { CommandBlock } from "@/components/ui/CommandBlock";
import { isCommandHint } from "@/lib/ctf/hint-command";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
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
  commandLabels,
}: {
  costLabel: string;
  unlockLabel: string;
  unlocked: boolean;
  text: string | null;
  loading: boolean;
  onUnlock: () => void;
  commandLabels?: { copy: string; copied: string };
}) {
  return (
    <div className="rounded-md border border-line bg-deep/70 p-3">
      {unlocked && text ? (
        <div className="animate-rise flex items-start gap-2 text-sm leading-6 text-ink">
          <Lightbulb size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
          {commandLabels && isCommandHint(text) ? (
            <div className="min-w-0 flex-1">
              <CommandBlock
                command={text}
                copyLabel={commandLabels.copy}
                copiedLabel={commandLabels.copied}
              />
            </div>
          ) : (
            <p>{text}</p>
          )}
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

/** Big "Siz uchun" hero card on /mashq with the single primary button. */
export function ForYouCard({
  eyebrow,
  reasonLabel,
  title,
  category,
  difficulty,
  difficultyLabel,
  pointsLabel,
  helpingLesson,
  href,
  actionLabel,
  solved,
  solvedLabel,
}: {
  eyebrow: string;
  reasonLabel: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  helpingLesson?: { label: string; title: string; href: string } | null;
  href: string;
  actionLabel: string;
  solved: boolean;
  solvedLabel: string;
}) {
  return (
    <section
      aria-label={eyebrow}
      className="animate-rise rounded-lg border border-line-strong bg-card p-5 sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-sm bg-accent-soft px-2 py-0.5 font-medium uppercase tracking-[0.1em] text-accent">
              {eyebrow}
            </span>
            <span className="text-ink-subtle">{reasonLabel}</span>
          </div>

          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Badge>{category}</Badge>
            <DifficultyMeter difficulty={difficulty} label={difficultyLabel} />
            <Badge tone="accent">{pointsLabel}</Badge>
            {solved ? <Badge tone="success">{solvedLabel}</Badge> : null}
          </div>

          {helpingLesson ? (
            <p className="text-sm text-ink-muted">
              {helpingLesson.label}:{" "}
              <Link
                href={helpingLesson.href}
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {helpingLesson.title}
              </Link>
            </p>
          ) : null}
        </div>

        <div className="shrink-0">
          <LinkButton href={href} variant="primary">
            <span>{actionLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

export interface PracticeShelfItem {
  slug: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  solved: boolean;
  solvedLabel: string;
  href: string;
  lessonNote?: { prefix: string; title: string; href: string };
}

/** Shelf on /mashq ("Yordam bilan" or "O‘zingni sina"). */
export function PracticeShelf({
  title,
  intro,
  items,
}: {
  title: string;
  intro: string;
  items: PracticeShelfItem[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
          {title}
        </h2>
        <p className="text-sm text-ink-muted">{intro}</p>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.slug}
            className="flex flex-col justify-between gap-3 rounded-lg border border-line bg-card p-4 transition-colors hover:border-line-strong"
          >
            <Link
              href={item.href}
              className="group flex flex-col gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-base font-semibold leading-snug text-ink group-hover:text-accent">
                  {item.title}
                </span>
                {item.solved ? (
                  <CheckCircle2
                    size={17}
                    aria-label={item.solvedLabel}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                ) : (
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                )}
              </span>

              <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle">
                <span>{item.category}</span>
                <DifficultyMeter
                  difficulty={item.difficulty}
                  label={item.difficultyLabel}
                />
                <span className="font-mono font-medium text-ink tabular-nums">
                  {item.pointsLabel}
                </span>
              </span>
            </Link>

            {item.lessonNote ? (
              <div className="border-t border-line pt-2.5 text-xs text-ink-muted">
                <Link
                  href={item.lessonNote.href}
                  className="inline-flex min-h-9 items-center gap-1.5 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <BookOpen size={14} aria-hidden="true" className="shrink-0 text-ink-subtle" />
                  <span className="truncate">
                    {item.lessonNote.prefix}: <strong className="font-medium text-ink">{item.lessonNote.title}</strong>
                  </span>
                </Link>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Game card for Qopqon inside /mashq (moved out of main header menu). */
export function QopqonShelfCard({
  title,
  text,
  countLabel,
  href,
  actionLabel,
}: {
  title: string;
  text: string;
  countLabel: string;
  href: string;
  actionLabel: string;
}) {
  return (
    <section
      aria-label={title}
      className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-card p-5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-deep text-accent"
        >
          <Fish size={20} />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-lg font-bold tracking-tight text-ink">
              {title}
            </h2>
            <span className="font-mono text-xs text-ink-subtle">{countLabel}</span>
          </div>
          <p className="mt-1 max-w-[60ch] text-sm leading-6 text-ink-muted">
            {text}
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <LinkButton href={href} variant="secondary">
          <span>{actionLabel}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </LinkButton>
      </div>
    </section>
  );
}

/** Link on /mashq/[slug] pointing to the related lesson from content/paths.yaml. */
export function HelpingLessonBanner({
  label,
  lessonTitle,
  href,
}: {
  label: string;
  lessonTitle: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-12 items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3 transition-colors hover:border-line-strong hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="flex min-w-0 items-center gap-3">
        <BookOpen
          size={18}
          aria-hidden="true"
          className="shrink-0 text-accent"
        />
        <span className="min-w-0">
          <span className="block font-mono text-xs text-ink-subtle">{label}</span>
          <span className="block truncate text-sm font-semibold text-ink group-hover:text-accent">
            {lessonTitle}
          </span>
        </span>
      </span>
      <ArrowRight
        size={16}
        aria-hidden="true"
        className="shrink-0 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
      />
    </Link>
  );
}
