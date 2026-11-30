"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, CornerLeftUp } from "lucide-react";
import { Button } from "@/components/ui/Button";

/** Tool names on the left (a scrolling row on phones), the open tool on the right. */
export function ToolShell({ nav, children }: { nav: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6">
      <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
        {nav}
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function ToolNavGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex shrink-0 gap-2 lg:flex-col lg:gap-1">
      <span className="hidden px-3 pb-1 font-mono text-xs text-ink-subtle lg:block">{label}</span>
      {children}
    </div>
  );
}

export function ToolNavButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 cursor-pointer whitespace-nowrap rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line bg-card text-ink-muted hover:text-ink lg:border-transparent lg:bg-transparent lg:hover:bg-card"
      }`}
    >
      {label}
    </button>
  );
}

/** Panel of the open tool: name, what it is, then its controls. */
export function ToolPanel({
  title,
  info,
  children,
}: {
  title: string;
  info: string;
  children: ReactNode;
}) {
  return (
    <section className="animate-rise flex flex-col gap-5 rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink">{title}</h2>
        <p className="max-w-[68ch] text-[15px] leading-7 text-ink-muted">{info}</p>
      </div>
      {children}
    </section>
  );
}

export function TextArea({
  id,
  label,
  placeholder,
  value,
  rows = 4,
  onChange,
}: {
  id: string;
  label: string;
  placeholder?: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-muted">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-md border border-line bg-deep px-3 py-2.5 font-mono text-sm leading-6 text-ink placeholder:text-ink-subtle transition-colors hover:border-line-strong focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
      />
    </div>
  );
}

/** Result with "copy" and "use as input" buttons. */
export function OutputBox({
  label,
  value,
  error,
  copyLabel,
  copiedLabel,
  reuseLabel,
  onReuse,
}: {
  label: string;
  value: string;
  error?: string | null;
  copyLabel: string;
  copiedLabel: string;
  reuseLabel?: string;
  onReuse?: (value: string) => void;
}) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
    } catch {
      // Clipboard can be blocked by the browser; the text is still selectable.
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink-muted">{label}</span>
      <output
        aria-live="polite"
        className={`block min-h-24 whitespace-pre-wrap break-all rounded-md border bg-deep px-3 py-2.5 font-mono text-sm leading-6 ${
          error ? "border-bad/50 text-bad" : "border-line text-accent"
        }`}
      >
        {error ?? value}
      </output>
      {value && !error ? (
        <div className="flex flex-wrap gap-2 pt-1">
          <Button variant="secondary" onClick={() => void copy()}>
            {copied === value ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            <span>{copied === value ? copiedLabel : copyLabel}</span>
          </Button>
          {onReuse && reuseLabel ? (
            <Button variant="ghost" onClick={() => onReuse(value)}>
              <CornerLeftUp size={16} aria-hidden="true" />
              <span>{reuseLabel}</span>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function RangeInput({
  id,
  label,
  min,
  max,
  value,
  onChange,
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-ink-muted">
        <span>{label}</span>
        <span className="font-mono text-base font-semibold tabular-nums text-ink">{value}</span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 w-full cursor-pointer accent-accent focus-visible:outline-2 focus-visible:outline-accent"
      />
    </div>
  );
}

/** All shifts of a Caesar text, one per line; clicking a line picks that shift. */
export function VariantList({
  label,
  items,
  activeKey,
  onPick,
}: {
  label: string;
  items: { key: number; text: string }[];
  activeKey: number;
  onPick: (key: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink-muted">{label}</span>
      <ul className="max-h-80 overflow-y-auto rounded-md border border-line bg-deep">
        {items.map((item) => (
          <li key={item.key} className="border-b border-line last:border-b-0">
            <button
              type="button"
              onClick={() => onPick(item.key)}
              className={`flex min-h-11 w-full cursor-pointer items-center gap-4 px-3 py-1.5 text-left font-mono text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                item.key === activeKey
                  ? "bg-accent-soft text-accent"
                  : "text-ink hover:bg-card-hover"
              }`}
            >
              <span className="w-6 shrink-0 text-right tabular-nums text-ink-subtle">{item.key}</span>
              <span className="min-w-0 truncate">{item.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal bars, longest first. */
export function BarList({
  items,
}: {
  items: { key: string; value: number; share: number; label: string }[];
}) {
  const max = Math.max(0.0001, ...items.map((item) => item.share));
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.key} className="flex items-center gap-3 font-mono text-sm">
          <span className="w-5 shrink-0 text-center font-semibold uppercase text-ink">{item.key}</span>
          <span className="h-4 min-w-0 flex-1 overflow-hidden rounded-sm bg-line" aria-hidden="true">
            <span
              className="block h-full rounded-sm bg-accent transition-[width] duration-300"
              style={{ width: `${(item.share / max) * 100}%` }}
            />
          </span>
          <span className="w-24 shrink-0 text-right text-xs tabular-nums text-ink-muted">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

const strengthColors = ["bg-bad", "bg-bad", "bg-warn", "bg-ok", "bg-ok"] as const;

/** Five-step strength bar with its name and a list of what to improve. */
export function StrengthMeter({
  score,
  label,
  detail,
  issues,
}: {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  detail: string;
  issues: string[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
              step <= score ? strengthColors[score] : "bg-line"
            }`}
          />
        ))}
      </div>
      <div aria-live="polite" className="flex flex-col gap-2">
        <span className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-lg font-semibold text-ink">{label}</span>
          <span className="font-mono text-xs text-ink-muted">{detail}</span>
        </span>
        {issues.length > 0 ? (
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-6 text-ink-muted">
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
