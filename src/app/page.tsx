import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Card,
  ContinueCard,
  DashboardGreeting,
  FaqList,
  GuestFlowList,
  HomeHero,
  HomeSection,
  HomeStack,
  LessonScene,
  LinkButton,
  PageContainer,
  PathProgressCard,
  QuietLink,
  RecommendedChallengesCard,
  Stack,
  TwoColumns,
  WeekStreakCard,
} from "@/components/ui";
import { DailyChallenge } from "@/components/ctf/DailyChallenge";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { buildCurrentWeek, computeStreak } from "@/lib/gamification/activity";
import { getOwnActivityDays } from "@/lib/gamification/queries";
import {
  getCurrentPathProgress,
  getDashboardContinueTarget,
  getRecommendedChallenges,
} from "@/lib/home/continue";
import { getDemoScene } from "@/lib/home/demo";
import { getAllLessons, getLessonHierarchy } from "@/lib/lessons/loader";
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

  return (
    <HomeStack>
      <HomeHero
        titleStart={t.heroTitle}
        titleAccent={t.heroTitleAccent}
        text={t.heroText}
        actions={
          <>
            <LinkButton href="/darslar/fayl-nima" variant="primary">
              {t.heroFirstLesson}
            </LinkButton>
            <QuietLink href="/boshlash">{t.heroUnsure}</QuietLink>
          </>
        }
        visual={<LessonScene scene={getDemoScene()} labels={messages.scenes} />}
      />

      <GuestFlowList items={t.guestSteps} />

      <HomeSection title={t.whyTitle}>
        <FaqList items={t.why} />
      </HomeSection>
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
      <Suspense
        fallback={
          <Card>
            <Badge>{messages.auth.loading}</Badge>
          </Card>
        }
      >
        <HomeContent />
      </Suspense>
    </PageContainer>
  );
}
