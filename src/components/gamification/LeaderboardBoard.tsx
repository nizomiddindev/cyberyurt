"use client";

import { useState } from "react";
import {
  LeaderboardList,
  Notice,
  Podium,
  SearchInput,
  Stack,
  type LeaderboardLabels,
  type LeaderboardRowView,
} from "@/components/ui";
import { getMessages } from "@/locales";

/** Podium + list, with a username search. Rows come ready from the server. */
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
    return <Notice>{t.empty}</Notice>;
  }

  const needle = query.trim().toLowerCase();
  const matches = needle ? rows.filter((row) => row.username.includes(needle)) : rows;
  const showPodium = !needle && rows.length >= 3;
  const listRows = showPodium ? matches.slice(3) : matches;

  return (
    <Stack gap="md">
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
      {matches.length === 0 ? <Notice>{t.searchEmpty}</Notice> : null}
      {listRows.length > 0 ? (
        <LeaderboardList rows={listRows} selfUsername={selfUsername} labels={labels} />
      ) : null}
    </Stack>
  );
}
