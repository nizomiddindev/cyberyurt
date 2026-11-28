import Link from "next/link";
import { Check } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

export type RoadmapLessonStatus = "done" | "next" | "todo";

export interface RoadmapLesson {
  id: string;
  href: string;
  title: string;
  completedTasks: number;
  totalTasks: number;
  status: RoadmapLessonStatus;
}

export interface RoadmapModule {
  id: string;
  title: string;
  lessons: RoadmapLesson[];
}

export interface RoadmapPath {
  id: string;
  title: string;
  modules: RoadmapModule[];
}

function StopMarker({ status, number }: { status: RoadmapLessonStatus; number: number }) {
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

/**
 * Learning path as a roadmap: big numbered path header with progress, then
 * every lesson as a stop on one vertical line (done = filled check, next =
 * highlighted ring + "start" button, todo = number).
 */
export function PathRoadmap({
  path,
  index,
  tasksUnit,
  startLabel,
  doneLabel,
}: {
  path: RoadmapPath;
  index: number;
  tasksUnit: string;
  startLabel: string;
  doneLabel: string;
}) {
  const lessons = path.modules.flatMap((m) => m.lessons);
  const done = lessons.reduce((s, l) => s + Math.min(l.completedTasks, l.totalTasks), 0);
  const total = lessons.reduce((s, l) => s + l.totalTasks, 0);
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  // Stops are numbered 1..n across the whole path.
  const stopNumbers = new Map(lessons.map((lesson, i) => [lesson.id, i + 1]));

  return (
    <section
      aria-labelledby={`path-${path.id}`}
      className="animate-rise overflow-hidden rounded-lg border border-line bg-card"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <header className="flex flex-col gap-4 border-b border-line p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
        <div className="flex items-end gap-4">
          <span
            aria-hidden="true"
            className="font-display text-5xl font-bold leading-none text-line-strong sm:text-6xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2
            id={`path-${path.id}`}
            className="pb-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl"
          >
            {path.title}
          </h2>
        </div>
        <div className="flex w-full items-center gap-3 sm:w-56">
          <div className="flex-1">
            <ProgressBar value={done} max={total || 1} label={path.title} />
          </div>
          <span className="font-mono text-sm font-semibold text-ink tabular-nums">{percent}%</span>
        </div>
      </header>

      <div className="flex flex-col gap-6 p-5 sm:p-7">
        {path.modules.map((mod) => (
          <div key={mod.id} className="flex flex-col gap-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              {mod.title}
            </h3>
            <ol className="relative flex flex-col gap-2 before:absolute before:bottom-5 before:left-[17px] before:top-5 before:w-0.5 before:bg-line">
              {mod.lessons.map((lesson) => {
                const isNext = lesson.status === "next";
                return (
                  <li key={lesson.id} className="relative flex items-center gap-4">
                    <StopMarker
                      status={lesson.status}
                      number={stopNumbers.get(lesson.id) ?? 0}
                    />
                    <div
                      className={`flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3 rounded-md border px-4 py-3 transition-colors ${
                        isNext
                          ? "border-accent/50 bg-accent-soft/40"
                          : "border-transparent hover:border-line hover:bg-card-hover"
                      }`}
                    >
                      <Link
                        href={lesson.href}
                        className="group flex min-w-0 flex-col gap-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        <span className="text-base font-semibold text-ink underline-offset-4 group-hover:underline">
                          {lesson.title}
                        </span>
                        <span className="font-mono text-xs text-ink-subtle tabular-nums">
                          {lesson.status === "done"
                            ? doneLabel
                            : `${lesson.completedTasks}/${lesson.totalTasks} ${tasksUnit}`}
                        </span>
                      </Link>
                      {isNext ? (
                        <LinkButton href={lesson.href} variant="primary">
                          {startLabel}
                        </LinkButton>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
