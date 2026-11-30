import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ContinueCard,
  DashboardGreeting,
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
  PageContainer,
  PathProgressCard,
  RecommendedChallengesCard,
  Stack,
  TwoColumns,
  WeekStreakCard,
  type BannerArtVariant,
  type GuestPathCardItem,
} from "@/components/ui";
import { DailyChallenge } from "@/components/ctf/DailyChallenge";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import { getAllServerChallenges } from "@/lib/ctf/loader";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { CTF_CATEGORIES } from "@/lib/ctf/types";
import { buildCurrentWeek, computeStreak } from "@/lib/gamification/activity";
import { getOwnActivityDays } from "@/lib/gamification/queries";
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
import { estimateLessonMinutes, loadPathsConfig } from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { getToday } from "@/lib/time/today";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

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

function GuestHome() {
  const messages = getMessages();
  const t = messages.home;
  const lessons = getAllLessons();
  const challenges = getAllServerChallenges();
  const glossary = getAllGlossaryEntries();
  const hierarchy = getLessonHierarchy();
  const pathsConfig = loadPathsConfig();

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
    const artVariant: BannerArtVariant =
      pathGroup.id === "0-daraja" ? "0-daraja" : "kiberxavfsizlik-asoslari";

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
        visual={<LessonScene scene={getDemoScene()} labels={messages.scenes} />}
      />

      <GuestStatsStrip items={stats} />

      <HomeSection title={t.howYouLearnTitle}>
        <GuestHowCards items={t.guestSteps} />
      </HomeSection>

      <HomeSection
        title={t.pathsTitle}
        link={{ href: "/darslar", label: t.pathsAll }}
      >
        <GuestPathsList items={pathCards} />
      </HomeSection>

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
  const viewer = await getCurrentViewer();
  if (viewer.isGuest) {
    return <GuestHome />;
  }

  const messages = getMessages();
  const t = messages.home;
  const today = await getToday();
  const [ctfState, progressMap, activityDays] = await Promise.all([
    getUserCtfState(viewer.userId),
    getUserLessonProgress(viewer.userId),
    getOwnActivityDays(viewer.userId),
  ]);

  const lessons = getAllLessons();
  const paths = getLessonHierarchy();
  const challenges = getChallengeSummaries(ctfState.solves, null);
  const dailySlug = getDailySlug(
    challenges.map((item) => item.slug),
    today,
  );
  const daily = challenges.find((c) => c.slug === dailySlug) ?? null;

  const continueTarget = getDashboardContinueTarget(lessons, progressMap, challenges);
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
  const currentPath = getCurrentPathProgress(paths, progressMap);
  const recommended = getRecommendedChallenges(challenges, dailySlug, 3).map(
    (c) => ({
      slug: c.slug,
      title: c.title,
      meta: `${c.category} · ${messages.ctf.difficulty[c.difficulty]} · ${c.points} ${messages.ctf.pointsUnit}`,
      href: `/mashq/${c.slug}`,
    }),
  );

  const greetingName = viewer.needsProfileSetup ? "" : `, ${viewer.username}`;

  return (
    <Stack gap="lg">
      <DashboardGreeting
        greeting={`${t.greeting}${greetingName}`}
        subtitle={t.dashboardSubtitle}
      />

      {continueTarget?.kind === "lesson" ? (
        <ContinueCard
          sectionTitle={t.continuePanelTitle}
          lessonTitle={continueTarget.title}
          subtitle={
            continueTarget.nextTaskTitle
              ? `${t.nextTaskPrefix} ${continueTarget.nextTaskTitle}`
              : null
          }
          completedTasks={continueTarget.completedTasks}
          totalTasks={continueTarget.totalTasks}
          buttonLabel={t.continuePanelTitle}
          href={continueTarget.href}
        />
      ) : continueTarget?.kind === "challenge" ? (
        <ContinueCard
          sectionTitle={t.continuePanelTitle}
          lessonTitle={continueTarget.title}
          subtitle={`${t.allLessonsDone} ${continueTarget.category} · ${messages.ctf.difficulty[continueTarget.difficulty]} · ${continueTarget.points} ${messages.ctf.pointsUnit}`}
          buttonLabel={t.solveNextChallenge}
          href={continueTarget.href}
        />
      ) : (
        <ContinueCard
          sectionTitle={t.continuePanelTitle}
          lessonTitle={t.allDoneTitle}
          buttonLabel={t.allDoneAction}
          href="/mashq"
        />
      )}

      <TwoColumns
        stretch
        left={
          <WeekStreakCard
            title={t.thisWeekTitle}
            streak={streak}
            streakLabel={t.streakLabel}
            days={weekDays}
          />
        }
        right={daily ? <DailyChallenge challenge={daily} today={today} compact /> : null}
      />

      {currentPath ? (
        <PathProgressCard
          eyebrow={t.currentPathTitle}
          title={currentPath.title}
          countText={`${currentPath.doneLessons}/${currentPath.totalLessons} ${t.lessonsDoneUnit}`}
          done={currentPath.doneLessons}
          total={currentPath.totalLessons}
          href={currentPath.href}
          linkLabel={t.openPath}
        />
      ) : null}

      <RecommendedChallengesCard
        title={t.recommendedTitle}
        allHref="/mashq"
        allLabel={messages.ctf.backToList}
        items={recommended}
        emptyText={t.recommendedEmpty}
        emptyHref="/reyting"
        emptyActionLabel={t.recommendedEmptyAction}
      />
    </Stack>
  );
}

export default function HomePage() {
  const messages = getMessages();

  return (
    <PageContainer>
      <Suspense fallback={<HomeSkeleton label={messages.auth.loading} />}>
        <HomeContent />
      </Suspense>
    </PageContainer>
  );
}
