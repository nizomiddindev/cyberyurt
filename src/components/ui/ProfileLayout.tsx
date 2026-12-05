import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { BannerArt } from "@/components/ui/art";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

/** Top of a profile: banner art strip, round ornament avatar, username, rank badge, level progress, actions. */
export function ProfileHero({
  username,
  title,
  levelLabel,
  level,
  xpText,
  xpIntoLevel,
  xpForNextLevel,
  progressLabel,
  meta,
  actions,
}: {
  username: string;
  title: string;
  levelLabel: string;
  level: number;
  xpText: string;
  xpIntoLevel: number;
  xpForNextLevel: number;
  progressLabel: string;
  meta?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div className="h-24 w-full overflow-hidden border-b border-line bg-deep sm:h-28">
        <BannerArt variant="greeting" />
      </div>
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
        <div className="-mt-12 shrink-0 sm:-mt-14">
          <div className="inline-flex rounded-full border-4 border-card bg-deep shadow-card">
            <Avatar username={username} size={88} round />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{title}</Badge>
              {meta ? <span className="text-xs text-ink-subtle">{meta}</span> : null}
            </div>
            <h1 className="break-words font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
              {username}
            </h1>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-semibold text-ink">
                {levelLabel} {level}
              </span>
              <span className="font-mono text-xs tabular-nums text-ink-muted">{xpText}</span>
            </div>
            <ProgressBar value={xpIntoLevel} max={xpForNextLevel} label={progressLabel} />
          </div>
        </div>
        {actions ? <div className="shrink-0 sm:self-start">{actions}</div> : null}
      </div>
    </section>
  );
}

export type DifficultyTone = "easy" | "medium" | "hard";

const difficultyBar: Record<DifficultyTone, string> = {
  easy: "bg-ok",
  medium: "bg-warn",
  hard: "bg-bad",
};

/** Solved / total for each difficulty, as three bars. */
export function DifficultyBars({
  items,
}: {
  items: { tone: DifficultyTone; label: string; solved: number; total: number }[];
}) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.tone} className="flex flex-col gap-1.5">
          <span className="flex items-baseline justify-between text-sm">
            <span className="font-semibold text-ink">{item.label}</span>
            <span className="font-mono text-xs tabular-nums text-ink-muted">
              {item.solved}/{item.total}
            </span>
          </span>
          <span className="block h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <span
              className={`block h-full rounded-full transition-[width] duration-700 ease-out ${difficultyBar[item.tone]}`}
              style={{ width: `${item.total > 0 ? (item.solved / item.total) * 100 : 0}%` }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface ChallengeMapGroup {
  category: string;
  /** Shown text; defaults to category. */
  categoryLabel?: string;
  items: { slug: string; title: string; solved: boolean }[];
}

/** Every challenge as one square, grouped by category; solved ones are filled. */
export function ChallengeMap({
  groups,
  solvedLabel,
  unsolvedLabel,
}: {
  groups: ChallengeMapGroup[];
  solvedLabel: string;
  unsolvedLabel: string;
}) {
  return (
    <div className="flex flex-col divide-y divide-line">
      {groups.map((group) => (
        <div
          key={group.category}
          className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
        >
          <span className="flex w-40 shrink-0 items-baseline justify-between gap-2 text-sm font-semibold text-ink-muted sm:block">
            <span className="block">{group.categoryLabel ?? group.category}</span>
            <span className="font-mono text-xs font-normal tabular-nums text-ink-subtle">
              {group.items.filter((item) => item.solved).length}/{group.items.length}
            </span>
          </span>
          <ul className="flex flex-wrap gap-1.5">
            {group.items.map((item, index) => (
              <li key={item.slug}>
                <Link
                  href={`/mashq/${item.slug}`}
                  title={item.title}
                  aria-label={`${item.title}: ${item.solved ? solvedLabel : unsolvedLabel}`}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-[5px] border font-mono text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    item.solved
                      ? "border-accent bg-accent font-bold text-on-accent hover:bg-accent-hover"
                      : "border-line bg-deep text-ink-subtle hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {item.solved ? (
                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                  ) : (
                    index + 1
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export interface HeatmapCell {
  day: string;
  level: 0 | 1 | 2 | 3 | 4;
  future: boolean;
  label: string;
}

const heatClasses = [
  "bg-line",
  "bg-accent/25",
  "bg-accent/50",
  "bg-accent/75",
  "bg-accent",
] as const;

/** Activity calendar: one column per week (Monday on top), darker = more done. */
export function ActivityHeatmap({
  weeks,
  summary,
  lessLabel,
  moreLabel,
}: {
  weeks: HeatmapCell[][];
  summary: string;
  lessLabel: string;
  moreLabel: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div
        role="img"
        aria-label={summary}
        className="grid w-full max-w-md grid-flow-col grid-rows-7 gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
      >
        {weeks.flatMap((week) =>
          week.map((cell) => (
            <span
              key={cell.day}
              title={cell.future ? undefined : cell.label}
              className={`aspect-square rounded-[3px] ${
                cell.future ? "bg-transparent" : heatClasses[cell.level]
              }`}
            />
          )),
        )}
      </div>
      <div className="flex items-center gap-1.5 text-xs text-ink-subtle" aria-hidden="true">
        <span>{lessLabel}</span>
        {heatClasses.map((heat) => (
          <span key={heat} className={`h-3 w-3 rounded-[3px] ${heat}`} />
        ))}
        <span>{moreLabel}</span>
      </div>
    </div>
  );
}

export interface BadgeView {
  id: string;
  name: string;
  /** What has to be done to earn it. */
  goal: string;
  earned: boolean;
  icon: ReactNode;
}

/** Badges rendered as crisp tiles: earned tiles get accent icon tiles and raised borders. */
export function BadgeWall({ badges }: { badges: BadgeView[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {badges.map((badge, index) => (
        <li
          key={badge.id}
          style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
          className={`flex items-center gap-3.5 rounded-lg border p-3.5 transition-colors ${
            badge.earned
              ? "animate-pop border-accent/45 bg-card-hover/65 shadow-card"
              : "border-line bg-deep/55"
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border [&_svg]:h-5 [&_svg]:w-5 ${
              badge.earned
                ? "border-accent bg-accent text-on-accent"
                : "border-line bg-card text-ink-subtle"
            }`}
          >
            {badge.icon}
          </span>
          <span className="flex min-w-0 flex-col">
            <span
              className={`text-sm font-semibold ${badge.earned ? "text-ink" : "text-ink-muted"}`}
            >
              {badge.name}
            </span>
            <span className="text-xs leading-5 text-ink-subtle">{badge.goal}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
