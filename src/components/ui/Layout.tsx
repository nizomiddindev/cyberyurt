import type { ReactNode } from "react";
import { CheckCircle2, Info, XCircle } from "lucide-react";

export function PageContainer({
  narrow = false,
  children,
}: {
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <main
      className={`mx-auto w-full flex-1 px-4 py-6 sm:px-6 sm:py-8 ${
        narrow ? "max-w-md" : "max-w-[1280px]"
      }`}
    >
      {children}
    </main>
  );
}

export function Stack({
  direction = "col",
  gap = "md",
  children,
}: {
  direction?: "col" | "row";
  gap?: "sm" | "md" | "lg";
  children: ReactNode;
}) {
  const gapClass =
    gap === "sm" ? "gap-2" : gap === "lg" ? "gap-6" : "gap-4";
  const dirClass =
    direction === "row"
      ? "flex flex-wrap items-center"
      : "flex flex-col";

  return <div className={`${dirClass} ${gapClass}`}>{children}</div>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="animate-rise font-display text-[32px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
      {children}
    </h1>
  );
}

/** One quiet line under a title or inside a card. */
export function Caption({ children }: { children: ReactNode }) {
  return <p className="max-w-[70ch] text-base leading-relaxed text-ink-muted">{children}</p>;
}

/** Section label above a group. */
export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-xl font-bold tracking-tight text-ink sm:text-[22px]">
      <span>{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </h2>
  );
}

export type NoticeTone = "info" | "success" | "error";

const noticeClasses: Record<NoticeTone, string> = {
  info: "animate-rise border-line bg-deep/75 text-ink-muted",
  success: "animate-pop border-ok/40 bg-ok-soft text-ink",
  error: "animate-shake border-bad/40 bg-bad-soft text-ink",
};

const noticeIcons: Record<NoticeTone, ReactNode> = {
  info: <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-subtle" />,
  success: <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ok" />,
  error: <XCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-bad" />,
};

export function Notice({
  tone = "info",
  children,
}: {
  tone?: NoticeTone;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm sm:text-[15px] leading-6 ${noticeClasses[tone]}`}
    >
      {noticeIcons[tone]}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function Divider() {
  return <hr className="border-line" />;
}

/** Generous vertical rhythm between major page bands. */
export function HomeStack({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-10 sm:gap-14">{children}</div>;
}

/** Centered column for reading-focused pages. */
export function ReadingColumn({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-3xl">{children}</div>;
}

/** Two panels next to each other on wide screens, stacked on phones. */
export function TwoColumns({
  left,
  right,
  stretch = false,
}: {
  left: ReactNode;
  right: ReactNode;
  stretch?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 ${
        stretch ? "items-stretch" : "items-start"
      }`}
    >
      <div className="min-w-0">{left}</div>
      <div className="min-w-0">{right}</div>
    </div>
  );
}
