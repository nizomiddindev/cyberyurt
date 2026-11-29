import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Caption,
  Card,
  ForYouCard,
  PageContainer,
  PageTitle,
  PracticeShelf,
  QopqonShelfCard,
  SectionHeading,
  Stack,
  type PracticeShelfItem,
} from "@/components/ui";
import { ChallengeList } from "@/components/ctf/ChallengeList";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import {
  getGuidedChallenges,
  getTestYourselfChallenges,
  pickForYouChallenge,
} from "@/lib/ctf/practice";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeStats } from "@/lib/ctf/stats";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { CTF_CATEGORIES, type CtfCategory } from "@/lib/ctf/types";
import { getAllLessons } from "@/lib/lessons/loader";
import {
  getHelpingLessonForChallenge,
  getRelatedChallengesForLessons,
} from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { createPageMetadata } from "@/lib/metadata";
import { getQopqonCases } from "@/lib/qopqon/loader";
import { formatDay, getToday } from "@/lib/time/today";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.ctf.title,
  pageMessages.meta.pages.practice,
);

function parseCategoryParam(
  raw: string | string[] | undefined,
): CtfCategory | "all" {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (val && (CTF_CATEGORIES as readonly string[]).includes(val)) {
    return val as CtfCategory;
  }
  return "all";
}

async function PracticeCatalog({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const messages = getMessages();
  const t = messages.ctf;

  const [viewer, resolvedParams, today, stats] = await Promise.all([
    getCurrentViewer(),
    searchParams,
    getToday(),
    getChallengeStats(),
  ]);
  const [ctfState, progressMap] = await Promise.all([
    getUserCtfState(viewer.userId),
    getUserLessonProgress(viewer.userId),
  ]);

  const challenges = getChallengeSummaries(ctfState.solves, stats);
  const dailySlug = getDailySlug(
    challenges.map((c) => c.slug),
    today,
  );

  const lessons = getAllLessons();
  const finishedLessonIds = lessons
    .filter(
      (lesson) =>
        lesson.tasks.length > 0 &&
        (progressMap[lesson.id]?.length ?? 0) >= lesson.tasks.length,
    )
    .map((lesson) => lesson.id);

  const relatedSlugs = getRelatedChallengesForLessons(finishedLessonIds);
  const forYou = pickForYouChallenge({ challenges, relatedSlugs, dailySlug });

  const helpingLessonBySlug = new Map<string, { id: string; title: string }>();
  for (const ch of challenges) {
    const lesson = getHelpingLessonForChallenge(ch.slug);
    if (lesson) {
      helpingLessonBySlug.set(ch.slug, { id: lesson.id, title: lesson.title });
    }
  }

  const guidedItems: PracticeShelfItem[] = getGuidedChallenges(
    challenges,
    helpingLessonBySlug,
    6,
  ).map(({ challenge, lessonId, lessonTitle }) => ({
    slug: challenge.slug,
    title: challenge.title,
    category: challenge.category,
    difficulty: challenge.difficulty,
    difficultyLabel: t.difficulty[challenge.difficulty],
    pointsLabel: `${challenge.points} ${t.pointsUnit}`,
    solved: challenge.solved,
    solvedLabel: t.solved,
    href: `/mashq/${challenge.slug}`,
    lessonNote: {
      prefix: t.helpingLessonShort,
      title: lessonTitle,
      href: `/darslar/${lessonId}`,
    },
  }));

  const testYourselfItems: PracticeShelfItem[] = getTestYourselfChallenges(
    challenges,
    6,
  ).map((challenge) => ({
    slug: challenge.slug,
    title: challenge.title,
    category: challenge.category,
    difficulty: challenge.difficulty,
    difficultyLabel: t.difficulty[challenge.difficulty],
    pointsLabel: `${challenge.points} ${t.pointsUnit}`,
    solved: challenge.solved,
    solvedLabel: t.solved,
    href: `/mashq/${challenge.slug}`,
  }));

  const forYouLesson = forYou
    ? helpingLessonBySlug.get(forYou.challenge.slug) ?? null
    : null;
  const qopqonCount = getQopqonCases().length;

  return (
    <Stack gap="lg">
      {forYou ? (
        <ForYouCard
          eyebrow={t.forYouTitle}
          reasonLabel={
            forYou.reason === "lesson"
              ? t.forYouFromLessons
              : `${t.forYouDaily} · ${formatDay(today)}`
          }
          title={forYou.challenge.title}
          category={forYou.challenge.category}
          difficulty={forYou.challenge.difficulty}
          difficultyLabel={t.difficulty[forYou.challenge.difficulty]}
          pointsLabel={`${forYou.challenge.points} ${t.pointsUnit}`}
          helpingLesson={
            forYouLesson
              ? {
                  label: t.helpingLessonShort,
                  title: forYouLesson.title,
                  href: `/darslar/${forYouLesson.id}`,
                }
              : null
          }
          href={`/mashq/${forYou.challenge.slug}`}
          actionLabel={forYou.challenge.solved ? t.forYouSolvedAction : t.forYouAction}
          solved={forYou.challenge.solved}
          solvedLabel={t.solved}
        />
      ) : null}

      <PracticeShelf
        title={t.shelfGuidedTitle}
        intro={t.shelfGuidedIntro}
        items={guidedItems}
      />

      <PracticeShelf
        title={t.shelfTestTitle}
        intro={t.shelfTestIntro}
        items={testYourselfItems}
      />

      <QopqonShelfCard
        title={t.shelfQopqonTitle}
        text={t.shelfQopqonText}
        countLabel={`${qopqonCount} ${messages.qopqon.messagesUnit}`}
        href="/qopqon"
        actionLabel={t.shelfQopqonAction}
      />

      <Stack gap="md">
        <SectionHeading>{t.allChallengesTitle}</SectionHeading>
        <ChallengeList
          challenges={challenges}
          initialCategory={parseCategoryParam(resolvedParams.kategoriya)}
          dailySlug={dailySlug}
        />
      </Stack>
    </Stack>
  );
}

export default function PracticePage(props: PageProps<"/mashq">) {
  const messages = getMessages();

  return (
    <PageContainer>
      <Stack gap="lg">
        <Stack gap="sm">
          <PageTitle>{messages.ctf.title}</PageTitle>
          <Caption>{messages.ctf.intro}</Caption>
        </Stack>
        <Suspense
          fallback={
            <Card>
              <Badge>{messages.auth.loading}</Badge>
            </Card>
          }
        >
          <PracticeCatalog searchParams={props.searchParams} />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
