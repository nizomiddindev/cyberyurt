import type { ReactNode } from "react";

/** Subtle block used inside page skeletons. Respects prefers-reduced-motion via theme.css. */
function Bar({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block animate-pulse rounded-md bg-line/70 ${className}`}
    />
  );
}

function SkeletonShell({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-6">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function HomeSkeleton({ label }: { label: string }) {
  return (
    <SkeletonShell label={label}>
      <div className="grid grid-cols-1 gap-8 py-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Bar className="h-10 w-4/5" />
          <Bar className="h-10 w-3/5" />
          <Bar className="h-5 w-full max-w-md" />
          <div className="mt-2 flex gap-3">
            <Bar className="h-11 w-48" />
            <Bar className="h-11 w-44" />
          </div>
        </div>
        <div className="h-72 rounded-lg border border-line bg-card p-5">
          <Bar className="h-full w-full" />
        </div>
      </div>
      <div className="rounded-lg border border-line bg-card p-5">
        <div className="flex flex-col gap-5">
          <Bar className="h-14 w-full" />
          <Bar className="h-14 w-full" />
          <Bar className="h-14 w-full" />
        </div>
      </div>
    </SkeletonShell>
  );
}

export function ListSkeleton({
  label,
  rows = 5,
}: {
  label: string;
  rows?: number;
}) {
  return (
    <SkeletonShell label={label}>
      <div className="h-36 rounded-lg border border-line bg-card p-6">
        <div className="flex flex-col gap-3">
          <Bar className="h-4 w-28" />
          <Bar className="h-7 w-2/3" />
          <Bar className="h-4 w-1/2" />
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-card">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="flex min-h-16 items-center justify-between gap-4 border-b border-line px-5 py-4 last:border-b-0"
          >
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="h-4 w-48" />
              <Bar className="h-3 w-32" />
            </div>
            <Bar className="h-4 w-20" />
          </div>
        ))}
      </div>
    </SkeletonShell>
  );
}

export function SplitSkeleton({ label }: { label: string }) {
  return (
    <SkeletonShell label={label}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex min-h-[380px] flex-col gap-4 rounded-lg border border-line bg-card p-6">
          <Bar className="h-4 w-24" />
          <Bar className="h-8 w-3/4" />
          <Bar className="h-4 w-full" />
          <Bar className="h-4 w-5/6" />
          <Bar className="mt-4 h-28 w-full" />
        </div>
        <div className="min-h-[380px] rounded-lg border border-line bg-card p-5">
          <Bar className="h-full w-full" />
        </div>
      </div>
    </SkeletonShell>
  );
}

export function TerminalSkeleton({ label }: { label: string }) {
  return (
    <SkeletonShell label={label}>
      <div className="min-h-[420px] rounded-lg border border-line bg-deep p-4">
        <div className="flex flex-col gap-3">
          <Bar className="h-5 w-48" />
          <Bar className="h-4 w-64" />
          <Bar className="h-4 w-40" />
        </div>
      </div>
    </SkeletonShell>
  );
}

export function ProfileSkeleton({ label }: { label: string }) {
  return (
    <SkeletonShell label={label}>
      <div className="h-32 rounded-lg border border-line bg-card p-6">
        <div className="flex items-center gap-4">
          <Bar className="h-16 w-16 shrink-0" />
          <div className="flex flex-1 flex-col gap-2">
            <Bar className="h-6 w-40" />
            <Bar className="h-4 w-56" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-lg border border-line bg-card p-4">
            <Bar className="h-4 w-16" />
            <Bar className="mt-3 h-7 w-20" />
          </div>
        ))}
      </div>
      <div className="h-52 rounded-lg border border-line bg-card p-6">
        <Bar className="h-full w-full" />
      </div>
    </SkeletonShell>
  );
}

export function FormSkeleton({ label }: { label: string }) {
  return (
    <SkeletonShell label={label}>
      <div className="flex flex-col gap-4 rounded-lg border border-line bg-card p-6">
        <Bar className="h-6 w-40" />
        <Bar className="h-11 w-full" />
        <Bar className="h-11 w-full" />
        <Bar className="mt-2 h-11 w-full" />
      </div>
    </SkeletonShell>
  );
}

/** Standard empty state with a single clear action. */
export function EmptyState({
  message,
  action,
}: {
  message: string;
  action: ReactNode;
}) {
  return (
    <div
      role="status"
      className="animate-rise flex flex-col items-start justify-between gap-4 rounded-lg border border-line bg-card p-5 sm:flex-row sm:items-center sm:px-6"
    >
      <p className="max-w-[58ch] text-sm leading-6 text-ink-muted">{message}</p>
      <div className="shrink-0">{action}</div>
    </div>
  );
}
