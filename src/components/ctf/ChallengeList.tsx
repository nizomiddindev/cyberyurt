"use client";

import { useState } from "react";
import {
  Button,
  ChallengeRow,
  FilterButton,
  Notice,
  RowList,
  SearchInput,
  Stack,
} from "@/components/ui";
import {
  CTF_CATEGORIES,
  type CtfCategory,
  type CtfDifficulty,
  type PublicChallengeSummary,
} from "@/lib/ctf/types";
import { getMessages } from "@/locales";

const DIFFICULTIES: (CtfDifficulty | "all")[] = ["all", "easy", "medium", "hard"];

/** Lower-case text with the Uzbek apostrophes made equal, so "o'qish" finds "O‘qish". */
function normalize(text: string): string {
  return text.toLowerCase().replace(/[‘’ʻʼ`]/g, "'");
}

export function ChallengeList({
  challenges,
  initialCategory = "all",
  dailySlug,
}: {
  challenges: PublicChallengeSummary[];
  initialCategory?: CtfCategory | "all";
  dailySlug: string | null;
}) {
  const messages = getMessages();
  const t = messages.ctf;

  const [category, setCategory] = useState<CtfCategory | "all">(initialCategory);
  const [difficulty, setDifficulty] = useState<CtfDifficulty | "all">("all");
  const [hideSolved, setHideSolved] = useState(false);
  const [query, setQuery] = useState("");

  const needle = normalize(query.trim());
  const filtered = challenges.filter(
    (c) =>
      (category === "all" || c.category === category) &&
      (difficulty === "all" || c.difficulty === difficulty) &&
      (!hideSolved || !c.solved) &&
      (!needle || normalize(c.title).includes(needle)),
  );

  function statsLabel(challenge: PublicChallengeSummary): string | undefined {
    if (challenge.solvesCount === null) return undefined;
    if (challenge.solvesCount === 0) return t.solvedByNobody;
    const count = `${challenge.solvesCount} ${t.solvedBy}`;
    return challenge.firstSolver
      ? `${count}, ${t.firstSolver.toLowerCase()} ${challenge.firstSolver}`
      : count;
  }

  return (
    <Stack gap="md">
      <Stack direction="row" gap="sm">
        <FilterButton
          label={t.allCategories}
          active={category === "all"}
          onClick={() => setCategory("all")}
        />
        {CTF_CATEGORIES.map((name) => (
          <FilterButton
            key={name}
            label={name}
            active={category === name}
            onClick={() => setCategory(name)}
          />
        ))}
      </Stack>

      <Stack direction="row" gap="sm">
        <SearchInput
          label={t.searchLabel}
          placeholder={t.searchPlaceholder}
          clearLabel={messages.ui.close}
          value={query}
          onChange={setQuery}
        />
        {DIFFICULTIES.map((diff) => (
          <FilterButton
            key={diff}
            label={t.difficulty[diff]}
            active={difficulty === diff}
            onClick={() => setDifficulty(diff)}
          />
        ))}
        {challenges.some((c) => c.solved) ? (
          <FilterButton
            label={t.hideSolved}
            active={hideSolved}
            onClick={() => setHideSolved((prev) => !prev)}
          />
        ) : null}
      </Stack>

      {filtered.length === 0 ? (
        <Notice>
          <Stack direction="row" gap="sm">
            <span>{t.empty}</span>
            <Button
              variant="secondary"
              onClick={() => {
                setCategory("all");
                setDifficulty("all");
                setHideSolved(false);
                setQuery("");
              }}
            >
              {t.resetFilters}
            </Button>
          </Stack>
        </Notice>
      ) : (
        <RowList>
          {filtered.map((challenge) => (
            <ChallengeRow
              key={challenge.slug}
              href={`/mashq/${challenge.slug}`}
              title={challenge.title}
              category={challenge.category}
              difficulty={challenge.difficulty}
              difficultyLabel={t.difficulty[challenge.difficulty]}
              pointsLabel={`${challenge.points} ${t.pointsUnit}`}
              statsLabel={statsLabel(challenge)}
              solved={challenge.solved}
              solvedLabel={t.solved}
              daily={challenge.slug === dailySlug}
              dailyLabel={messages.home.dailyTitle}
            />
          ))}
        </RowList>
      )}
    </Stack>
  );
}
