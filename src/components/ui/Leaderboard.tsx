import Link from "next/link";
import type { ReactNode } from "react";
import { Crown, Trophy } from "lucide-react";
import { BannerArt } from "@/components/ui/art";
import { Avatar } from "@/components/ui/Avatar";

export interface LeaderboardRowView {
  rank: number;
  username: string;
  level: number;
  xp: number;
  solvesCount: number;
  /** Rank title in Uzbek ("Izquvar"). */
  title: string;
}

export interface LeaderboardLabels {
  rank: string;
  user: string;
  level: string;
  xp: string;
  solves: string;
  you: string;
}

function profileHref(username: string): string {
  return `/profil/${encodeURIComponent(username)}`;
}

/** League-style header card for /reyting. */
export function LeaderboardHeaderCard({
  title,
  intro,
  action,
}: {
  title: string;
  intro: string;
  action?: ReactNode;
}) {
  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_340px]">
        <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-accent-soft text-accent">
              <Trophy size={24} aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col gap-1.5">
              <h1 className="font-display text-[32px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
                {title}
              </h1>
              <p className="max-w-[62ch] text-base leading-7 text-ink-muted">
                {intro}
              </p>
            </div>
          </div>
          {action ? <div className="flex flex-wrap items-center gap-3">{action}</div> : null}
        </div>
        <div className="hidden min-h-[180px] overflow-hidden border-l border-line bg-deep lg:block">
          <BannerArt variant="step-compete" />
        </div>
      </div>
    </section>
  );
}

const plinths = [
  {
    order: "order-2",
    height: "h-28 sm:h-36",
    box: "border-accent bg-accent text-on-accent shadow-card",
  },
  {
    order: "order-1",
    height: "h-20 sm:h-24",
    box: "border-info/60 bg-card text-ink shadow-card",
  },
  {
    order: "order-3",
    height: "h-16",
    box: "border-warn/50 bg-card text-ink shadow-card",
  },
] as const;

/** First three students on steps of different height: 2 - 1 - 3. */
export function Podium({
  rows,
  selfUsername,
  labels,
}: {
  rows: LeaderboardRowView[];
  selfUsername?: string;
  labels: LeaderboardLabels;
}) {
  return (
    <ol className="mx-auto grid w-full max-w-2xl grid-cols-3 items-end gap-2.5 sm:gap-4">
      {rows.slice(0, 3).map((row, index) => {
        const plinth = plinths[index];
        return (
          <li
            key={row.username}
            style={{ animationDelay: `${(2 - index) * 100}ms` }}
            className={`animate-rise flex min-w-0 flex-col items-stretch ${plinth.order}`}
          >
            <Link
              href={profileHref(row.username)}
              className="group flex min-w-0 flex-col items-center gap-1.5 px-1 pb-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {index === 0 ? (
                <Crown size={22} aria-hidden="true" className="text-accent" />
              ) : null}
              <Avatar username={row.username} size={index === 0 ? 72 : 56} round />
              <span className="max-w-full truncate font-display text-sm font-bold text-ink group-hover:text-accent sm:text-base">
                {row.username}
              </span>
              <span className="max-w-full truncate text-xs text-ink-muted">
                {selfUsername === row.username ? labels.you : row.title}
              </span>
            </Link>
            <span
              className={`flex flex-col items-center justify-center rounded-t-lg border border-b-0 ${plinth.height} ${plinth.box}`}
            >
              <span className="font-display text-2xl font-bold leading-none sm:text-4xl">
                {row.rank}
              </span>
              <span className="mt-1 font-mono text-xs font-semibold tabular-nums sm:text-sm">
                {row.xp} {labels.xp}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Ranking table with zebra rows. On phones only rank, name and XP are shown. */
export function LeaderboardList({
  rows,
  selfUsername,
  labels,
}: {
  rows: LeaderboardRowView[];
  selfUsername?: string;
  labels: LeaderboardLabels;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line bg-header/55 text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            <th scope="col" className="w-12 px-3 py-3 sm:w-16 sm:px-4">
              {labels.rank}
            </th>
            <th scope="col" className="px-1 py-3">
              {labels.user}
            </th>
            <th scope="col" className="hidden w-24 px-4 py-3 sm:table-cell">
              {labels.level}
            </th>
            <th scope="col" className="hidden w-28 px-4 py-3 text-right sm:table-cell">
              {labels.solves}
            </th>
            <th scope="col" className="w-24 px-3 py-3 text-right sm:px-4">
              {labels.xp}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const isSelf = selfUsername === row.username;
            return (
              <tr
                key={row.username}
                style={{ animationDelay: `${Math.min(index, 10) * 25}ms` }}
                className={`animate-rise border-b border-line/70 last:border-b-0 transition-colors ${
                  isSelf
                    ? "bg-accent-soft"
                    : "odd:bg-card even:bg-deep/50 hover:bg-card-hover"
                }`}
              >
                <td
                  className={`px-3 py-2.5 font-mono tabular-nums sm:px-4 ${
                    row.rank <= 3 || isSelf ? "font-bold text-accent" : "text-ink-subtle"
                  }`}
                >
                  {row.rank}
                </td>
                <td className="max-w-0 px-1 py-2">
                  <Link
                    href={profileHref(row.username)}
                    className="group flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Avatar username={row.username} size={36} round />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-semibold text-ink group-hover:text-accent">
                        {row.username}
                        {isSelf ? (
                          <span className="ml-2 text-xs font-semibold text-accent">
                            {labels.you}
                          </span>
                        ) : null}
                      </span>
                      <span className="truncate text-xs text-ink-muted">{row.title}</span>
                    </span>
                  </Link>
                </td>
                <td className="hidden px-4 py-2.5 font-mono tabular-nums text-ink-muted sm:table-cell">
                  {row.level}
                </td>
                <td className="hidden px-4 py-2.5 text-right font-mono tabular-nums text-ink-muted sm:table-cell">
                  {row.solvesCount}
                </td>
                <td className="px-3 py-2.5 text-right font-mono font-semibold tabular-nums text-ink sm:px-4">
                  {row.xp}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Compact status bar shown above the leaderboard (student rank or guest CTA). */
export function LeaderboardBanner({
  text,
  action,
}: {
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="animate-rise flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line-strong bg-card px-5 py-3.5 shadow-card">
      <div className="flex min-w-0 items-center gap-3">
        <Trophy size={18} aria-hidden="true" className="shrink-0 text-accent" />
        <p className="text-sm font-semibold text-ink sm:text-base">{text}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Short ranking for the dashboard side panel: rank, ornament, name, XP. */
export function MiniLeaderboard({
  rows,
  selfUsername,
  xpUnit,
}: {
  rows: LeaderboardRowView[];
  selfUsername?: string;
  xpUnit: string;
}) {
  return (
    <ol className="mt-2 flex flex-col">
      {rows.map((row) => (
        <li key={row.username} className="border-b border-line last:border-b-0">
          <Link
            href={profileHref(row.username)}
            className="group flex min-h-14 items-center gap-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              className={`w-5 shrink-0 font-mono text-sm tabular-nums ${
                row.rank === 1 ? "font-bold text-accent" : "text-ink-subtle"
              }`}
            >
              {row.rank}
            </span>
            <Avatar username={row.username} size={34} round />
            <span className="flex min-w-0 flex-1 flex-col">
              <span
                className={`truncate text-sm font-semibold group-hover:text-accent ${
                  selfUsername === row.username ? "text-accent" : "text-ink"
                }`}
              >
                {row.username}
              </span>
              <span className="truncate text-xs text-ink-muted">{row.title}</span>
            </span>
            <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-ink">
              {row.xp} <span className="text-xs font-normal text-ink-subtle">{xpUnit}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
