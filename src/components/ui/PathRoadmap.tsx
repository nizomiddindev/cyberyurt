import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock, RotateCw } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export type RoadmapLessonStatus = "done" | "next" | "todo";

export interface PathOverviewCardItem {
  id: string;
  title: string;
  outcome: string;
  lessonCountLabel: string;
  minutesLabel: string;
  doneLessons: number;
  totalLessons: number;
  progressText: string;
  href: string;
  actionLabel: string;
  isCurrent: boolean;
  isComplete: boolean;
}

/** Vertical roadmap of learning paths on /darslar. Only the current path gets the primary button. */
export function PathOverviewList({
  paths,
  doneLabel,
}: {
  paths: PathOverviewCardItem[];
  doneLabel: string;
}) {
  return (
    <ol className="relative flex flex-col gap-5 before:absolute before:bottom-10 before:left-5 before:top-10 before:w-0.5 before:bg-line sm:before:left-6">
      {paths.map((path, index) => {
        const percent =
          path.totalLessons > 0
            ? Math.round((path.doneLessons / path.totalLessons) * 100)
            : 0;

        return (
          <li
            key={path.id}
            className="animate-rise relative flex items-start gap-4 sm:gap-6"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <span
              className={`relative z-10 mt-6 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-semibold tabular-nums sm:h-12 sm:w-12 ${
                path.isComplete
                  ? "bg-accent text-on-accent"
                  : path.isCurrent
                    ? "border-2 border-accent bg-card text-accent ring-4 ring-accent-soft"
                    : "border-2 border-line-strong bg-card text-ink-subtle"
              }`}
            >
              {path.isComplete ? (
                <>
                  <Check size={20} strokeWidth={3} aria-hidden="true" />
                  <span className="sr-only">{doneLabel}</span>
                </>
              ) : (
                String(index + 1).padStart(2, "0")
              )}
            </span>

            <section
              aria-labelledby={`path-card-${path.id}`}
              className={`flex min-w-0 flex-1 flex-col gap-5 rounded-lg border bg-card p-5 sm:p-7 ${
                path.isCurrent ? "border-accent/60" : "border-line"
              }`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id={`path-card-${path.id}`}
                    className="font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl"
                  >
                    {path.title}
                  </h2>
                  <span className="flex items-center gap-3 font-mono text-xs text-ink-subtle tabular-nums">
                    <span>{path.lessonCountLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} aria-hidden="true" />
                      {path.minutesLabel}
                    </span>
                  </span>
                </div>
                <p className="max-w-[66ch] text-sm leading-6 text-ink-muted sm:text-[15px]">
                  {path.outcome}
                </p>
              </div>

              <div className="flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:max-w-xs">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                    <span className="text-ink-muted">{path.progressText}</span>
                    <span className="font-semibold text-ink">{percent}%</span>
                  </div>
                  <ProgressBar
                    value={path.doneLessons}
                    max={path.totalLessons || 1}
                    label={path.title}
                  />
                </div>
                <LinkButton
                  href={path.href}
                  variant={path.isCurrent ? "primary" : "secondary"}
                >
                  <span>{path.actionLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </LinkButton>
              </div>
            </section>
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
  lessonCountLabel: string;
  minutesLabel: string;
  modules: RoadmapModule[];
}

function StopMarker({
  status,
  number,
}: {
  status: RoadmapLessonStatus;
  number: number;
}) {
  if (status === "done") {
    return (
      <span className="animate-pop relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
        <Check size={18} strokeWidth={3} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-card font-mono text-sm font-semibold tabular-nums ${
        status === "next"
          ? "border-accent text-accent ring-4 ring-accent-soft"
          : "border-line-strong text-ink-subtle"
      }`}
    >
      {number}
    </span>
  );
}

/** Detailed path page (/darslar/yol/[pathId]): header, modules with lessons, and Takrorlash row. */
export function PathRoadmap({
  path,
  backHref,
  backLabel,
  tasksUnit,
  startLabel,
  continueLabel,
  doneLabel,
}: {
  path: RoadmapPath;
  backHref: string;
  backLabel: string;
  tasksUnit: string;
  startLabel: string;
  continueLabel: string;
  doneLabel: string;
}) {
  const lessons = path.modules.flatMap((m) => m.lessons);
  const doneLessons = lessons.filter((l) => l.status === "done").length;
  const totalLessons = lessons.length;
  const percent =
    totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;
  const stopNumbers = new Map(lessons.map((lesson, i) => [lesson.id, i + 1]));

  return (
    <div className="flex flex-col gap-6">
      <header className="animate-rise flex flex-col gap-5 rounded-lg border border-line bg-card p-5 sm:p-7">
        <Link
          href={backHref}
          className={`inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent ${focusRing}`}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
            {path.title}
          </h1>
          <p className="max-w-[66ch] text-sm leading-6 text-ink-muted sm:text-base">
            {path.outcome}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-subtle tabular-nums">
            <span>{path.lessonCountLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} aria-hidden="true" />
              {path.minutesLabel}
            </span>
          </span>
          <div className="flex w-full items-center gap-3 sm:w-64">
            <div className="flex-1">
              <ProgressBar
                value={doneLessons}
                max={totalLessons || 1}
                label={path.title}
              />
            </div>
            <span className="font-mono text-sm font-semibold text-ink tabular-nums">
              {percent}%
            </span>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-6">
        {path.modules.map((mod, modIndex) => (
          <section
            key={mod.id}
            aria-labelledby={`module-${mod.id}`}
            className="animate-rise overflow-hidden rounded-lg border border-line bg-card"
            style={{ animationDelay: `${modIndex * 60}ms` }}
          >
            <div className="border-b border-line px-5 py-4 sm:px-6">
              <h2
                id={`module-${mod.id}`}
                className="font-display text-lg font-bold tracking-tight text-ink"
              >
                {mod.title}
              </h2>
              <p className="mt-1 max-w-[66ch] text-sm leading-6 text-ink-muted">
                {mod.summary}
              </p>
            </div>

            <div className="p-4 sm:p-6">
              <ol className="relative flex flex-col gap-2 before:absolute before:bottom-6 before:left-[17px] before:top-6 before:w-0.5 before:bg-line">
                {mod.lessons.map((lesson) => {
                  const isNext = lesson.status === "next";
                  const ctaLabel =
                    lesson.completedTasks > 0 ? continueLabel : startLabel;

                  return (
                    <li
                      key={lesson.id}
                      className="relative flex items-start gap-4"
                    >
                      <div className="pt-2.5">
                        <StopMarker
                          status={lesson.status}
                          number={stopNumbers.get(lesson.id) ?? 0}
                        />
                      </div>

                      <div
                        className={`flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3 rounded-md border px-4 py-3 transition-colors ${
                          isNext
                            ? "border-accent/50 bg-accent-soft/40"
                            : "border-transparent hover:border-line hover:bg-card-hover"
                        }`}
                      >
                        <Link
                          href={lesson.href}
                          className={`group flex min-w-0 flex-1 flex-col gap-1 ${focusRing}`}
                        >
                          <span className="text-base font-semibold text-ink underline-offset-4 group-hover:underline">
                            {lesson.title}
                          </span>
                          <span className="max-w-[60ch] text-sm leading-5 text-ink-muted">
                            {lesson.summary}
                          </span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-subtle tabular-nums">
                            <span>{lesson.minutesLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {lesson.status === "done"
                                ? doneLabel
                                : `${lesson.completedTasks}/${lesson.totalTasks} ${tasksUnit}`}
                            </span>
                          </span>
                        </Link>
                        {isNext ? (
                          <LinkButton href={lesson.href} variant="primary">
                            {ctaLabel}
                          </LinkButton>
                        ) : null}
                      </div>
                    </li>
                  );
                })}

                <li className="relative flex items-center gap-4 pt-1">
                  <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-dashed border-line-strong bg-deep text-ink-muted">
                    <RotateCw size={15} aria-hidden="true" />
                  </span>
                  <Link
                    href={mod.recapHref}
                    className={`group flex min-h-12 min-w-0 flex-1 items-center justify-between gap-3 rounded-md border border-dashed border-line-strong bg-deep/50 px-4 py-3 transition-colors hover:border-accent hover:bg-card-hover ${focusRing}`}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink group-hover:text-accent">
                        {mod.recapTitle}
                      </span>
                      <span className="block text-xs text-ink-muted">
                        {mod.recapSummary}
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
          </section>
        ))}
      </div>
    </div>
  );
}
