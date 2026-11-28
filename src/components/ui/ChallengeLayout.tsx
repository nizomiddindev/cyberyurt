import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2, Download, Flag, Lightbulb, Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ChallengeRow({
  href,
  title,
  category,
  difficultyLabel,
  pointsLabel,
  solved,
  solvedLabel,
}: {
  href: string;
  title: string;
  category: string;
  difficultyLabel: string;
  pointsLabel: string;
  solved: boolean;
  solvedLabel: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-line px-1 py-3 text-sm font-medium text-ink transition-colors duration-150 last:border-b-0 hover:bg-card-hover sm:px-4"
    >
      <span className="flex min-w-0 items-center gap-3">
        {solved ? (
          <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-accent" />
        ) : (
          <Flag
            size={18}
            aria-hidden="true"
            className="shrink-0 text-ink-subtle transition-colors group-hover:text-accent"
          />
        )}
        <span className="text-base transition-colors group-hover:text-accent">{title}</span>
      </span>
      <span className="flex flex-wrap items-center gap-2">
        <Badge>{category}</Badge>
        <Badge>{difficultyLabel}</Badge>
        <Badge tone="accent">{pointsLabel}</Badge>
        {solved ? <Badge tone="success">{solvedLabel}</Badge> : null}
      </span>
    </Link>
  );
}

/** One bordered panel that holds ChallengeRow lines (a list, not floating cards). */
export function RowList({ children }: { children: ReactNode }) {
  return (
    <div className="animate-rise overflow-hidden rounded-lg border border-line bg-card px-3 sm:px-0">
      {children}
    </div>
  );
}

export function ChallengeFileLink({
  href,
  fileName,
}: {
  href: string;
  fileName: string;
}) {
  return (
    <a
      href={href}
      download={fileName}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-deep px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-line-strong hover:text-accent"
    >
      <Download size={14} aria-hidden="true" />
      <span>{fileName}</span>
    </a>
  );
}

export function HintRow({
  costLabel,
  unlockLabel,
  unlocked,
  text,
  loading,
  onUnlock,
}: {
  costLabel: string;
  unlockLabel: string;
  unlocked: boolean;
  text: string | null;
  loading: boolean;
  onUnlock: () => void;
}) {
  return (
    <div className="rounded-md border border-line bg-deep/70 p-3">
      {unlocked && text ? (
        <div className="animate-rise flex items-start gap-2 text-sm leading-6 text-ink">
          <Lightbulb size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
          <p>{text}</p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Lock size={16} aria-hidden="true" className="text-ink-subtle" />
            <Badge tone="accent">{costLabel}</Badge>
          </span>
          <Button variant="secondary" onClick={onUnlock} disabled={loading}>
            {unlockLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export function FilterButton({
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
      className={`min-h-11 rounded-md border px-3 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line bg-card text-ink-muted hover:border-line-strong hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
