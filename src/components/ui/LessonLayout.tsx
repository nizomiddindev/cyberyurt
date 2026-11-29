import type { ReactNode } from "react";

export function ProseParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[68ch] text-base leading-8 text-ink sm:text-[17px]">
      {children}
    </p>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-line bg-deep px-1.5 py-0.5 font-mono text-sm text-accent">
      {children}
    </code>
  );
}

export function LessonSplitLayout({
  left,
  right,
  showRight,
}: {
  left: ReactNode;
  right?: ReactNode;
  showRight: boolean;
}) {
  return (
    <div
      className={
        showRight
          ? "grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start"
          : "mx-auto max-w-3xl"
      }
    >
      <div className="flex min-w-0 flex-col gap-4">{left}</div>
      {showRight && right ? (
        <div className="animate-rise min-w-0 lg:sticky lg:top-20">{right}</div>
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
            className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 text-left text-sm leading-6 transition-colors disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent sm:text-[15px] ${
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
    <article className="animate-rise rounded-lg border border-line bg-card p-4">
      <h2 className="text-base font-semibold text-accent">{term}</h2>
      <p className="mt-1.5 text-sm leading-6 text-ink">{definition}</p>
      {analogy ? (
        <p className="mt-3 border-t border-line pt-3 text-sm leading-6 text-ink-muted">
          <strong className="font-medium text-ink">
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
      <p className="mb-3 text-base font-medium text-ink">{prompt}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}
