"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { GripVertical } from "lucide-react";

export function ProseParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[72ch] text-base leading-8 text-ink sm:text-[17px]">
      {children}
    </p>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-[4px] border border-line bg-deep px-1.5 py-0.5 font-mono text-sm text-accent">
      {children}
    </code>
  );
}

const DEFAULT_TERMINAL_PCT = 44;
const MIN_TERMINAL_PCT = 32;
const MAX_TERMINAL_PCT = 60;

/**
 * Desktop resizable split layout (saved width in localStorage); stacked on phones.
 * Keeps `right` mounted when hidden so the terminal keeps its session and files.
 */
export function LessonSplitLayout({
  left,
  right,
  showRight,
  storageKey = "cyberyurt:terminal-width",
  resizeLabel = "Terminal kengligini sozlash",
}: {
  left: ReactNode;
  right?: ReactNode;
  showRight: boolean;
  storageKey?: string;
  resizeLabel?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rightPct, setRightPct] = useState<number>(DEFAULT_TERMINAL_PCT);
  const [dragging, setDragging] = useState(false);

  // Hydrate saved width from localStorage on client.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = Number(saved);
        if (
          Number.isFinite(parsed) &&
          parsed >= MIN_TERMINAL_PCT &&
          parsed <= MAX_TERMINAL_PCT
        ) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setRightPct(parsed);
        }
      }
    } catch {
      // Ignore storage errors (private mode, etc.)
    }
  }, [storageKey]);

  useEffect(() => {
    if (!dragging) return;

    function onPointerMove(event: PointerEvent) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const pct = ((rect.right - event.clientX) / rect.width) * 100;
      const clamped = Math.round(
        Math.min(MAX_TERMINAL_PCT, Math.max(MIN_TERMINAL_PCT, pct)),
      );
      setRightPct(clamped);
    }

    function onPointerUp() {
      setDragging(false);
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [dragging]);

  // Persist whenever rightPct settles and notify terminal FitAddon to refit.
  useEffect(() => {
    if (dragging) return;
    try {
      window.localStorage.setItem(storageKey, String(rightPct));
    } catch {
      // Ignore storage errors
    }
    if (showRight) {
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    }
  }, [dragging, rightPct, showRight, storageKey]);

  const leftPct = 100 - rightPct;
  const splitVars = showRight
    ? ({
        "--split-left": `${leftPct}%`,
        "--split-right": `${rightPct}%`,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      ref={containerRef}
      style={splitVars}
      className={
        showRight
          ? `flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-0 ${
              dragging ? "select-none" : ""
            }`
          : "mx-auto w-full max-w-4xl"
      }
    >
      <div
        className={`flex w-full min-w-0 flex-1 flex-col gap-5 ${
          showRight ? "lg:basis-[var(--split-left)] lg:pr-3" : ""
        }`}
      >
        {left}
      </div>

      {showRight && right ? (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={resizeLabel}
          aria-valuemin={MIN_TERMINAL_PCT}
          aria-valuemax={MAX_TERMINAL_PCT}
          aria-valuenow={rightPct}
          tabIndex={0}
          onPointerDown={() => setDragging(true)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              setRightPct((p) => Math.min(MAX_TERMINAL_PCT, p + 2));
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              setRightPct((p) => Math.max(MIN_TERMINAL_PCT, p - 2));
            }
          }}
          className="hidden lg:sticky lg:top-20 lg:flex lg:h-[60vh] lg:w-4 lg:shrink-0 lg:cursor-col-resize lg:items-center lg:justify-center lg:rounded-[4px] lg:text-ink-subtle lg:transition-colors lg:hover:bg-card-hover lg:hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
        >
          <GripVertical size={14} aria-hidden="true" />
        </div>
      ) : null}

      {right ? (
        <div
          className={
            showRight
              ? "animate-rise w-full min-w-0 lg:sticky lg:top-20 lg:w-auto lg:shrink-0 lg:basis-[var(--split-right)] lg:pl-2"
              : "hidden"
          }
        >
          {right}
        </div>
      ) : null}
    </div>
  );
}

export function ChoiceList({
  options,
  selected,
  onSelect,
  disabled = false,
}: {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
  disabled?: boolean;
}) {
  return (
    <div role="radiogroup" className="flex flex-col gap-2">
      {options.map((option) => {
        const active = selected === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onSelect(option)}
            className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-[5px] border px-3.5 py-2.5 text-left text-base leading-6 transition-colors disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
              active
                ? "border-accent bg-accent-soft text-ink"
                : "border-line bg-deep text-ink hover:border-line-strong hover:bg-card-hover"
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                active ? "border-accent" : "border-line-strong"
              }`}
            >
              {active ? (
                <span className="animate-pop h-2.5 w-2.5 rounded-full bg-accent" />
              ) : null}
            </span>
            <span>{option}</span>
          </button>
        );
      })}
    </div>
  );
}

export function GlossaryCard({
  term,
  definition,
  analogy,
  analogyLabel,
}: {
  term: string;
  definition: string;
  analogy?: string;
  analogyLabel: string;
}) {
  return (
    <article className="animate-rise rounded-lg border border-line bg-card p-5 shadow-card">
      <h2 className="font-display text-lg font-bold text-accent">{term}</h2>
      <p className="mt-1.5 max-w-[72ch] text-base leading-7 text-ink">{definition}</p>
      {analogy ? (
        <p className="mt-3 border-t border-line pt-3 text-sm leading-6 text-ink-muted">
          <strong className="font-semibold text-ink">
            {analogyLabel}:{" "}
          </strong>
          {analogy}
        </p>
      ) : null}
    </article>
  );
}

export function QuestionBox({
  prompt,
  children,
}: {
  prompt: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-deep/70 p-4 sm:p-5">
      <p className="mb-3 text-base font-semibold text-ink">{prompt}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}
