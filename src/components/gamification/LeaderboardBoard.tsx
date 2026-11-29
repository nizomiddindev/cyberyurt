"use client";

import { useState } from "react";
import {
  Button,
  LeaderboardBanner,
  LeaderboardList,
  LinkButton,
  Notice,
  Podium,
  SearchInput,
  Stack,
  type LeaderboardLabels,
  type LeaderboardRowView,
} from "@/components/ui";
import { getSelfRankSummary } from "@/lib/gamification/view";
import { getMessages } from "@/locales";

/** Podium + list, with self rank summary and username search. Rows come ready from the server. */
export function LeaderboardBoard({
  rows,
  selfUsername,
}: {
  rows: LeaderboardRowView[];
  selfUsername?: string;
}) {
  const messages = getMessages();
  const t = messages.leaderboard;
  const [query, setQuery] = useState("");

  const labels: LeaderboardLabels = {
    rank: t.colRank,
    user: t.colUser,
    level: t.colLevel,
    xp: t.colXp,
    solves: t.colSolves,
    you: t.you,
  };

  if (rows.length === 0) {
    return (
      <Notice>
        <Stack direction="row" gap="sm">
          <span>{t.empty}</span>
          <LinkButton href="/mashq" variant="secondary">
            {t.emptyAction}
          </LinkButton>
        </Stack>
      </Notice>
    );
  }

  const selfSummary = getSelfRankSummary(rows, selfUsername);
  const selfText = selfSummary
    ? selfSummary.xpToNext === null
      ? t.selfRankFirst
      : `${t.selfRankPrefix}${selfSummary.rank}${t.selfRankNextPrefix}${selfSummary.xpToNext} ${t.colXp}`
    : null;

  const needle = query.trim().toLowerCase();
  const matches = needle
    ? rows.filter((row) => row.username.includes(needle))
    : rows;
  const showPodium = !needle && rows.length >= 3;
  const listRows = showPodium ? matches.slice(3) : matches;

  return (
    <Stack gap="md">
      {selfText ? <LeaderboardBanner text={selfText} /> : null}
      <SearchInput
        label={t.searchLabel}
        placeholder={t.searchPlaceholder}
        clearLabel={messages.ui.close}
        value={query}
        onChange={setQuery}
      />
      {showPodium ? (
        <Podium rows={rows} selfUsername={selfUsername} labels={labels} />
      ) : null}
      {matches.length === 0 ? (
        <Notice>
          <Stack direction="row" gap="sm">
            <span>{t.searchEmpty}</span>
            <Button variant="secondary" onClick={() => setQuery("")}>
              {t.clearSearch}
            </Button>
          </Stack>
        </Notice>
      ) : null}
      {listRows.length > 0 ? (
        <LeaderboardList
          rows={listRows}
          selfUsername={selfUsername}
          labels={labels}
        />
      ) : null}
    </Stack>
  );
}
