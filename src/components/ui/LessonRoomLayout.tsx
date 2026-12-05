"use client";

import { useMessages } from "@/locales/client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flag,
  HelpCircle,
  ListChecks,
  Terminal as TerminalIcon,
} from "lucide-react";
import { LessonBadge } from "@/components/ui/art";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface LessonRelatedChallenge {
  slug: string;
  title: string;
  meta: string;
  solved: boolean;
  href: string;
}

export interface UnfinishedPrereqLink {
  id: string;
  title: string;
  href: string;
}

/** Top room banner for /darslar/[slug]. */
export function LessonRoomBanner({
  lessonId,
  learnLabel,
  pathTitle,
  pathHref,
  moduleTitle,
  title,
  summary,
  levelLabel,
  minutesLabel,
  tasksCountLabel,
  completedTasks,
  totalTasks,
  terminalOpen,
  terminalLabel,
  onToggleTerminal,
  guestNotice,
}: {
  lessonId: string;
  learnLabel: string;
  pathTitle: string;
  pathHref: string;
  moduleTitle: string;
  title: string;
  summary?: string;
  levelLabel: string;
  minutesLabel: string;
  tasksCountLabel: string;
  completedTasks: number;
  totalTasks: number;
  terminalOpen: boolean;
  terminalLabel: string;
  onToggleTerminal: () => void;
  guestNotice?: string | null;
}) {
  const uiText = useMessages().ui;
  const percent =
    totalTasks > 0 ? Math.min(100, Math.round((completedTasks / totalTasks) * 100)) : 0;

  return (
    <header className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div className="flex flex-col gap-5 p-5 sm:p-6">
        {/* Breadcrumb */}
        <nav
          aria-label={uiText.breadcrumb}
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink-subtle"
        >
          <Link href="/darslar" className={`hover:text-accent ${focusRing}`}>
            {learnLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={pathHref} className={`hover:text-accent ${focusRing}`}>
            {pathTitle}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink-muted">{moduleTitle}</span>
        </nav>

        {/* Main header row: round badge + title/summary/tags + terminal toggle */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <LessonBadge slug={lessonId} progress={percent} size={58} />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
                {title}
              </h1>
              {summary ? (
                <p className="max-w-[66ch] text-base leading-6 text-ink-muted">
                  {summary}
                </p>
              ) : null}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <Badge tone="info">{levelLabel}</Badge>
                <Badge>
                  <Clock size={12} aria-hidden="true" />
                  <span>{minutesLabel}</span>
                </Badge>
                <Badge>
                  <ListChecks size={12} aria-hidden="true" />
                  <span>{tasksCountLabel}</span>
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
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

        {/* Full-width progress bar with % underneath */}
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <ProgressBar value={completedTasks} max={totalTasks || 1} label={title} />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-ink-muted tabular-nums">
              <span className="text-accent">{percent}%</span> · {completedTasks}/{totalTasks}
            </span>
            {guestNotice ? (
              <span className="text-ink-subtle">{guestNotice}</span>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

/** Numbered room task accordion ("1-vazifa Senariy", "2-vazifa ..."). */
export function LessonTaskAccordion({
  numberLabel,
  title,
  done,
  open,
  doneLabel,
  onToggle,
  sectionRef,
  children,
}: {
  numberLabel: string;
  title: string;
  done: boolean;
  open: boolean;
  doneLabel: string;
  onToggle: () => void;
  sectionRef?: (el: HTMLElement | null) => void;
  children: ReactNode;
}) {
  return (
    <section
      ref={sectionRef}
      className={`scroll-mt-24 overflow-hidden rounded-lg border bg-card shadow-card transition-colors ${
        open
          ? "border-line-strong border-l-4 border-l-accent"
          : done
            ? "border-line border-l-4 border-l-ok/60"
            : "border-line"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-card-hover sm:px-5 ${focusRing}`}
      >
        <span className="flex min-w-0 flex-wrap items-center gap-2.5 sm:flex-nowrap">
          <span
            className={`inline-flex shrink-0 items-center rounded-[4px] border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${
              done
                ? "border-ok/40 bg-ok-soft text-ok"
                : open
                  ? "border-accent/50 bg-accent-soft text-accent"
                  : "border-line bg-deep text-ink-subtle"
            }`}
          >
            {numberLabel}
          </span>
          <span className="min-w-0 font-display text-base font-bold leading-snug text-ink sm:text-[17px]">
            {title}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-2.5">
          {done ? (
            <CheckCircle2
              size={19}
              aria-label={doneLabel}
              className="animate-pop text-ok"
            />
          ) : null}
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`text-ink-muted transition-transform duration-150 ${
              open ? "rotate-180 text-accent" : ""
            }`}
          />
        </span>
      </button>

      {open ? (
        <div className="animate-rise flex flex-col gap-5 border-t border-line px-4 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
      ) : null}
    </section>
  );
}

/** Quiet prerequisite strip shown inside 1-vazifa Senariy when prereqs are unfinished. */
export function LessonPrereqRow({
  prefix,
  items,
}: {
  prefix: string;
  items: UnfinishedPrereqLink[];
}) {
  if (items.length === 0) return null;
  return (
    <p className="rounded-[5px] border border-line bg-deep/60 px-3.5 py-2.5 text-sm text-ink-muted">
      {prefix}{" "}
      {items.map((prereq, idx) => (
        <span key={prereq.id}>
          {idx > 0 ? ", " : ""}
          <Link
            href={prereq.href}
            className={`font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent ${focusRing}`}
          >
            {prereq.title}
          </Link>
        </span>
      ))}
    </p>
  );
}

/** "Tushunmadim" / "Asosiy matn" toggle row inside a task. */
export function SimplerToggleRow({
  active,
  simplerLabel,
  normalLabel,
  onToggle,
}: {
  active: boolean;
  simplerLabel: string;
  normalLabel: string;
  onToggle: () => void;
}) {
  return (
    <div>
      <Button variant="secondary" size="sm" onClick={onToggle}>
        <HelpCircle size={15} aria-hidden="true" />
        <span>{active ? normalLabel : simplerLabel}</span>
      </Button>
    </div>
  );
}

/**
 * "Savollarga javob bering" block inside a room task:
 * prompt, options or input with "Tekshirish" on the right (below on phones),
 * green "To‘g‘ri javob" button state on right answer, explanation notice on wrong.
 */
export function LessonAnswerBlock({
  sectionTitle,
  prompt,
  isOptions,
  control,
  checkLabel,
  correctButtonLabel,
  isCorrect,
  canCheck,
  onCheck,
  feedback,
}: {
  sectionTitle: string;
  prompt: string;
  isOptions: boolean;
  control: ReactNode;
  checkLabel: string;
  correctButtonLabel: string;
  isCorrect: boolean;
  canCheck: boolean;
  onCheck: () => void;
  feedback?: ReactNode;
}) {
  const actionButton = isCorrect ? (
    <span
      role="status"
      className="animate-pop inline-flex min-h-11 sm:min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-[5px] border border-ok/50 bg-ok-soft px-4 py-2 text-sm font-semibold text-ok"
    >
      <CheckCircle2 size={16} aria-hidden="true" />
      <span>{correctButtonLabel}</span>
    </span>
  ) : (
    <Button
      type="submit"
      variant="primary"
      disabled={!canCheck}
    >
      {checkLabel}
    </Button>
  );

  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-deep/75">
      <div className="border-b border-line bg-header/55 px-4 py-2.5">
        <span className="font-display text-sm font-bold text-ink">
          {sectionTitle}
        </span>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!isCorrect && canCheck) onCheck();
        }}
        className="flex flex-col gap-3.5 p-4 sm:p-5"
      >
        <p className="max-w-[72ch] text-base font-semibold leading-6 text-ink">
          {prompt}
        </p>

        {isOptions ? (
          <>
            {control}
            <div className="flex justify-end pt-1">{actionButton}</div>
          </>
        ) : (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">{control}</div>
            <div className="shrink-0">{actionButton}</div>
          </div>
        )}

        {feedback}
      </form>
    </div>
  );
}

/** Completion summary card at the end of the lesson room. */
export function LessonCompletionCard({
  sectionRef,
  allDone,
  eyebrow,
  title,
  learnedTitle,
  tasks,
  practiceTitle,
  challenges,
  solvedLabel,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  sectionRef?: (el: HTMLElement | null) => void;
  allDone: boolean;
  eyebrow: string;
  title: string;
  learnedTitle: string;
  tasks: { id: string; title: string; done: boolean }[];
  practiceTitle: string;
  challenges: LessonRelatedChallenge[];
  solvedLabel: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <section
      ref={sectionRef}
      className={`scroll-mt-24 flex flex-col gap-6 rounded-lg border bg-card p-5 shadow-card sm:p-6 ${
        allDone ? "border-ok/60" : "border-line"
      }`}
    >
      <div className="flex flex-col gap-1.5">
        <span
          className={`font-mono text-xs font-semibold uppercase tracking-[0.12em] ${
            allDone ? "text-ok" : "text-ink-subtle"
          }`}
        >
          {eyebrow}
        </span>
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
      </div>

      <div className="flex flex-col gap-2.5">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
          {learnedTitle}
        </h3>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-2.5 rounded-[5px] border border-line bg-deep/50 px-3 py-2 text-sm leading-6 text-ink"
            >
              <span
                className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                  task.done
                    ? "bg-ok text-on-accent"
                    : "border border-line-strong text-ink-subtle"
                }`}
              >
                <Check size={10} strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{task.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {challenges.length > 0 ? (
        <div className="flex flex-col gap-2.5 border-t border-line pt-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            {practiceTitle}
          </h3>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {challenges.map((ch) => (
              <li key={ch.slug}>
                <Link
                  href={ch.href}
                  className={`group flex min-h-14 items-center justify-between gap-3 rounded-[6px] border border-line bg-deep/55 px-4 py-3 transition-colors hover:border-line-strong hover:bg-card-hover ${focusRing}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Flag
                      size={16}
                      aria-hidden="true"
                      className={
                        ch.solved
                          ? "shrink-0 text-ok"
                          : "shrink-0 text-accent"
                      }
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink group-hover:text-accent">
                        {ch.title}
                      </span>
                      <span className="block font-mono text-xs text-ink-subtle">
                        {ch.meta}
                        {ch.solved ? ` · ${solvedLabel}` : ""}
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-ink-subtle group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <LinkButton href={secondaryHref} variant="secondary">
          {secondaryLabel}
        </LinkButton>
        <LinkButton href={primaryHref} variant="primary">
          <span>{primaryLabel}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </LinkButton>
      </div>
    </section>
  );
}
