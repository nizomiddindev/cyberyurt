"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  Lightbulb,
  Lock,
  Terminal as TerminalIcon,
} from "lucide-react";
import { BannerArt, CategoryBadge, CategoryCardArt } from "@/components/ui/art";
import { CommandBlock } from "@/components/ui/CommandBlock";
import { isCommandHint } from "@/lib/ctf/hint-command";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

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
    <span className="inline-flex min-h-6 items-center gap-2 text-xs font-semibold text-ink-muted">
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

/** Top page banner for /mashq with title, one sentence, stats, and custom SVG art. */
export function PracticePageBanner({
  title,
  intro,
  stats,
}: {
  title: string;
  intro: string;
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_360px]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[32px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
              {title}
            </h1>
            <p className="max-w-[64ch] text-base leading-7 text-ink-muted">
              {intro}
            </p>
          </div>
          <dl className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <dd className="font-display text-xl font-bold text-ink tabular-nums">
                  {stat.value}
                </dd>
                <dt className="text-sm text-ink-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="hidden min-h-[196px] overflow-hidden border-l border-line bg-deep lg:block">
          <BannerArt variant="mashq" />
        </div>
      </div>
    </section>
  );
}

/** Room-style top banner for /mashq/[slug]. */
export function ChallengeRoomBanner({
  practiceLabel,
  category,
  title,
  difficulty,
  difficultyLabel,
  pointsLabel,
  solved,
  solvedLabel,
  statsLabel,
  firstSolverLabel,
  terminalOpen,
  terminalLabel,
  onToggleTerminal,
}: {
  practiceLabel: string;
  category: string;
  title: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  solved: boolean;
  solvedLabel: string;
  statsLabel?: string | null;
  firstSolverLabel?: string | null;
  terminalOpen: boolean;
  terminalLabel: string;
  onToggleTerminal: () => void;
}) {
  return (
    <header className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card p-5 shadow-card sm:p-6">
      <div className="flex flex-col gap-4">
        <nav
          aria-label="Yo‘l"
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink-subtle"
        >
          <Link href="/mashq" className={`hover:text-accent ${focusRing}`}>
            {practiceLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink-muted">{category}</span>
        </nav>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <CategoryBadge
              category={category}
              progress={solved ? 100 : undefined}
              size={58}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
                {title}
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{category}</Badge>
                <DifficultyMeter difficulty={difficulty} label={difficultyLabel} />
                <Badge tone="accent">{pointsLabel}</Badge>
                {solved ? <Badge tone="success">{solvedLabel}</Badge> : null}
                {statsLabel ? <Badge>{statsLabel}</Badge> : null}
                {firstSolverLabel ? <Badge>{firstSolverLabel}</Badge> : null}
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <Button
              variant={terminalOpen ? "secondary" : "info"}
              onClick={onToggleTerminal}
              aria-pressed={terminalOpen}
            >
              <TerminalIcon size={16} aria-hidden="true" />
              <span>{terminalLabel}</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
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
    <section className="animate-rise overflow-hidden rounded-lg border border-ok/50 bg-card shadow-card">
      <h2 className="border-b border-line bg-ok-soft px-5 py-3.5 font-display text-lg font-bold text-ink sm:px-6">
        {title}
      </h2>
      <dl className="flex flex-col divide-y divide-line px-5 sm:px-6">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1 py-4">
            <dt className="font-mono text-xs font-semibold text-accent">{item.label}</dt>
            <dd className="max-w-[70ch] text-base leading-7 text-ink">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Solved / total with a bar. */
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
      className="animate-rise flex h-full flex-col justify-between gap-4 rounded-lg border border-line bg-card p-5 shadow-card"
    >
      <span className="text-sm font-semibold text-ink-muted">{title}</span>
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

/** Vertical challenge card used in the /mashq search & filter grid. */
export function ChallengeGridCard({
  href,
  title,
  category,
  summary,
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
  summary: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  statsLabel?: string;
  solved: boolean;
  solvedLabel: string;
  daily?: boolean;
  dailyLabel: string;
}) {
  return (
    <Link
      href={href}
      className={`group flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-card transition-colors hover:border-line-strong hover:bg-card-hover ${
        solved ? "border-ok/40" : "border-line"
      } ${focusRing}`}
    >
      <CategoryCardArt category={category} solved={solved} />
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DifficultyMeter difficulty={difficulty} label={difficultyLabel} />
            <span className="font-mono text-xs font-semibold text-accent tabular-nums">
              {pointsLabel}
            </span>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug text-ink group-hover:text-accent">
            {title}
          </h3>
          <p className="line-clamp-2 text-sm leading-5 text-ink-muted">{summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
          <Badge>{category}</Badge>
          {daily ? <Badge tone="accent">{dailyLabel}</Badge> : null}
          {solved ? <Badge tone="success">{solvedLabel}</Badge> : null}
          {statsLabel ? (
            <span className="ml-auto text-xs text-ink-subtle">{statsLabel}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

/** Responsive 3-column grid for /mashq all challenges. */
export function ChallengeCardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      className={`inline-flex min-h-11 sm:min-h-9 items-center gap-2 rounded-[5px] border border-line bg-deep px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-line-strong hover:text-accent ${focusRing}`}
    >
      <Download size={14} aria-hidden="true" />
      <span>{fileName}</span>
    </a>
  );
}

/** Accordion row for challenge hints: header with title & cost, body with unlock button or unlocked text / CommandBlock. */
export function HintRow({
  title,
  costLabel,
  unlockLabel,
  unlocked,
  text,
  loading,
  onUnlock,
  commandLabels,
}: {
  title: string;
  costLabel: string;
  unlockLabel: string;
  unlocked: boolean;
  text: string | null;
  loading: boolean;
  onUnlock: () => void;
  commandLabels?: { copy: string; copied: string };
}) {
  const [open, setOpen] = useState<boolean>(unlocked);

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-deep/70">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-card-hover ${focusRing}`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {unlocked ? (
            <Lightbulb size={16} aria-hidden="true" className="shrink-0 text-accent" />
          ) : (
            <Lock size={16} aria-hidden="true" className="shrink-0 text-ink-subtle" />
          )}
          <span className="text-sm font-semibold text-ink">{title}</span>
          <Badge tone={unlocked ? "success" : "warn"}>{costLabel}</Badge>
        </span>
        <ChevronDown
          size={17}
          aria-hidden="true"
          className={`shrink-0 text-ink-muted transition-transform duration-150 ${
            open ? "rotate-180 text-accent" : ""
          }`}
        />
      </button>

      {open ? (
        <div className="animate-rise border-t border-line px-4 py-3">
          {unlocked && text ? (
            <div className="text-sm leading-6 text-ink">
              {commandLabels && isCommandHint(text) ? (
                <CommandBlock
                  command={text}
                  copyLabel={commandLabels.copy}
                  copiedLabel={commandLabels.copied}
                />
              ) : (
                <p className="max-w-[70ch]">{text}</p>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-ink-muted">{costLabel}</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setOpen(true);
                  onUnlock();
                }}
                disabled={loading}
              >
                {unlockLabel}
              </Button>
            </div>
          )}
        </div>
      ) : null}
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
      className={`min-h-11 sm:min-h-9 rounded-[5px] border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${focusRing} ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line bg-card text-ink-muted hover:border-line-strong hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}

/** Wide raised "Siz uchun" card on /mashq: art left; meta, title, green/blue start button, solve count if real. */
export function ForYouCard({
  eyebrow,
  reasonLabel,
  title,
  summary,
  category,
  difficulty,
  difficultyLabel,
  pointsLabel,
  statsLabel,
  helpingLesson,
  href,
  actionLabel,
  solved,
  solvedLabel,
}: {
  eyebrow: string;
  reasonLabel: string;
  title: string;
  summary: string;
  category: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  statsLabel?: string | null;
  helpingLesson?: { label: string; title: string; href: string } | null;
  href: string;
  actionLabel: string;
  solved: boolean;
  solvedLabel: string;
}) {
  return (
    <section
      aria-label={eyebrow}
      className="animate-rise grid grid-cols-1 overflow-hidden rounded-lg border border-line-strong bg-card shadow-card md:grid-cols-[240px_minmax(0,1fr)]"
    >
      <div className="relative flex min-h-[150px] items-center justify-center overflow-hidden border-b border-line bg-deep md:border-b-0 md:border-r">
        <div aria-hidden="true" className="absolute inset-0 opacity-60">
          <BannerArt variant="mashq" />
        </div>
        <div className="relative z-10">
          <CategoryBadge
            category={category}
            progress={solved ? 100 : undefined}
            size={68}
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <Badge tone="accent">{eyebrow}</Badge>
            <span className="text-ink-subtle">{reasonLabel}</span>
          </div>

          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink">
            {title}
          </h2>

          <p className="max-w-[64ch] text-base leading-6 text-ink-muted">{summary}</p>

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <Badge>{category}</Badge>
            <DifficultyMeter difficulty={difficulty} label={difficultyLabel} />
            <Badge tone="accent">{pointsLabel}</Badge>
            {solved ? <Badge tone="success">{solvedLabel}</Badge> : null}
            {statsLabel ? <Badge>{statsLabel}</Badge> : null}
          </div>

          {helpingLesson ? (
            <p className="text-sm text-ink-muted">
              {helpingLesson.label}:{" "}
              <Link
                href={helpingLesson.href}
                className={`font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent ${focusRing}`}
              >
                {helpingLesson.title}
              </Link>
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-end border-t border-line pt-4">
          <LinkButton href={href} variant={solved ? "info" : "primary"}>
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
  summary: string;
  category: string;
  difficulty: Difficulty;
  difficultyLabel: string;
  pointsLabel: string;
  solved: boolean;
  solvedLabel: string;
  href: string;
  lessonNote?: { prefix: string; title: string; href: string };
}

/**
 * Horizontal keyboard-scrollable shelf of vertical challenge cards on /mashq.
 * No overlay arrows that hide content on phones.
 */
export function PracticeShelf({
  title,
  intro,
  items,
}: {
  title: string;
  intro: string;
  items: PracticeShelfItem[];
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);

  if (items.length === 0) return null;

  function onScrollerKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const el = scrollerRef.current;
    if (!el) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      el.scrollBy({ left: 300, behavior: "smooth" });
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      el.scrollBy({ left: -300, behavior: "smooth" });
    }
  }

  return (
    <section className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        <p className="text-sm text-ink-muted">{intro}</p>
      </div>

      <ul
        ref={scrollerRef}
        tabIndex={0}
        aria-label={title}
        onKeyDown={onScrollerKeyDown}
        className={`flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory ${focusRing}`}
      >
        {items.map((item) => (
          <li
            key={item.slug}
            className="flex w-[268px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-line bg-card shadow-card transition-colors hover:border-line-strong sm:w-[288px]"
          >
            <Link
              href={item.href}
              className={`group flex flex-1 flex-col ${focusRing}`}
            >
              <CategoryCardArt category={item.category} solved={item.solved} />
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <DifficultyMeter
                      difficulty={item.difficulty}
                      label={item.difficultyLabel}
                    />
                    <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                      {item.pointsLabel}
                    </span>
                  </div>
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-display text-base font-bold leading-snug text-ink group-hover:text-accent">
                      {item.title}
                    </span>
                    {item.solved ? (
                      <CheckCircle2
                        size={17}
                        aria-label={item.solvedLabel}
                        className="mt-0.5 shrink-0 text-ok"
                      />
                    ) : null}
                  </span>
                  <span className="line-clamp-2 text-sm leading-5 text-ink-muted">
                    {item.summary}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge>{item.category}</Badge>
                  {item.solved ? <Badge tone="success">{item.solvedLabel}</Badge> : null}
                </div>
              </div>
            </Link>

            {item.lessonNote ? (
              <div className="border-t border-line bg-deep/45 px-4 py-2 text-xs text-ink-muted">
                <Link
                  href={item.lessonNote.href}
                  className={`inline-flex min-h-9 items-center gap-1.5 transition-colors hover:text-accent ${focusRing}`}
                >
                  <BookOpen size={14} aria-hidden="true" className="shrink-0 text-accent" />
                  <span className="truncate">
                    {item.lessonNote.prefix}:{" "}
                    <strong className="font-semibold text-ink">
                      {item.lessonNote.title}
                    </strong>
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

/** Wide raised Qopqon game card inside /mashq with custom SVG art. */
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
      className="grid grid-cols-1 overflow-hidden rounded-lg border border-line bg-card shadow-card md:grid-cols-[240px_minmax(0,1fr)]"
    >
      <div className="h-36 overflow-hidden border-b border-line bg-deep md:h-auto md:border-b-0 md:border-r">
        <BannerArt variant="qopqon" />
      </div>
      <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              {title}
            </h2>
            <Badge tone="danger">{countLabel}</Badge>
          </div>
          <p className="mt-1.5 max-w-[60ch] text-base leading-6 text-ink-muted">
            {text}
          </p>
        </div>

        <div className="shrink-0">
          <LinkButton href={href} variant="info">
            <span>{actionLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
        </div>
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
      className={`group flex min-h-14 items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3 shadow-card transition-colors hover:border-line-strong hover:bg-card-hover ${focusRing}`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-line bg-deep text-accent">
          <BookOpen size={18} aria-hidden="true" />
        </span>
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
