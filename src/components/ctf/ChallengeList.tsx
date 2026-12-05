"use client";

import { useState } from "react";
import {
  Button,
  ChallengeCardGrid,
  ChallengeGridCard,
  EmptyState,
  FilterButton,
  SearchInput,
  Stack,
} from "@/components/ui";
import {
  CTF_CATEGORIES,
  type CtfCategory,
  type CtfDifficulty,
  type PublicChallengeSummary,
} from "@/lib/ctf/types";
import { useMessages } from "@/locales/client";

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
  const messages = useMessages();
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
      (!needle ||
        normalize(c.title).includes(needle) ||
        normalize(c.category).includes(needle) ||
        normalize(t.categoryNames[c.category]).includes(needle)),
  );

  function statsLabel(challenge: PublicChallengeSummary): string | undefined {
    if (challenge.solvesCount === null || challenge.solvesCount === 0) return undefined;
    return `${challenge.solvesCount} ${t.solvedBy}`;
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
            label={t.categoryNames[name]}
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
        <EmptyState
          message={t.empty}
          action={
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
          }
        />
      ) : (
        <ChallengeCardGrid>
          {filtered.map((challenge) => (
            <ChallengeGridCard
              key={challenge.slug}
              href={`/mashq/${challenge.slug}`}
              title={challenge.title}
              category={challenge.category}
              categoryLabel={t.categoryNames[challenge.category]}
              summary={t.categoryInfo[challenge.category]}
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
        </ChallengeCardGrid>
      )}
    </Stack>
  );
}
