"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  RotateCw,
} from "lucide-react";
import { BannerArt, LessonBadge, type BannerArtVariant } from "@/components/ui/art";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface LearnBannerStat {
  label: string;
  value: string;
}

/** Page banner for /darslar with title, one sentence, stat counters, and geometric art. */
export function LearnPageBanner({
  title,
  intro,
  stats,
}: {
  title: string;
  intro: string;
  stats: LearnBannerStat[];
}) {
  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_360px]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[32px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
              {title}
            </h1>
            <p className="max-w-[62ch] text-base leading-7 text-ink-muted">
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
        <div className="hidden min-h-[200px] overflow-hidden border-l border-line bg-deep lg:block">
          <BannerArt variant="learn" />
        </div>
      </div>
    </section>
  );
}

export type RoadmapLessonStatus = "done" | "next" | "todo";

export interface PathOverviewCardItem {
  id: string;
  title: string;
  levelLabel: string;
  outcome: string;
  moduleCountLabel: string;
  lessonCountLabel: string;
  minutesLabel: string;
  doneLessons: number;
  totalLessons: number;
  progressText: string;
  href: string;
  actionLabel: string;
  isCurrent: boolean;
  isComplete: boolean;
  artVariant: BannerArtVariant;
}

/** Learning path cards on /darslar: art left, title, difficulty tag, modules/lessons/time, outcome, progress, button. */
export function PathOverviewList({
  paths,
  doneLabel,
}: {
  paths: PathOverviewCardItem[];
  doneLabel: string;
}) {
  return (
    <ol className="flex flex-col gap-5">
      {paths.map((path, index) => {
        const percent =
          path.totalLessons > 0
            ? Math.round((path.doneLessons / path.totalLessons) * 100)
            : 0;

        return (
          <li
            key={path.id}
            className="animate-rise"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <article
              aria-labelledby={`path-card-${path.id}`}
              className={`grid grid-cols-1 overflow-hidden rounded-lg border bg-card shadow-card transition-colors md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[310px_minmax(0,1fr)] ${
                path.isCurrent
                  ? "border-accent/60"
                  : "border-line hover:border-line-strong"
              }`}
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-line bg-deep md:h-auto md:border-b-0 md:border-r">
                <BannerArt variant={path.artVariant} />
                <span className="absolute left-3 top-3 inline-flex h-7 items-center rounded-[4px] border border-line-strong bg-page/90 px-2 font-mono text-xs font-semibold text-accent tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-5 p-5 sm:p-6">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={path.isComplete ? "success" : path.isCurrent ? "accent" : "info"}>
                      {path.isComplete ? doneLabel : path.levelLabel}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle tabular-nums">
                      <Layers size={13} aria-hidden="true" />
                      {path.moduleCountLabel}
                    </span>
                    <span aria-hidden="true" className="text-ink-subtle">·</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle tabular-nums">
                      <BookOpen size={13} aria-hidden="true" />
                      {path.lessonCountLabel}
                    </span>
                    <span aria-hidden="true" className="text-ink-subtle">·</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle tabular-nums">
                      <Clock size={13} aria-hidden="true" />
                      {path.minutesLabel}
                    </span>
                  </div>

                  <h2
                    id={`path-card-${path.id}`}
                    className="font-display text-2xl font-bold leading-tight tracking-tight text-ink"
                  >
                    {path.title}
                  </h2>

                  <p className="max-w-[66ch] text-base leading-6 text-ink-muted">
                    {path.outcome}
                  </p>
                </div>

                <div className="flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:max-w-xs">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                      <span className="text-ink-muted">{path.progressText}</span>
                      <span className="font-semibold text-accent">{percent}%</span>
                    </div>
                    <ProgressBar
                      value={path.doneLessons}
                      max={path.totalLessons || 1}
                      label={path.title}
                    />
                  </div>
                  <LinkButton
                    href={path.href}
                    variant={path.isCurrent ? "primary" : "info"}
                  >
                    <span>{path.actionLabel}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </LinkButton>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

export interface RoadmapLesson {
  id: string;
  href: string;
  title: string;
  summary: string;
  minutesLabel: string;
  completedTasks: number;
  totalTasks: number;
  status: RoadmapLessonStatus;
}

export interface RoadmapModule {
  id: string;
  title: string;
  summary: string;
  lessons: RoadmapLesson[];
  recapHref: string;
  recapTitle: string;
  recapSummary: string;
}

export interface RoadmapPath {
  id: string;
  title: string;
  outcome: string;
  levelLabel: string;
  artVariant: BannerArtVariant;
  modulesCount: number;
  lessonsCount: number;
  minutesText: string;
  ctaHref: string;
  ctaLabel: string;
  modules: RoadmapModule[];
}

export interface PathDetailLabels {
  backLabel: string;
  statModules: string;
  statLessons: string;
  statTime: string;
  statLevel: string;
  whatYouLearn: string;
  tasksUnit: string;
  lessonsUnit: string;
  startLabel: string;
  continueLabel: string;
  doneLabel: string;
}

/** Detailed path page (/darslar/yol/[pathId]): hero banner with stats & CTA, checklist, expandable numbered modules. */
export function PathRoadmap({
  path,
  backHref,
  labels,
}: {
  path: RoadmapPath;
  backHref: string;
  labels: PathDetailLabels;
}) {
  const lessons = path.modules.flatMap((m) => m.lessons);
  const doneLessons = lessons.filter((l) => l.status === "done").length;
  const totalLessons = lessons.length;
  const percent =
    totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

  // All modules start expanded; user can collapse/expand each module card.
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(path.modules.map((m) => [m.id, true])),
  );

  function toggleModule(id: string) {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Path banner with art, stat row, progress bar, and green CTA */}
      <header className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_340px]">
          <div className="flex flex-col gap-5 p-5 sm:p-7">
            <Link
              href={backHref}
              className={`inline-flex min-h-11 sm:min-h-8 w-fit items-center gap-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-accent ${focusRing}`}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{labels.backLabel}</span>
            </Link>

            <div className="flex flex-col gap-2">
              <h1 className="font-display text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
                {path.title}
              </h1>
              <p className="max-w-[66ch] text-base leading-7 text-ink-muted">
                {path.outcome}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 rounded-[6px] border border-line bg-deep/65 p-3.5 sm:grid-cols-4">
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                  {labels.statModules}
                </dt>
                <dd className="font-display text-lg font-bold text-ink tabular-nums">
                  {path.modulesCount}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                  {labels.statLessons}
                </dt>
                <dd className="font-display text-lg font-bold text-ink tabular-nums">
                  {path.lessonsCount}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                  {labels.statTime}
                </dt>
                <dd className="font-display text-lg font-bold text-ink tabular-nums">
                  {path.minutesText}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                  {labels.statLevel}
                </dt>
                <dd className="font-display text-lg font-bold text-accent">
                  {path.levelLabel}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-col gap-1.5 sm:max-w-sm">
                <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                  <span className="text-ink-muted">
                    {doneLessons}/{totalLessons} {labels.lessonsUnit}
                  </span>
                  <span className="font-semibold text-accent">{percent}%</span>
                </div>
                <ProgressBar
                  value={doneLessons}
                  max={totalLessons || 1}
                  label={path.title}
                />
              </div>

              <LinkButton href={path.ctaHref} variant="primary" size="lg">
                <span>{path.ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
            </div>
          </div>

          <div className="hidden min-h-[240px] overflow-hidden border-l border-line bg-deep lg:block">
            <BannerArt variant={path.artVariant} />
          </div>
        </div>
      </header>

      {/* "Nimani o‘rganasiz" checklist */}
      <section className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
        <h2 className="mb-4 font-display text-xl font-bold tracking-tight text-ink">
          {labels.whatYouLearn}
        </h2>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {path.modules.map((mod) => (
            <li
              key={mod.id}
              className="flex items-start gap-3 rounded-[6px] border border-line bg-deep/50 px-4 py-3"
            >
              <CheckCircle2
                size={18}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-accent"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-ink">
                  {mod.title}
                </span>
                <span className="mt-0.5 block text-sm leading-5 text-ink-muted">
                  {mod.summary}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Numbered expandable module sections */}
      <div className="flex flex-col gap-5">
        {path.modules.map((mod, modIndex) => {
          const isOpen = Boolean(openModules[mod.id]);
          const modDoneCount = mod.lessons.filter((l) => l.status === "done").length;

          return (
            <section
              key={mod.id}
              aria-labelledby={`module-${mod.id}`}
              className="animate-rise overflow-hidden rounded-lg border border-line bg-card shadow-card"
              style={{ animationDelay: `${modIndex * 50}ms` }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleModule(mod.id)}
                className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-card-hover sm:px-6 ${focusRing}`}
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-line-strong bg-deep font-mono text-xs font-bold text-accent tabular-nums">
                    {String(modIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h2
                      id={`module-${mod.id}`}
                      className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl"
                    >
                      {mod.title}
                    </h2>
                    <p className="mt-0.5 max-w-[66ch] text-sm leading-6 text-ink-muted">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <Badge tone={modDoneCount === mod.lessons.length && mod.lessons.length > 0 ? "success" : "neutral"}>
                    {modDoneCount}/{mod.lessons.length}
                  </Badge>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`text-ink-muted transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </div>
              </button>

              {isOpen ? (
                <div className="border-t border-line p-4 sm:p-6">
                  <ol className="flex flex-col gap-2.5">
                    {mod.lessons.map((lesson) => {
                      const isNext = lesson.status === "next";
                      const ctaLabel =
                        lesson.completedTasks > 0
                          ? labels.continueLabel
                          : labels.startLabel;
                      const pct =
                        lesson.totalTasks > 0
                          ? Math.round((lesson.completedTasks / lesson.totalTasks) * 100)
                          : 0;

                      return (
                        <li key={lesson.id}>
                          <div
                            className={`flex flex-wrap items-center justify-between gap-3 rounded-[6px] border px-4 py-3 transition-colors ${
                              isNext
                                ? "border-accent/60 bg-accent-soft/45"
                                : "border-line bg-deep/45 hover:border-line-strong hover:bg-card-hover"
                            }`}
                          >
                            <Link
                              href={lesson.href}
                              className={`group flex min-w-0 flex-1 items-center gap-3.5 ${focusRing}`}
                            >
                              <LessonBadge
                                slug={lesson.id}
                                progress={pct}
                                size={44}
                              />
                              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="font-display text-base font-bold text-ink group-hover:text-accent">
                                  {lesson.title}
                                </span>
                                <span className="max-w-[62ch] text-sm leading-5 text-ink-muted">
                                  {lesson.summary}
                                </span>
                                <span className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-subtle tabular-nums">
                                  <span className="inline-flex items-center gap-1">
                                    <Clock size={12} aria-hidden="true" />
                                    {lesson.minutesLabel}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      lesson.status === "done"
                                        ? "font-semibold text-ok"
                                        : "text-ink-subtle"
                                    }
                                  >
                                    {lesson.status === "done"
                                      ? labels.doneLabel
                                      : `${lesson.completedTasks}/${lesson.totalTasks} ${labels.tasksUnit}`}
                                  </span>
                                </span>
                              </span>
                            </Link>

                            {isNext ? (
                              <LinkButton href={lesson.href} variant="primary">
                                {ctaLabel}
                              </LinkButton>
                            ) : lesson.status === "done" ? (
                              <Badge tone="success">{labels.doneLabel}</Badge>
                            ) : (
                              <ArrowRight
                                size={16}
                                aria-hidden="true"
                                className="hidden shrink-0 text-ink-subtle sm:block"
                              />
                            )}
                          </div>
                        </li>
                      );
                    })}

                    <li className="pt-1">
                      <Link
                        href={mod.recapHref}
                        className={`group flex min-h-14 items-center justify-between gap-3 rounded-[6px] border border-dashed border-line-strong bg-deep/40 px-4 py-3 transition-colors hover:border-accent hover:bg-card-hover ${focusRing}`}
                      >
                        <span className="flex min-w-0 items-center gap-3.5">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-line-strong bg-card text-accent">
                            <RotateCw size={17} aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-sm font-bold text-ink group-hover:text-accent">
                              {mod.recapTitle}
                            </span>
                            <span className="block text-xs text-ink-muted">
                              {mod.recapSummary}
                            </span>
                          </span>
                        </span>
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </Link>
                    </li>
                  </ol>
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
