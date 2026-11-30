"use client";

import type { FormEvent, ReactNode } from "react";
import { CornerDownLeft, PlayCircle } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

export interface CommandBarProps {
  prompt: string;
  value: string;
  placeholder: string;
  ariaLabel: string;
  submitLabel: string;
  feedback?: string | null;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CommandBar({
  prompt,
  value,
  placeholder,
  ariaLabel,
  submitLabel,
  feedback,
  onChange,
  onSubmit,
}: CommandBarProps) {
  return (
    <div className="animate-rise rounded-lg border border-line bg-deep p-2 transition-colors focus-within:border-accent/60">
      <form
        onSubmit={onSubmit}
        className="flex flex-wrap items-center gap-2 sm:flex-nowrap"
      >
        <span className="shrink-0 pl-2 font-mono text-sm font-medium text-accent">
          {prompt}
        </span>
        <input
          type="text"
          aria-label={ariaLabel}
          placeholder={placeholder}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 min-w-0 flex-1 rounded-md bg-transparent px-2 py-2 font-mono text-sm text-ink caret-accent placeholder:text-ink-subtle focus-visible:outline-none"
        />
        <Button type="submit" variant="secondary" aria-label={submitLabel}>
          <CornerDownLeft size={16} aria-hidden="true" />
          <span>{submitLabel}</span>
        </Button>
      </form>
      {feedback ? (
        <p
          role="status"
          key={feedback}
          className="animate-rise px-2 pb-1 pt-2 font-mono text-xs text-ink-muted"
        >
          {feedback}
        </p>
      ) : null}
    </div>
  );
}

export function TileGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{children}</div>
  );
}

export function ContinueCard({
  sectionTitle,
  lessonTitle,
  subtitle,
  completedTasks,
  totalTasks,
  buttonLabel,
  href,
}: {
  sectionTitle: string;
  lessonTitle: string;
  subtitle?: string | null;
  completedTasks?: number;
  totalTasks?: number;
  buttonLabel: string;
  href: string;
}) {
  const hasProgress =
    typeof completedTasks === "number" &&
    typeof totalTasks === "number" &&
    totalTasks > 0;
  const percent = hasProgress ? Math.round((completedTasks / totalTasks) * 100) : null;

  return (
    <section
      aria-label={sectionTitle}
      className="animate-rise relative overflow-hidden rounded-lg border border-line-strong bg-card"
    >
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:p-7">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <span className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
            <PlayCircle size={14} aria-hidden="true" className="text-accent" />
            <span className="uppercase tracking-[0.12em] text-accent">{sectionTitle}</span>
            {hasProgress ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {completedTasks}/{totalTasks}
                </span>
              </>
            ) : null}
          </span>
          <h2 className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
            {lessonTitle}
          </h2>
          {subtitle ? (
            <p className="text-sm leading-6 text-ink-muted">{subtitle}</p>
          ) : null}
          {hasProgress ? (
            <ProgressBar
              value={completedTasks}
              max={totalTasks}
              label={lessonTitle}
            />
          ) : null}
        </div>
        <div className="flex shrink-0 items-end justify-between gap-5 sm:flex-col sm:items-end">
          {percent !== null ? (
            <span className="font-mono text-3xl font-semibold leading-none text-ink tabular-nums">
              {percent}
              <span className="text-lg text-ink-subtle">%</span>
            </span>
          ) : null}
          <LinkButton href={href} variant="primary">
            {buttonLabel}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
