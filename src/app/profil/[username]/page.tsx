import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  Compass,
  Cpu,
  Eye,
  Fish,
  Flag,
  Globe,
  KeyRound,
  Mountain,
  Network,
  Search,
  Target,
  Terminal as TerminalIcon,
  Trophy,
} from "lucide-react";
import {
  ActivityHeatmap,
  Badge,
  BadgeWall,
  Caption,
  Card,
  ChallengeMap,
  DifficultyBars,
  PageContainer,
  ProfileHero,
  ProfileSkeleton,
  Stack,
  StatGrid,
  TwoColumns,
  type ChallengeMapGroup,
  type DifficultyTone,
} from "@/components/ui";
import { FollowButton } from "@/components/gamification/FollowButton";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getAllServerChallenges } from "@/lib/ctf/loader";
import { CTF_CATEGORIES } from "@/lib/ctf/types";
import { buildHeatmap, computeStreak, tashkentDay } from "@/lib/gamification/activity";
import {
  getIsFollowing,
  getOwnActivityDays,
  getPublicProfileData,
} from "@/lib/gamification/queries";
import { getRankTitle } from "@/lib/gamification/titles";
import { BADGE_IDS, getLevelProgress, type BadgeId } from "@/lib/gamification/xp";
import { createPageMetadata } from "@/lib/metadata";
import { formatDay, formatDayWithYear, getToday } from "@/lib/time/today";
import { validateUsername } from "@/lib/validation/username";
import { getMessages, type Messages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

export async function generateMetadata({
  params,
}: PageProps<"/profil/[username]">): Promise<Metadata> {
  const { username } = await params;
  const messages = getMessages();
  // Only a real username may appear in the title, never free text from the link.
  const check = validateUsername(username);
  if (!check.valid) {
    return createPageMetadata(messages.notFound.title, messages.notFound.description);
  }
  return createPageMetadata(
    `${check.normalized} — ${messages.meta.pages.profileSuffix}`,
    `${check.normalized} ${messages.meta.pages.profileDescriptionSuffix}`,
  );
}

const BADGE_ICONS: Record<BadgeId, ReactNode> = {
  "first-flag": <Flag />,
  "five-solves": <Target />,
  "ten-solves": <Trophy />,
  "crypto-starter": <KeyRound />,
  "forensics-starter": <Search />,
  "web-starter": <Globe />,
  "linux-starter": <TerminalIcon />,
  "osint-starter": <Eye />,
  "network-starter": <Network />,
  "reverse-starter": <Cpu />,
  "phishing-starter": <Fish />,
  "hard-solver": <Mountain />,
  "all-rounder": <Compass />,
};

const DIFFICULTIES: DifficultyTone[] = ["easy", "medium", "hard"];

/** Streak and heatmap: only for the owner of the profile. */
async function OwnActivity({ userId }: { userId: string }) {
  const messages = await getRequestMessages();
  const t = messages.profile;
  const [today, days] = await Promise.all([getToday(), getOwnActivityDays(userId)]);
  const streak = computeStreak(days, today);
  const weeks = buildHeatmap(days, today).map((week) =>
    week.map((cell) => ({
      day: cell.day,
      level: cell.level,
      future: cell.future,
      label: `${formatDay(cell.day, messages)}: ${cell.count} ${t.activityDay}`,
    })),
  );
  const activeDays = weeks.flat().filter((cell) => cell.level > 0).length;

  return (
    <Card title={t.activityTitle} raised>
      <Stack gap="md">
        <ActivityHeatmap
          weeks={weeks}
          summary={`${t.activitySummary}: ${activeDays}`}
          lessLabel={t.less}
          moreLabel={t.more}
        />
        <Stack direction="row" gap="sm">
          <Badge tone={streak.current > 0 ? "accent" : "neutral"}>
            {t.streakCurrent}: {streak.current} {t.days}
          </Badge>
          <Badge>
            {t.streakLongest}: {streak.longest} {t.days}
          </Badge>
        </Stack>
        <Caption>{t.activityOwnOnly}</Caption>
      </Stack>
    </Card>
  );
}

async function PublicProfileView({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const locale = await getLocale();
  const { username } = await params;
  const [profile, viewer] = await Promise.all([
    getPublicProfileData(username),
    getCurrentViewer(),
  ]);
  if (!profile) {
    notFound();
  }

  const messages = await getRequestMessages();
  const t = messages.profile;
  const challenges = getAllServerChallenges(locale);
  const solved = new Set(profile.solvedSlugs);
  const levelProgress = getLevelProgress(profile.xp);
  const earned = new Set<BadgeId>(profile.badges);

  const hasAccount = !viewer.isGuest && !viewer.needsProfileSetup;
  const isOwn = hasAccount && viewer.username === profile.username;
  const following = hasAccount && !isOwn ? await getIsFollowing(profile.username) : null;

  const groups: ChallengeMapGroup[] = CTF_CATEGORIES.map((category) => ({
    category,
    categoryLabel: messages.ctf.categoryNames[category],
    items: challenges
      .filter((c) => c.category === category)
      .map((c) => ({ slug: c.slug, title: c.title, solved: solved.has(c.slug) })),
  })).filter((group) => group.items.length > 0);

  const joined = Number.isNaN(Date.parse(profile.createdAt))
    ? undefined
    : `${t.memberSince}: ${formatDayWithYear(tashkentDay(profile.createdAt), messages)}`;

  return (
    <Stack gap="lg">
      <ProfileHero
        username={profile.username}
        title={t.titles[getRankTitle(profile.level)]}
        levelLabel={t.levelLabel}
        level={profile.level}
        xpText={`${levelProgress.xpIntoLevel} / ${levelProgress.xpForNextLevel} XP`}
        xpIntoLevel={levelProgress.xpIntoLevel}
        xpForNextLevel={levelProgress.xpForNextLevel}
        progressLabel={t.levelProgressTitle}
        meta={joined}
        actions={
          following === null ? undefined : (
            <FollowButton username={profile.username} initialFollowing={following} />
          )
        }
      />

      <StatGrid
        items={[
          { label: t.xpLabel, value: profile.xp },
          { label: t.solvesLabel, value: `${profile.solvesCount}/${challenges.length}` },
          { label: t.levelLabel, value: profile.level },
          { label: t.badgesCountLabel, value: `${earned.size}/${BADGE_IDS.length}` },
        ]}
      />

      {isOwn && viewer.userId ? (
        <TwoColumns
          left={
            <Card title={t.difficultyTitle} raised>
              <DifficultyBars items={difficultyItems(challenges, solved, messages.ctf.difficulty)} />
            </Card>
          }
          right={<OwnActivity userId={viewer.userId} />}
        />
      ) : (
        <Card title={t.difficultyTitle} raised>
          <DifficultyBars items={difficultyItems(challenges, solved, messages.ctf.difficulty)} />
        </Card>
      )}

      <Card title={t.mapTitle} raised>
        <ChallengeMap groups={groups} solvedLabel={t.mapSolved} unsolvedLabel={t.mapUnsolved} />
      </Card>

      <Card title={t.badgesTitle} raised>
        <BadgeWall
          badges={BADGE_IDS.map((id) => ({
            id,
            name: t.badges[id],
            goal: t.badgeGoals[id],
            earned: earned.has(id),
            icon: BADGE_ICONS[id],
          }))}
        />
      </Card>
    </Stack>
  );
}

function difficultyItems(
  challenges: { slug: string; difficulty: DifficultyTone }[],
  solved: Set<string>,
  labels: Messages["ctf"]["difficulty"],
) {
  return DIFFICULTIES.map((tone) => {
    const all = challenges.filter((c) => c.difficulty === tone);
    return {
      tone,
      label: labels[tone],
      solved: all.filter((c) => solved.has(c.slug)).length,
      total: all.length,
    };
  });
}

export default async function PublicProfilePage(
  props: PageProps<"/profil/[username]">,
) {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Suspense fallback={<ProfileSkeleton label={messages.auth.loading} />}>
        <PublicProfileView params={props.params} />
      </Suspense>
    </PageContainer>
  );
}
