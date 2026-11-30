"use client";

import Link from "next/link";
import type { ReactNode, RefObject } from "react";
import { ArrowLeft, ArrowRight, Check, Flag, HelpCircle } from "lucide-react";
import { Button, LinkButton } from "./Button";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface LessonStepNavItem {
  index: number;
  title: string;
  done: boolean;
  current: boolean;
}

export function LessonPlayerShell({
  backHref,
  backLabel,
  lessonTitle,
  progressText,
  guestNotice,
  steps,
  onSelectStep,
  showTerminal,
  terminalSlot,
  bottomBar,
  children,
}: {
  backHref: string;
  backLabel: string;
  lessonTitle: string;
  progressText: string;
  guestNotice?: string | null;
  steps: LessonStepNavItem[];
  onSelectStep: (index: number) => void;
  showTerminal: boolean;
  terminalSlot?: ReactNode;
  bottomBar?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Compact top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <Link
            href={backHref}
            className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent ${focusRing}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <h1 className="truncate font-display text-base font-bold tracking-tight text-ink sm:text-lg">
            {lessonTitle}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {guestNotice ? (
            <span className="hidden text-xs text-ink-subtle sm:inline">
              {guestNotice}
            </span>
          ) : null}
          <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
            {progressText}
          </span>
        </div>
      </div>

      {/* Mobile thin progress dots on top */}
      <nav
        aria-label={lessonTitle}
        className="flex items-center gap-1.5 lg:hidden"
      >
        {steps.map((step) => (
          <button
            key={step.index}
            type="button"
            aria-label={step.title}
            aria-current={step.current ? "step" : undefined}
            onClick={() => onSelectStep(step.index)}
            className={`flex min-h-11 flex-1 cursor-pointer items-center py-4 ${focusRing}`}
          >
            <span
              className={`block h-1.5 w-full rounded-full transition-colors ${
                step.current
                  ? "bg-accent"
                  : step.done
                    ? "bg-accent/55"
                    : "bg-line-strong"
              }`}
            />
          </button>
        ))}
      </nav>

      {/* Main layout: desktop left step sidebar (>=1024px) + middle step + optional right terminal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[216px_minmax(0,1fr)] lg:items-start">
        {/* Desktop left step list */}
        <nav
          aria-label={lessonTitle}
          className="hidden lg:sticky lg:top-20 lg:block"
        >
          <ol className="flex flex-col gap-1">
            {steps.map((step) => (
              <li key={step.index}>
                <button
                  type="button"
                  aria-current={step.current ? "step" : undefined}
                  onClick={() => onSelectStep(step.index)}
                  className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors ${focusRing} ${
                    step.current
                      ? "border-accent/60 bg-accent-soft/50 font-semibold text-ink"
                      : "border-transparent text-ink-muted hover:border-line hover:bg-card hover:text-ink"
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold tabular-nums ${
                      step.done
                        ? "bg-accent text-on-accent"
                        : step.current
                          ? "border-2 border-accent text-accent"
                          : "border border-line-strong text-ink-subtle"
                    }`}
                  >
                    {step.done ? (
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    ) : (
                      step.index + 1
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-left leading-5">
                    {step.title.replace(/^Vazifa \d+:\s*/, "")}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* Step content + persistent terminal */}
        <div
          className={
            showTerminal
              ? "grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start"
              : "min-w-0"
          }
        >
          <div className={showTerminal ? "min-w-0" : "mx-auto w-full max-w-[68ch] min-w-0"}>
            <article className="animate-rise rounded-lg border border-line bg-card p-5 sm:p-8">
              {children}
            </article>
            {bottomBar}
          </div>

          {terminalSlot ? (
            <div
              className={
                showTerminal
                  ? "animate-rise min-w-0 lg:sticky lg:top-20"
                  : "hidden"
              }
            >
              {terminalSlot}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export interface UnfinishedPrereqLink {
  id: string;
  title: string;
  href: string;
}

export function LessonStepBody({
  eyebrow,
  title,
  headingRef,
  prereqPrefix,
  unfinishedPrereqs,
  children,
}: {
  eyebrow: string;
  title: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  prereqPrefix?: string;
  unfinishedPrereqs?: UnfinishedPrereqLink[];
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
          {eyebrow}
        </span>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-bold leading-snug tracking-tight text-ink focus:outline-none sm:text-[26px]"
        >
          {title}
        </h2>
        {unfinishedPrereqs && unfinishedPrereqs.length > 0 && prereqPrefix ? (
          <p className="mt-1 text-xs leading-5 text-ink-subtle">
            {prereqPrefix}{" "}
            {unfinishedPrereqs.map((prereq, idx) => (
              <span key={prereq.id}>
                {idx > 0 ? ", " : ""}
                <Link
                  href={prereq.href}
                  className={`underline decoration-line-strong underline-offset-2 transition-colors hover:text-accent hover:decoration-accent ${focusRing}`}
                >
                  {prereq.title}
                </Link>
              </span>
            ))}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

export function LessonBottomBar({
  canGoBack,
  backLabel,
  onBack,
  hasSimpler,
  simplerActive,
  simplerLabel,
  normalLabel,
  onToggleSimpler,
  canSkip,
  skipLabel,
  onSkip,
  primaryLabel,
  primaryDisabled,
  onPrimary,
  showPrimaryArrow,
}: {
  canGoBack: boolean;
  backLabel: string;
  onBack: () => void;
  hasSimpler: boolean;
  simplerActive: boolean;
  simplerLabel: string;
  normalLabel: string;
  onToggleSimpler: () => void;
  canSkip: boolean;
  skipLabel: string;
  onSkip: () => void;
  primaryLabel?: string;
  primaryDisabled?: boolean;
  onPrimary?: () => void;
  showPrimaryArrow?: boolean;
}) {
  return (
    <div className="sticky bottom-[var(--bottom-nav-h)] z-20 -mx-4 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line bg-page px-4 py-3 sm:mx-0 sm:rounded-lg sm:border">
      <div className="flex flex-wrap items-center gap-2">
        {canGoBack ? (
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{backLabel}</span>
          </Button>
        ) : null}
        {hasSimpler ? (
          <Button variant="secondary" onClick={onToggleSimpler}>
            <HelpCircle size={16} aria-hidden="true" />
            <span>{simplerActive ? normalLabel : simplerLabel}</span>
          </Button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {canSkip ? (
          <Button variant="ghost" onClick={onSkip}>
            <span>{skipLabel}</span>
          </Button>
        ) : null}
        {primaryLabel && onPrimary ? (
          <Button
            variant="primary"
            disabled={primaryDisabled}
            onClick={onPrimary}
          >
            <span>{primaryLabel}</span>
            {showPrimaryArrow ? (
              <ArrowRight size={16} aria-hidden="true" />
            ) : null}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export interface LessonRelatedChallenge {
  slug: string;
  title: string;
  meta: string;
  solved: boolean;
  href: string;
}

export function LessonResultStep({
  eyebrow,
  title,
  headingRef,
  learnedTitle,
  tasks,
  practiceTitle,
  challenges,
  solvedLabel,
  primaryHref,
  primaryLabel,
}: {
  eyebrow: string;
  title: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  learnedTitle: string;
  tasks: { id: string; title: string; done: boolean }[];
  practiceTitle: string;
  challenges: LessonRelatedChallenge[];
  solvedLabel: string;
  primaryHref: string;
  primaryLabel: string;
}) {
  return (
    <div className="animate-pop flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          {eyebrow}
        </span>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-bold leading-snug tracking-tight text-ink focus:outline-none sm:text-3xl"
        >
          {title}
        </h2>
      </div>

      <div className="flex flex-col gap-2.5">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
          {learnedTitle}
        </h3>
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 text-sm leading-6 text-ink sm:text-base"
            >
              <span
                className={`mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  task.done
                    ? "bg-accent text-on-accent"
                    : "border border-line-strong text-ink-subtle"
                }`}
              >
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{task.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {challenges.length > 0 ? (
        <div className="flex flex-col gap-2.5 border-t border-line pt-5">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
            {practiceTitle}
          </h3>
          <ul className="overflow-hidden rounded-lg border border-line bg-deep/50">
            {challenges.map((ch) => (
              <li key={ch.slug} className="border-b border-line last:border-b-0">
                <Link
                  href={ch.href}
                  className={`group flex min-h-14 items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-card-hover ${focusRing}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Flag
                      size={16}
                      aria-hidden="true"
                      className={
                        ch.solved
                          ? "shrink-0 text-ok"
                          : "shrink-0 text-ink-subtle group-hover:text-accent"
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

      <div className="border-t border-line pt-5">
        <LinkButton href={primaryHref} variant="primary">
          <span>{primaryLabel}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </LinkButton>
      </div>
    </div>
  );
}
