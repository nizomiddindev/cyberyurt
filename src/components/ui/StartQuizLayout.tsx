"use client";

import type { RefObject } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Button, LinkButton } from "./Button";
import { ProgressBar } from "./ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface StartOptionItem {
  value: string;
  label: string;
}

export function StartQuizCard({
  stepIndex,
  totalSteps,
  stepCounterLabel,
  question,
  options,
  selectedValue,
  backLabel,
  canGoBack,
  headingRef,
  onSelect,
  onBack,
}: {
  stepIndex: number;
  totalSteps: number;
  stepCounterLabel: string;
  question: string;
  options: StartOptionItem[];
  selectedValue?: string;
  backLabel: string;
  canGoBack: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onSelect: (value: string) => void;
  onBack: () => void;
}) {
  return (
    <section className="animate-rise flex flex-col gap-6 rounded-lg border border-line bg-card p-5 sm:p-8">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs text-ink-subtle tabular-nums">
          {stepCounterLabel}
        </span>
        <ProgressBar
          value={stepIndex + 1}
          max={totalSteps}
          label={stepCounterLabel}
        />
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-xl font-bold leading-snug tracking-tight text-ink focus:outline-none sm:text-2xl"
      >
        {question}
      </h2>

      <div className="flex flex-col gap-2.5">
        {options.map((opt) => {
          const active = opt.value === selectedValue;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelect(opt.value)}
              className={`group flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors sm:text-base ${focusRing} ${
                active
                  ? "border-accent bg-accent-soft text-ink"
                  : "border-line bg-deep text-ink hover:border-line-strong hover:bg-card-hover"
              }`}
            >
              <span>{opt.label}</span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </button>
          );
        })}
      </div>

      {canGoBack ? (
        <div className="border-t border-line pt-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{backLabel}</span>
          </Button>
        </div>
      ) : null}
    </section>
  );
}

export function StartResultCard({
  eyebrow,
  pathLabel,
  pathTitle,
  lessonTitle,
  reason,
  startHref,
  startLabel,
  restartLabel,
  headingRef,
  onRestart,
}: {
  eyebrow: string;
  pathLabel: string;
  pathTitle: string;
  lessonTitle: string;
  reason: string;
  startHref: string;
  startLabel: string;
  restartLabel: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
}) {
  return (
    <section className="animate-pop flex flex-col gap-6 rounded-lg border border-line-strong bg-card p-5 sm:p-8">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {eyebrow}
        </span>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-bold leading-tight tracking-tight text-ink focus:outline-none sm:text-3xl"
        >
          {lessonTitle}
        </h2>
        <p className="font-mono text-xs text-ink-muted">
          {pathLabel}: {pathTitle}
        </p>
      </div>

      <p className="max-w-[60ch] text-base leading-7 text-ink-muted">{reason}</p>

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <LinkButton href={startHref} variant="primary">
          <span>{startLabel}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </LinkButton>
        <Button variant="ghost" onClick={onRestart}>
          <RotateCcw size={15} aria-hidden="true" />
          <span>{restartLabel}</span>
        </Button>
      </div>
    </section>
  );
}
