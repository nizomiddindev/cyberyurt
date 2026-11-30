import Link from "next/link";
import type { ReactNode } from "react";
import { Crown, Trophy } from "lucide-react";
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

const plinths = [
  { order: "order-2", height: "h-28 sm:h-36", box: "border-accent bg-accent text-on-accent" },
  { order: "order-1", height: "h-20 sm:h-24", box: "border-line-strong bg-card text-ink" },
  { order: "order-3", height: "h-16", box: "border-line-strong bg-card text-ink" },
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
    <ol className="mx-auto grid w-full max-w-2xl grid-cols-3 items-end gap-2 sm:gap-4">
      {rows.slice(0, 3).map((row, index) => {
        const plinth = plinths[index];
        return (
          <li
            key={row.username}
            style={{ animationDelay: `${(2 - index) * 120}ms` }}
            className={`animate-rise flex min-w-0 flex-col items-stretch ${plinth.order}`}
          >
            <Link
              href={profileHref(row.username)}
              className="group flex min-w-0 flex-col items-center gap-1.5 px-1 pb-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {index === 0 ? (
                <Crown size={20} aria-hidden="true" className="text-accent" />
              ) : null}
              <Avatar username={row.username} size={index === 0 ? 72 : 56} />
              <span className="max-w-full truncate text-sm font-semibold text-ink group-hover:text-accent sm:text-base">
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
              <span className="mt-1 font-mono text-xs font-medium tabular-nums sm:text-sm">
                {row.xp} {labels.xp}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Ranking list. On phones only rank, name and XP are shown. */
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
    <div className="overflow-hidden rounded-lg border border-line bg-card">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs font-medium text-ink-subtle">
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
                style={{ animationDelay: `${Math.min(index, 10) * 30}ms` }}
                className={`animate-rise border-b border-line last:border-b-0 ${
                  isSelf ? "bg-accent-soft" : "hover:bg-card-hover"
                }`}
              >
                <td
                  className={`px-3 py-2 font-mono tabular-nums sm:px-4 ${
                    row.rank <= 3 || isSelf ? "font-semibold text-accent" : "text-ink-subtle"
                  }`}
                >
                  {row.rank}
                </td>
                <td className="max-w-0 px-1 py-1.5">
                  <Link
                    href={profileHref(row.username)}
                    className="group flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Avatar username={row.username} size={36} />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium text-ink group-hover:text-accent">
                        {row.username}
                        {isSelf ? (
                          <span className="ml-2 text-xs font-normal text-accent">
                            {labels.you}
                          </span>
                        ) : null}
                      </span>
                      <span className="truncate text-xs text-ink-muted">{row.title}</span>
                    </span>
                  </Link>
                </td>
                <td className="hidden px-4 py-2 font-mono tabular-nums text-ink-muted sm:table-cell">
                  {row.level}
                </td>
                <td className="hidden px-4 py-2 text-right font-mono tabular-nums text-ink-muted sm:table-cell">
                  {row.solvesCount}
                </td>
                <td className="px-3 py-2 text-right font-mono font-medium tabular-nums text-ink sm:px-4">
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
    <div className="animate-rise flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line-strong bg-card px-4 py-3.5 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Trophy size={18} aria-hidden="true" className="shrink-0 text-accent" />
        <p className="text-sm font-medium text-ink sm:text-base">{text}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Short ranking for the home page: rank, ornament, name, XP. */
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
    <ol className="flex flex-col">
      {rows.map((row) => (
        <li key={row.username} className="border-b border-line last:border-b-0">
          <Link
            href={profileHref(row.username)}
            className="group flex min-h-14 items-center gap-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              className={`w-5 shrink-0 font-mono text-sm tabular-nums ${
                row.rank === 1 ? "font-semibold text-accent" : "text-ink-subtle"
              }`}
            >
              {row.rank}
            </span>
            <Avatar username={row.username} size={36} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span
                className={`truncate text-sm font-medium group-hover:text-accent ${
                  selfUsername === row.username ? "text-accent" : "text-ink"
                }`}
              >
                {row.username}
              </span>
              <span className="truncate text-xs text-ink-muted">{row.title}</span>
            </span>
            <span className="shrink-0 font-mono text-sm tabular-nums text-ink">
              {row.xp} <span className="text-ink-subtle">{xpUnit}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
