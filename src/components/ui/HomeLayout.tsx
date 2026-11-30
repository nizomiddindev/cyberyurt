"use client";

import type { FormEvent } from "react";
import { CornerDownLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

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
    <div className="animate-rise rounded-lg border border-line bg-deep p-2 shadow-card transition-colors focus-within:border-accent/60">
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
          className="min-h-11 min-w-0 flex-1 rounded-[5px] bg-transparent px-2 py-2 font-mono text-sm text-ink caret-accent placeholder:text-ink-subtle focus-visible:outline-none"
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
