import type { Metadata } from "next";
import { Suspense } from "react";
import {
  DashboardChallengeRow,
  DashboardColumns,
  DashboardGreetingBanner,
  DashboardLearningCard,
  FaqAccordion,
  GuestFinalCta,
  GuestHowCards,
  GuestPathsList,
  GuestStatsStrip,
  HomeHero,
  HomeSection,
  HomeSkeleton,
  HomeStack,
  LessonScene,
  LinkButton,
  MiniLeaderboard,
  PageContainer,
  Panel,
  WeeklyMissionCard,
  type DashboardChallengeCardItem,
  type DashboardLessonRowItem,
  type GuestPathCardItem,
} from "@/components/ui";
import { DashboardTergovCard } from "@/components/ui/DashboardLayout";
import { GuestTergovCard } from "@/components/ui/HomeSections";
import { DailyChallenge } from "@/components/ctf/DailyChallenge";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import { getAllServerChallenges } from "@/lib/ctf/loader";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { CTF_CATEGORIES } from "@/lib/ctf/types";
import {
  buildCurrentWeek,
  computeStreak,
  countSolvesInCurrentWeek,
} from "@/lib/gamification/activity";
import {
  getLeaderboardOverall,
  getLeaderboardWeekly,
  getOwnActivityDays,
  getOwnSolveDays,
} from "@/lib/gamification/queries";
import { toLeaderboardRows } from "@/lib/gamification/view";
import {
  getCurrentPathProgress,
  getDashboardContinueTarget,
  getRecommendedChallenges,
} from "@/lib/home/continue";
import { getDemoScene } from "@/lib/home/demo";
import {
  getAllGlossaryEntries,
  getAllLessons,
  getLessonHierarchy,
} from "@/lib/lessons/loader";
import { getPathBannerArt } from "@/lib/lessons/path-art";
import { estimateLessonMinutes, loadPathsConfig } from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { getTergovCounts } from "@/lib/tergov/loader";
import { getToday } from "@/lib/time/today";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const homeMeta = getMessages().meta;
const homeTitle = `${siteConfig.siteName} — ${homeMeta.homeTitle}`;

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeMeta.homeDescription,
  openGraph: {
    title: homeTitle,
    description: homeMeta.homeDescription,
    siteName: siteConfig.siteName,
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeMeta.homeDescription,
  },
};

async function GuestHome() {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const t = messages.home;
  const lessons = getAllLessons(locale);
  const challenges = getAllServerChallenges(locale);
  const glossary = getAllGlossaryEntries(locale);
  const hierarchy = getLessonHierarchy(locale);
  const pathsConfig = loadPathsConfig(locale);
  const tergovCounts = getTergovCounts();

  const stats = [
    { value: lessons.length, label: t.statLessons },
    { value: challenges.length, label: t.statChallenges },
    { value: CTF_CATEGORIES.length, label: t.statCategories },
    { value: glossary.length, label: t.statTerms },
  ];

  const pathCards: GuestPathCardItem[] = hierarchy.map((pathGroup) => {
    const pathMeta = pathsConfig.paths.find((p) => p.id === pathGroup.id);
    const pathLessons = pathGroup.modules.flatMap((m) => m.lessons);
    const totalMinutes = pathLessons.reduce(
      (sum, l) =>
        sum +
        (pathsConfig.lessons[l.id]?.minutes ??
          estimateLessonMinutes(l.tasks.length)),
      0,
    );
    const levelMap = messages.lessons.pathLevels as Record<string, string>;
    const artVariant = getPathBannerArt(pathGroup.id);

    return {
      id: pathGroup.id,
      title: pathGroup.title,
      levelLabel: levelMap[pathGroup.id] ?? messages.lessons.title,
      outcome: pathMeta?.outcome ?? "",
      modulesLabel: `${pathGroup.modules.length} ${messages.lessons.modulesUnit}`,
      lessonsLabel: `${pathLessons.length} ${messages.lessons.lessonsUnit}`,
      minutesLabel: `~${totalMinutes} ${messages.lessons.minutesUnit}`,
      href: `/darslar/yol/${pathGroup.id}`,
      actionLabel: t.openPath,
      artVariant,
    };
  });

  return (
    <HomeStack>
      <HomeHero
        titleStart={t.heroTitle}
        titleAccent={t.heroTitleAccent}
        text={t.heroText}
        actions={
          <>
            <LinkButton href="/darslar/fayl-nima" variant="primary" size="lg">
              {t.heroFirstLesson}
            </LinkButton>
            <LinkButton href="/boshlash" variant="secondary" size="lg">
              {t.heroUnsure}
            </LinkButton>
          </>
        }
        secondaryLink={{
          href: "/en",
          label: t.heroEnglishOverview,
          lang: "en",
        }}
        visual={<LessonScene scene={getDemoScene(messages)} labels={messages.scenes} />}
      />

      <GuestStatsStrip items={stats} />

      <HomeSection title={t.howYouLearnTitle}>
        <GuestHowCards items={t.guestSteps} />
      </HomeSection>

      <HomeSection
        title={t.pathsTitle}
        link={{ href: "/darslar", label: t.pathsAll }}
      >
        <div className="lg:[&>div]:grid lg:[&>div]:grid-cols-2 lg:[&>div]:gap-5 lg:[&>div>article]:grid-cols-1 lg:[&>div>article]:grid-rows-[176px_minmax(0,1fr)] lg:[&>div>article>div:first-child]:h-44 lg:[&>div>article>div:first-child]:border-b lg:[&>div>article>div:first-child]:border-r-0">
          <GuestPathsList items={pathCards} />
        </div>
      </HomeSection>

      <GuestTergovCard
        eyebrow={t.tergovCardEyebrow}
        title={t.tergovCardTitle}
        text={t.tergovCardText}
        shiftsLabel={`${tergovCounts.shifts} ${t.tergovCardShiftsUnit}`}
        casesLabel={`${tergovCounts.cases} ${t.tergovCardCasesUnit}`}
        actionLabel={t.tergovCardAction}
      />

      <HomeSection title={t.whyTitle}>
        <FaqAccordion items={t.why} />
      </HomeSection>

      <GuestFinalCta
        title={t.finalCtaTitle}
        text={t.finalCtaText}
        primaryHref="/darslar/fayl-nima"
        primaryLabel={t.heroFirstLesson}
        secondaryHref="/royxat"
        secondaryLabel={messages.nav.joinFree}
      />
    </HomeStack>
  );
}

async function HomeContent() {
  const locale = await getLocale();
  const viewer = await getCurrentViewer();
  if (viewer.isGuest) {
    return <GuestHome />;
  }

  const messages = await getRequestMessages();
  const t = messages.home;
  const lt = messages.lessons;
  const today = await getToday();
  const [ctfState, progressMap, activityDays, solveDays, weeklyTop, overallTop] =
    await Promise.all([
      getUserCtfState(viewer.userId),
      getUserLessonProgress(viewer.userId),
      getOwnActivityDays(viewer.userId),
      getOwnSolveDays(viewer.userId),
      getLeaderboardWeekly(5),
      getLeaderboardOverall(5),
    ]);

  const lessons = getAllLessons(locale);
  const paths = getLessonHierarchy(locale);
  const pathsConfig = loadPathsConfig(locale);
  const tergovCounts = getTergovCounts();
  const challenges = getChallengeSummaries(ctfState.solves, null, locale);
  const dailySlug = getDailySlug(
    challenges.map((item) => item.slug),
    today,
  );
  const daily = challenges.find((c) => c.slug === dailySlug) ?? null;

  const continueTarget = getDashboardContinueTarget(lessons, progressMap, challenges);
  const currentPath = getCurrentPathProgress(paths, progressMap);
  const activePathGroup =
    paths.find((p) => p.id === currentPath?.id) ?? paths[0];
  const activePathLessons = activePathGroup
    ? activePathGroup.modules.flatMap((m) => m.lessons)
    : [];

  const toRowItem = (lesson: (typeof lessons)[number]): DashboardLessonRowItem => {
    const doneCount = progressMap[lesson.id]?.length ?? 0;
    const total = lesson.tasks.length;
    const percent = total > 0 ? Math.min(100, Math.round((doneCount / total) * 100)) : 0;
    const done = total > 0 && doneCount >= total;
    return {
      id: lesson.id,
      title: lesson.title,
      summary: pathsConfig.lessons[lesson.id]?.summary ?? lesson.moduleTitle,
      href: `/darslar/${lesson.id}`,
      percent,
      done,
      progressLabel: done ? lt.done : `${doneCount}/${total} ${lt.tasksUnit}`,
    };
  };

  // Next 4 lessons in the active path: start from the first unfinished lesson, or last 4 if all done.
  const firstUnfinishedIdx = activePathLessons.findIndex(
    (l) => l.tasks.length === 0 || (progressMap[l.id]?.length ?? 0) < l.tasks.length,
  );
  const sliceStart =
    firstUnfinishedIdx >= 0
      ? firstUnfinishedIdx
      : Math.max(0, activePathLessons.length - 4);
  const nextFourLessons = activePathLessons
    .slice(sliceStart, sliceStart + 4)
    .map(toRowItem);

  // Recent tab: lessons with progress (in-progress first, then completed), max 4.
  const touchedLessons = lessons
    .filter((l) => (progressMap[l.id]?.length ?? 0) > 0)
    .sort((a, b) => {
      const aDone = (progressMap[a.id]?.length ?? 0) >= a.tasks.length ? 1 : 0;
      const bDone = (progressMap[b.id]?.length ?? 0) >= b.tasks.length ? 1 : 0;
      return aDone - bDone;
    })
    .slice(0, 4)
    .map(toRowItem);

  const pathPercent =
    currentPath && currentPath.totalLessons > 0
      ? Math.round((currentPath.doneLessons / currentPath.totalLessons) * 100)
      : 0;

  const continueHref =
    continueTarget?.href ??
    nextFourLessons[0]?.href ??
    "/darslar";

  const weekDays = buildCurrentWeek(activityDays, today).map((slot) => ({
    day: slot.day,
    label: t.weekdaysShort[slot.weekdayIndex],
    done: slot.done,
    isToday: slot.isToday,
    statusLabel: slot.done
      ? t.weekDayDone
      : slot.isToday
        ? t.weekDayToday
        : t.weekDayEmpty,
  }));
  const streak = computeStreak(activityDays, today).current;
  const weeklySolves = countSolvesInCurrentWeek(solveDays, today);

  const recommended: DashboardChallengeCardItem[] = getRecommendedChallenges(
    challenges,
    dailySlug,
    3,
  ).map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    categoryLabel: messages.ctf.categoryNames[c.category],
    difficulty: c.difficulty,
    difficultyLabel: messages.ctf.difficulty[c.difficulty],
    pointsLabel: `${c.points} ${messages.ctf.pointsUnit}`,
    href: `/mashq/${c.slug}`,
  }));

  const miniLeaderboardRows = toLeaderboardRows(
    weeklyTop.length > 0 ? weeklyTop : overallTop,
    messages,
  );
  const selfUsername = viewer.needsProfileSetup ? undefined : viewer.username;
  const greetingName = viewer.needsProfileSetup ? "" : `, ${viewer.username}`;

  return (
    <DashboardColumns
      main={
        <>
          <DashboardGreetingBanner
            greeting={`${t.greeting}${greetingName}`}
            subtitle={t.dashboardSubtitle}
          />

          {currentPath ? (
            <DashboardLearningCard
              title={t.myLearningTitle}
              tabCurrentLabel={t.tabCurrent}
              tabRecentLabel={t.tabRecent}
              pathTitle={currentPath.title}
              pathHref={currentPath.href}
              pathPercent={pathPercent}
              pathCountText={`${currentPath.doneLessons}/${currentPath.totalLessons} ${t.lessonsDoneUnit}`}
              currentLessons={nextFourLessons}
              recentLessons={touchedLessons}
              recentEmptyText={t.recentEmpty}
              viewPathLabel={t.openPath}
              continueLabel={t.continueButton}
              continueHref={continueHref}
              doneLabel={lt.done}
            />
          ) : null}

          <DashboardTergovCard
            eyebrow={t.tergovCardEyebrow}
            title={t.tergovCardTitle}
            text={t.tergovCardText}
            shiftsLabel={`${tergovCounts.shifts} ${t.tergovCardShiftsUnit}`}
            casesLabel={`${tergovCounts.cases} ${t.tergovCardCasesUnit}`}
            actionLabel={t.tergovCardAction}
          />

          <DashboardChallengeRow
            title={t.forYouChallengesTitle}
            allHref="/mashq"
            allLabel={messages.ctf.backToList}
            items={recommended}
            emptyText={t.recommendedEmpty}
            emptyHref="/reyting"
            emptyActionLabel={t.recommendedEmptyAction}
          />
        </>
      }
      side={
        <>
          <WeeklyMissionCard
            title={t.thisWeekTitle}
            streak={streak}
            streakLabel={t.streakLabel}
            days={weekDays}
            missionTitle={t.weeklyMissionTitle}
            missionSolved={weeklySolves}
            missionTarget={3}
            missionDoneLabel={t.weeklyMissionDone}
          />

          {daily ? <DailyChallenge challenge={daily} today={today} compact /> : null}

          <Panel
            title={messages.leaderboard.title}
            link={{ href: "/reyting", label: t.topAll }}
          >
            {miniLeaderboardRows.length > 0 ? (
              <MiniLeaderboard
                rows={miniLeaderboardRows}
                selfUsername={selfUsername}
                xpUnit={messages.leaderboard.colXp}
              />
            ) : (
              <p className="py-4 text-sm text-ink-muted">{t.topEmpty}</p>
            )}
          </Panel>
        </>
      }
    />
  );
}

export default async function HomePage() {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Suspense fallback={<HomeSkeleton label={messages.auth.loading} />}>
        <HomeContent />
      </Suspense>
    </PageContainer>
  );
}
