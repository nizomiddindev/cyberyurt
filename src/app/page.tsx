import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import {
  Cpu,
  Eye,
  Fish,
  Globe,
  KeyRound,
  Network,
  Search,
  Terminal as TerminalIcon,
} from "lucide-react";
import {
  Badge,
  Card,
  CategoryBoard,
  ContinueCard,
  ConvertExample,
  EmptyRanks,
  FaqList,
  FeatureLink,
  HomeHero,
  HomeSection,
  HomeStack,
  LessonIsland,
  LessonScene,
  LinkButton,
  MessageExample,
  MiniLeaderboard,
  PageContainer,
  Panel,
  Stack,
  StatusStrip,
  TwoColumns,
} from "@/components/ui";
import { DailyChallenge } from "@/components/ctf/DailyChallenge";
import { HomeCommandBar } from "@/components/home/HomeCommandBar";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { CTF_CATEGORIES, type CtfCategory } from "@/lib/ctf/types";
import { computeStreak } from "@/lib/gamification/activity";
import { getLeaderboardOverall, getOwnActivityDays } from "@/lib/gamification/queries";
import { getRankTitle } from "@/lib/gamification/titles";
import { toLeaderboardRows } from "@/lib/gamification/view";
import { getLevelProgress } from "@/lib/gamification/xp";
import { getContinueTarget } from "@/lib/home/continue";
import { getDemoScene } from "@/lib/home/demo";
import {
  getAllGlossaryEntries,
  getAllLessons,
  getLessonHierarchy,
} from "@/lib/lessons/loader";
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

const TOP_COUNT = 5;

const CATEGORY_ICONS: Record<CtfCategory, ReactNode> = {
  Kriptografiya: <KeyRound />,
  Forensika: <Search />,
  Veb: <Globe />,
  Linux: <TerminalIcon />,
  OSINT: <Eye />,
  Tarmoq: <Network />,
  Reverse: <Cpu />,
  Fishing: <Fish />,
};

async function HomeContent() {
  const messages = getMessages();
  const t = messages.home;
  const [viewer, today] = await Promise.all([getCurrentViewer(), getToday()]);
  const [ctfState, progressMap, top, activityDays] = await Promise.all([
    getUserCtfState(viewer.userId),
    getUserLessonProgress(viewer.userId),
    getLeaderboardOverall(TOP_COUNT),
    getOwnActivityDays(viewer.userId),
  ]);

  const lessons = getAllLessons();
  const challenges = getChallengeSummaries(ctfState.solves, null);
  const daily = challenges.find(
    (c) => c.slug === getDailySlug(challenges.map((item) => item.slug), today),
  );
  const hasAccount = !viewer.isGuest && !viewer.needsProfileSetup;
  const selfUsername = hasAccount ? viewer.username : undefined;
  const continueTarget = hasAccount ? getContinueTarget(lessons, progressMap) : null;
  const isLessonDone = (id: string, total: number) =>
    total > 0 && (progressMap[id]?.length ?? 0) >= total;

  const categoryItems = CTF_CATEGORIES.map((category) => {
    const all = challenges.filter((c) => c.category === category);
    const solved = all.filter((c) => c.solved).length;
    return {
      name: category,
      info: messages.ctf.categoryInfo[category],
      icon: CATEGORY_ICONS[category],
      href: `/mashq?kategoriya=${encodeURIComponent(category)}`,
      solved,
      total: all.length,
      countLabel:
        solved > 0
          ? `${solved}/${all.length} ${t.solvedOf}`
          : `${all.length} ${t.statChallenges}`,
    };
  });

  const paths = getLessonHierarchy().map((path) => ({
    id: path.id,
    title: path.title,
    lessons: path.modules
      .flatMap((m) => m.lessons)
      .map((lesson) => ({
        id: lesson.id,
        href: `/darslar/${lesson.id}`,
        title: lesson.title,
        done: isLessonDone(lesson.id, lesson.tasks.length),
      })),
  }));

  const topPanel = (
    <Panel title={t.topTitle} link={{ href: "/reyting", label: t.topAll }}>
      {top.length > 0 ? (
        <MiniLeaderboard
          rows={toLeaderboardRows(top)}
          selfUsername={selfUsername}
          xpUnit={messages.profile.xpLabel}
        />
      ) : (
        <EmptyRanks text={t.topEmpty} />
      )}
    </Panel>
  );

  return (
    <HomeStack>
      {hasAccount ? (
        <Stack gap="md">
          <SignedInTop
            username={viewer.username}
            xp={viewer.xp}
            streak={computeStreak(activityDays, today).current}
          />
          {continueTarget ? (
            <ContinueCard
              sectionTitle={t.continueTitle}
              lessonTitle={continueTarget.title}
              completedTasks={continueTarget.completedTasks}
              totalTasks={continueTarget.totalTasks}
              buttonLabel={t.continueButton}
              href={continueTarget.href}
            />
          ) : null}
        </Stack>
      ) : (
        <HomeHero
          titleStart={t.heroTitle}
          titleAccent={t.heroTitleAccent}
          text={t.heroText}
          actions={
            viewer.isGuest ? (
              <>
                <LinkButton href="/darslar" variant="primary">
                  {t.heroStart}
                </LinkButton>
                <LinkButton href="/mashq" variant="secondary">
                  {t.heroPractice}
                </LinkButton>
              </>
            ) : (
              <LinkButton href="/profil-sozlash" variant="primary">
                {t.completeProfile}
              </LinkButton>
            )
          }
          stats={[
            { value: challenges.length, label: t.statChallenges },
            { value: CTF_CATEGORIES.length, label: t.statCategories },
            { value: lessons.length, label: t.statLessons },
            { value: getAllGlossaryEntries().length, label: t.statTerms },
          ]}
          visual={<LessonScene scene={getDemoScene()} labels={messages.scenes} />}
        />
      )}

      <TwoColumns
        stretch
        left={daily ? <DailyChallenge challenge={daily} today={today} /> : null}
        right={topPanel}
      />

      <HomeSection title={t.pathsTitle} link={{ href: "/darslar", label: t.pathsAll }}>
        <LessonIsland paths={paths} doneLabel={messages.lessons.done} />
      </HomeSection>

      <HomeSection
        title={t.categoriesTitle}
        link={{ href: "/mashq", label: messages.ctf.backToList }}
      >
        <CategoryBoard items={categoryItems} />
      </HomeSection>

      <HomeSection title={t.tryTitle}>
        <TwoColumns
          stretch
          left={
            <FeatureLink
              href="/qopqon"
              title={messages.qopqon.title}
              text={t.tryQopqon}
              example={
                <MessageExample
                  before={t.exampleMessage}
                  marked={t.exampleMark}
                  note={t.exampleNote}
                />
              }
            />
          }
          right={
            <FeatureLink
              href="/asboblar"
              title={messages.tools.title}
              text={t.tryTools}
              example={
                <ConvertExample
                  rows={[
                    { from: "c2Fsb20=", to: "salom" },
                    { from: "73 61 6c 6f 6d", to: "salom" },
                    { from: "fnybz", to: "salom" },
                  ]}
                />
              }
            />
          }
        />
      </HomeSection>

      {viewer.isGuest ? (
        <HomeSection title={t.whyTitle}>
          <FaqList items={t.why} />
        </HomeSection>
      ) : null}
    </HomeStack>
  );
}

function SignedInTop({
  username,
  xp,
  streak,
}: {
  username: string;
  xp: number;
  streak: number;
}) {
  const messages = getMessages();
  const t = messages.home;
  const level = getLevelProgress(xp);

  return (
    <>
      <StatusStrip
        username={username}
        greeting={`${t.greeting}, ${username}`}
        title={messages.profile.titles[getRankTitle(level.level)]}
        levelText={`${messages.profile.levelLabel} ${level.level}`}
        xpText={`${level.xpIntoLevel} / ${level.xpForNextLevel} XP`}
        xpIntoLevel={level.xpIntoLevel}
        xpForNextLevel={level.xpForNextLevel}
        progressLabel={messages.profile.levelProgressTitle}
        streak={streak}
        streakLabel={t.streakLabel}
        profileHref={`/profil/${encodeURIComponent(username)}`}
      />
      <HomeCommandBar username={username} />
    </>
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
