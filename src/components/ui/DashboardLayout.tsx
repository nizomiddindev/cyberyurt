"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Flame, ShieldAlert, Target } from "lucide-react";
import { BannerArt, CategoryCardArt, LessonBadge } from "@/components/ui/art";
import { TergovBannerArt } from "@/components/ui/art/TergovArt";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { DifficultyMeter } from "@/components/ui/ChallengeLayout";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { WeekCircleItem } from "@/components/ui/HomeSections";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** 2-column signed-in dashboard layout: ~62% main, ~38% side on >= 1024px. */
export function DashboardColumns({
  main,
  side,
}: {
  main: ReactNode;
  side: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)]">
      <div className="flex min-w-0 flex-col gap-6">{main}</div>
      <aside className="flex min-w-0 flex-col gap-5">{side}</aside>
    </div>
  );
}

/** Slim greeting card with custom mountain/yurt horizon art. */
export function DashboardGreetingBanner({
  greeting,
  subtitle,
}: {
  greeting: string;
  subtitle: string;
}) {
  return (
    <section className="animate-rise relative overflow-hidden rounded-lg border border-line bg-card shadow-card">
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_220px]">
        <div className="flex flex-col justify-center gap-1 px-5 py-5 sm:px-6">
          <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]">
            {greeting}
          </h1>
          <p className="text-base text-ink-muted">{subtitle}</p>
        </div>
        <div className="hidden h-full min-h-[104px] overflow-hidden border-l border-line bg-deep sm:block">
          <BannerArt variant="greeting" />
        </div>
      </div>
    </section>
  );
}

export interface DashboardLessonRowItem {
  id: string;
  title: string;
  summary: string;
  href: string;
  percent: number;
  done: boolean;
  progressLabel: string;
}

/** "O‘qishim" card with Joriy / Yaqinda tabs, path progress bar, and next 4 lessons with connector lines. */
export function DashboardLearningCard({
  title,
  tabCurrentLabel,
  tabRecentLabel,
  pathTitle,
  pathHref,
  pathPercent,
  pathCountText,
  currentLessons,
  recentLessons,
  recentEmptyText,
  viewPathLabel,
  continueLabel,
  continueHref,
  doneLabel,
}: {
  title: string;
  tabCurrentLabel: string;
  tabRecentLabel: string;
  pathTitle: string;
  pathHref: string;
  pathPercent: number;
  pathCountText: string;
  currentLessons: DashboardLessonRowItem[];
  recentLessons: DashboardLessonRowItem[];
  recentEmptyText: string;
  viewPathLabel: string;
  continueLabel: string;
  continueHref: string;
  doneLabel: string;
}) {
  const [tab, setTab] = useState<"current" | "recent">("current");
  const rows = tab === "current" ? currentLessons : recentLessons;

  return (
    <section
      aria-label={title}
      className="animate-rise overflow-hidden rounded-lg border border-line bg-card shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink">
          {title}
        </h2>
        <div
          role="tablist"
          aria-label={title}
          className="inline-flex rounded-[5px] border border-line bg-deep p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "current"}
            onClick={() => setTab("current")}
            className={`min-h-9 sm:min-h-8 cursor-pointer rounded-[4px] px-3 py-1 text-xs font-semibold transition-colors ${focusRing} ${
              tab === "current"
                ? "bg-card text-ink shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {tabCurrentLabel}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "recent"}
            onClick={() => setTab("recent")}
            className={`min-h-9 sm:min-h-8 cursor-pointer rounded-[4px] px-3 py-1 text-xs font-semibold transition-colors ${focusRing} ${
              tab === "recent"
                ? "bg-card text-ink shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {tabRecentLabel}
          </button>
        </div>
      </div>

      {tab === "current" ? (
        <div className="border-b border-line bg-deep/40 px-5 py-4 sm:px-6">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-display text-base font-bold text-ink">
              {pathTitle}
            </span>
            <span className="flex items-center gap-2.5 font-mono text-xs tabular-nums">
              <span className="text-ink-muted">{pathCountText}</span>
              <span className="font-semibold text-accent">{pathPercent}%</span>
            </span>
          </div>
          <ProgressBar value={pathPercent} max={100} label={pathTitle} />
        </div>
      ) : null}

      <div role="tabpanel" className="px-5 py-4 sm:px-6">
        {rows.length === 0 ? (
          <p className="py-4 text-sm text-ink-muted">{recentEmptyText}</p>
        ) : (
          <ol className="relative flex flex-col">
            {rows.map((lesson, idx) => {
              const hasNext = idx < rows.length - 1;
              return (
                <li key={lesson.id} className="relative flex items-stretch gap-4">
                  {/* Badge + vertical connector line */}
                  <div className="relative flex shrink-0 flex-col items-center">
                    <div className="relative z-10 py-2">
                      <LessonBadge
                        slug={lesson.id}
                        progress={lesson.percent}
                        size={44}
                      />
                    </div>
                    {hasNext ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 top-[52px] w-0.5 bg-line"
                      />
                    ) : null}
                  </div>

                  <Link
                    href={lesson.href}
                    className={`group flex min-w-0 flex-1 items-center justify-between gap-3 rounded-[6px] px-3 py-2.5 transition-colors hover:bg-card-hover ${focusRing}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-display text-base font-bold text-ink group-hover:text-accent">
                          {lesson.title}
                        </span>
                        {lesson.done ? (
                          <CheckCircle2
                            size={15}
                            aria-label={doneLabel}
                            className="shrink-0 text-ok"
                          />
                        ) : null}
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-ink-muted">
                        {lesson.summary}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className="hidden font-mono text-xs text-ink-subtle tabular-nums sm:inline">
                        {lesson.progressLabel}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-deep/30 px-5 py-3.5 sm:px-6">
        <LinkButton href={pathHref} variant="secondary">
          {viewPathLabel}
        </LinkButton>
        <LinkButton href={continueHref} variant="primary">
          <span>{continueLabel}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </LinkButton>
      </div>
    </section>
  );
}

export interface DashboardChallengeCardItem {
  slug: string;
  title: string;
  category: string;
  /** Shown text; defaults to category. */
  categoryLabel?: string;
  difficulty: "easy" | "medium" | "hard";
  difficultyLabel: string;
  pointsLabel: string;
  href: string;
}

/** "Siz uchun masalalar" as a row of 3 vertical cards with category artwork. */
export function DashboardChallengeRow({
  title,
  allHref,
  allLabel,
  items,
  emptyText,
  emptyHref,
  emptyActionLabel,
}: {
  title: string;
  allHref: string;
  allLabel: string;
  items: DashboardChallengeCardItem[];
  emptyText: string;
  emptyHref: string;
  emptyActionLabel: string;
}) {
  return (
    <section className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink">
          {title}
        </h2>
        <Link
          href={allHref}
          className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent ${focusRing}`}
        >
          <span>{allLabel}</span>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {items.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                className={`group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-card shadow-card transition-colors hover:border-line-strong hover:bg-card-hover ${focusRing}`}
              >
                <CategoryCardArt category={item.category} />
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <DifficultyMeter
                        difficulty={item.difficulty}
                        label={item.difficultyLabel}
                      />
                      <Badge tone="accent">{item.pointsLabel}</Badge>
                    </div>
                    <h3 className="font-display text-base font-bold leading-snug text-ink group-hover:text-accent">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-ink-subtle">
                    {item.categoryLabel ?? item.category}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-card px-5 py-4">
          <p className="text-sm text-ink-muted">{emptyText}</p>
          <LinkButton href={emptyHref} variant="secondary">
            {emptyActionLabel}
          </LinkButton>
        </div>
      )}
    </section>
  );
}

/** Side column weekly mission card: 7 day circles + streak + "3 ta masala yeching" progress. */
export function WeeklyMissionCard({
  title,
  streak,
  streakLabel,
  days,
  missionTitle,
  missionSolved,
  missionTarget,
  missionDoneLabel,
}: {
  title: string;
  streak: number;
  streakLabel: string;
  days: WeekCircleItem[];
  missionTitle: string;
  missionSolved: number;
  missionTarget: number;
  missionDoneLabel: string;
}) {
  const clampedSolved = Math.min(missionSolved, missionTarget);
  const missionDone = missionSolved >= missionTarget;

  return (
    <section
      aria-label={title}
      className="animate-rise flex flex-col gap-5 rounded-lg border border-line bg-card p-5 shadow-card"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink">
          {title}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-line bg-deep px-2.5 py-1 font-mono text-xs font-semibold text-ink tabular-nums">
          <Flame
            size={15}
            aria-hidden="true"
            className={streak > 0 ? "text-warn" : "text-ink-subtle"}
          />
          <span>{streak}</span>
          <span className="font-sans font-normal text-ink-muted">{streakLabel}</span>
        </span>
      </div>

      <ol className="grid grid-cols-7 gap-1.5">
        {days.map((item) => {
          const circleClass = item.done
            ? `bg-accent text-on-accent ${
                item.isToday ? "ring-2 ring-accent ring-offset-2 ring-offset-card" : ""
              }`
            : item.isToday
              ? "border-2 border-accent bg-accent-soft text-accent"
              : "border border-line bg-deep text-ink-subtle";

          return (
            <li key={item.day} className="flex flex-col items-center gap-1.5">
              <span
                aria-label={`${item.label}: ${item.statusLabel}`}
                title={`${item.label} — ${item.statusLabel}`}
                className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold ${circleClass}`}
              >
                {item.done ? (
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                ) : item.isToday ? (
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                ) : null}
              </span>
              <span
                className={`font-mono text-[11px] ${
                  item.isToday ? "font-semibold text-ink" : "text-ink-subtle"
                }`}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-2.5 rounded-[6px] border border-line bg-deep/65 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
            {missionDone ? (
              <CheckCircle2 size={16} aria-hidden="true" className="shrink-0 text-ok" />
            ) : (
              <Target size={16} aria-hidden="true" className="shrink-0 text-accent" />
            )}
            <span>{missionDone ? missionDoneLabel : missionTitle}</span>
          </span>
          <span className="font-mono text-xs font-semibold text-accent tabular-nums">
            {clampedSolved}/{missionTarget}
          </span>
        </div>
        <ProgressBar
          value={clampedSolved}
          max={missionTarget}
          label={missionTitle}
        />
      </div>
    </section>
  );
}

/** Wide Tergov SOC simulator spotlight card shown on the signed-in dashboard. */
export function DashboardTergovCard({
  eyebrow,
  title,
  text,
  shiftsLabel,
  casesLabel,
  actionLabel,
  href = "/tergov",
}: {
  eyebrow: string;
  title: string;
  text: string;
  shiftsLabel: string;
  casesLabel: string;
  actionLabel: string;
  href?: string;
}) {
  return (
    <section
      aria-label={title}
      className="animate-rise grid grid-cols-1 overflow-hidden rounded-lg border border-accent/40 bg-card shadow-card transition-colors hover:border-accent sm:grid-cols-[minmax(0,1fr)_220px]"
    >
      <div className="flex flex-col justify-between gap-3.5 p-5">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">
              <ShieldAlert size={13} aria-hidden="true" />
              <span>{eyebrow}</span>
            </Badge>
            <span className="font-mono text-xs text-ink-subtle tabular-nums">
              {shiftsLabel} · {casesLabel}
            </span>
          </div>
          <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
            {title}
          </h2>
          <p className="text-sm leading-6 text-ink-muted">{text}</p>
        </div>
        <div className="pt-1">
          <LinkButton href={href} variant="primary" size="sm">
            <span>{actionLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
      <div className="hidden overflow-hidden border-l border-line bg-deep sm:block">
        <TergovBannerArt />
      </div>
    </section>
  );
}
