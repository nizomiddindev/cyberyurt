import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ForYouCard,
  ListSkeleton,
  PageContainer,
  PracticePageBanner,
  PracticeShelf,
  QopqonShelfCard,
  SectionHeading,
  Stack,
  type PracticeShelfItem,
} from "@/components/ui";
import { ChallengeList } from "@/components/ctf/ChallengeList";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import { getAllServerChallenges } from "@/lib/ctf/loader";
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
import { getRequestMessages, getLocale } from "@/locales/server";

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
  const locale = await getLocale();
  const messages = await getRequestMessages();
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

  const challenges = getChallengeSummaries(ctfState.solves, stats, locale);
  const dailySlug = getDailySlug(
    challenges.map((c) => c.slug),
    today,
  );

  const lessons = getAllLessons(locale);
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
    const lesson = getHelpingLessonForChallenge(ch.slug, locale);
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
    summary: t.categoryInfo[challenge.category],
    category: challenge.category,
    categoryLabel: t.categoryNames[challenge.category],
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
    summary: t.categoryInfo[challenge.category],
    category: challenge.category,
    categoryLabel: t.categoryNames[challenge.category],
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
  const forYouStats =
    forYou && forYou.challenge.solvesCount !== null && forYou.challenge.solvesCount > 0
      ? `${forYou.challenge.solvesCount} ${t.solvedBy}`
      : null;
  const qopqonCount = getQopqonCases(locale).length;

  return (
    <Stack gap="lg">
      {forYou ? (
        <ForYouCard
          eyebrow={t.forYouTitle}
          reasonLabel={
            forYou.reason === "lesson"
              ? t.forYouFromLessons
              : `${t.forYouDaily} · ${formatDay(today, messages)}`
          }
          title={forYou.challenge.title}
          summary={t.categoryInfo[forYou.challenge.category]}
          category={forYou.challenge.category}
          categoryLabel={t.categoryNames[forYou.challenge.category]}
          difficulty={forYou.challenge.difficulty}
          difficultyLabel={t.difficulty[forYou.challenge.difficulty]}
          pointsLabel={`${forYou.challenge.points} ${t.pointsUnit}`}
          statsLabel={forYouStats}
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

export default async function PracticePage(props: PageProps<"/mashq">) {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const totalChallenges = getAllServerChallenges(locale).length;

  return (
    <PageContainer>
      <Stack gap="lg">
        <PracticePageBanner
          title={messages.ctf.title}
          intro={messages.ctf.intro}
          stats={[
            { value: String(totalChallenges), label: messages.home.statChallenges },
            { value: String(CTF_CATEGORIES.length), label: messages.home.statCategories },
          ]}
        />
        <Suspense fallback={<ListSkeleton label={messages.auth.loading} rows={6} />}>
          <PracticeCatalog searchParams={props.searchParams} />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
