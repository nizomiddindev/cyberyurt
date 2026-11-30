"use client";

import Link from "next/link";
import type { RefObject } from "react";
import { ArrowLeft, ArrowRight, BookOpen, RotateCcw } from "lucide-react";
import { Button, LinkButton } from "./Button";
import { Notice } from "./Layout";
import { ProgressBar } from "./ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function RecapQuestionCard({
  stepCounterLabel,
  stepIndex,
  totalSteps,
  lessonTitle,
  prompt,
  options,
  selectedOption,
  submitted,
  isCorrect,
  correctAnswer,
  explanation,
  correctFeedback,
  wrongTitle,
  primaryLabel,
  headingRef,
  onSelect,
  onPrimaryAction,
}: {
  stepCounterLabel: string;
  stepIndex: number;
  totalSteps: number;
  lessonTitle: string;
  prompt: string;
  options: string[];
  selectedOption: string;
  submitted: boolean;
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
  correctFeedback: string;
  wrongTitle: string;
  primaryLabel: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onSelect: (option: string) => void;
  onPrimaryAction: () => void;
}) {
  return (
    <section className="animate-rise flex flex-col gap-5 rounded-lg border border-line bg-card p-5 sm:p-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3 font-mono text-xs text-ink-subtle">
          <span className="tabular-nums">{stepCounterLabel}</span>
          <span className="truncate">{lessonTitle}</span>
        </div>
        <ProgressBar
          value={stepIndex + 1}
          max={totalSteps}
          label={stepCounterLabel}
        />
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-lg font-bold leading-snug tracking-tight text-ink focus:outline-none sm:text-xl"
      >
        {prompt}
      </h2>

      <div className="flex flex-col gap-2">
        {options.map((option) => {
          const isSelected = selectedOption === option;
          const isRightOption = submitted && option === correctAnswer;
          const isWrongSelection = submitted && isSelected && !isCorrect;

          let stateClasses =
            "border-line bg-deep text-ink hover:border-line-strong hover:bg-card-hover";
          if (isRightOption) {
            stateClasses = "border-ok bg-ok-soft text-ink font-semibold";
          } else if (isWrongSelection) {
            stateClasses = "border-bad bg-bad-soft text-ink";
          } else if (isSelected) {
            stateClasses = "border-accent bg-accent-soft text-ink";
          }

          return (
            <button
              key={option}
              type="button"
              disabled={submitted}
              onClick={() => onSelect(option)}
              className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-left text-sm leading-6 transition-colors disabled:cursor-default sm:text-base ${focusRing} ${stateClasses}`}
            >
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {submitted ? (
        <Notice tone={isCorrect ? "success" : "error"}>
          <strong>{isCorrect ? correctFeedback : wrongTitle}</strong>{" "}
          {explanation}
        </Notice>
      ) : null}

      <div className="flex justify-end border-t border-line pt-4">
        <Button
          variant="primary"
          disabled={!submitted && !selectedOption}
          onClick={onPrimaryAction}
        >
          <span>{primaryLabel}</span>
          {submitted ? <ArrowRight size={16} aria-hidden="true" /> : null}
        </Button>
      </div>
    </section>
  );
}

export interface RecapReviewLesson {
  lessonId: string;
  lessonTitle: string;
  href: string;
}

export function RecapResultCard({
  scoreLabel,
  scoreText,
  allRightText,
  reviewTitle,
  reviewHint,
  wrongLessons,
  retryLabel,
  backHref,
  backLabel,
  headingRef,
  onRetry,
}: {
  scoreLabel: string;
  scoreText: string;
  allRightText: string;
  reviewTitle: string;
  reviewHint: string;
  wrongLessons: RecapReviewLesson[];
  retryLabel: string;
  backHref: string;
  backLabel: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRetry: () => void;
}) {
  return (
    <section className="animate-pop flex flex-col gap-6 rounded-lg border border-line-strong bg-card p-5 sm:p-8">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
          {scoreLabel}
        </span>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-3xl font-bold tracking-tight text-ink tabular-nums focus:outline-none sm:text-4xl"
        >
          {scoreText}
        </h2>
      </div>

      {wrongLessons.length === 0 ? (
        <p className="text-base leading-7 text-ink-muted">{allRightText}</p>
      ) : (
        <div className="flex flex-col gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              {reviewTitle}
            </h3>
            <p className="mt-0.5 text-sm text-ink-muted">{reviewHint}</p>
          </div>
          <ul className="overflow-hidden rounded-lg border border-line bg-deep/40">
            {wrongLessons.map((lesson) => (
              <li
                key={lesson.lessonId}
                className="border-b border-line last:border-b-0"
              >
                <Link
                  href={lesson.href}
                  className={`group flex min-h-12 items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-card-hover hover:text-accent ${focusRing}`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <BookOpen
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-ink-subtle group-hover:text-accent"
                    />
                    <span>{lesson.lessonTitle}</span>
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
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <LinkButton href={backHref} variant="primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{backLabel}</span>
        </LinkButton>
        <Button variant="secondary" onClick={onRetry}>
          <RotateCcw size={15} aria-hidden="true" />
          <span>{retryLabel}</span>
        </Button>
      </div>
    </section>
  );
}
