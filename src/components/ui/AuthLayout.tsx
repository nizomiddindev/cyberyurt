import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { BannerArt } from "@/components/ui/art";

/** Split auth card: form on the left, custom art + 3 real platform points on the right (desktop). */
export function AuthSplitCard({
  title,
  intro,
  sideTitle,
  sidePoints,
  children,
}: {
  title: string;
  intro: string;
  sideTitle: string;
  sidePoints: readonly string[];
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="animate-rise grid grid-cols-1 overflow-hidden rounded-lg border border-line-strong bg-card shadow-card lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
              {title}
            </h1>
            <p className="text-base leading-6 text-ink-muted">{intro}</p>
          </div>
          {children}
        </div>

        <aside className="hidden flex-col justify-between border-l border-line bg-deep/65 lg:flex">
          <div className="h-52 w-full overflow-hidden border-b border-line bg-deep">
            <BannerArt variant="auth" />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-4 p-7">
            <h2 className="font-display text-lg font-bold tracking-tight text-ink">
              {sideTitle}
            </h2>
            <ul className="flex flex-col gap-3.5">
              {sidePoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-6 text-ink-muted">
                  <CheckCircle2
                    size={18}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Subtle divider with centered text (e.g. "yoki") between Google button and email form. */
export function AuthOrDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink-subtle">
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      <span>{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </div>
  );
}
