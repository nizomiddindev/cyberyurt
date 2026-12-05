import type { Metadata } from "next";
import { Suspense } from "react";
import {
  EmptyState,
  LeaderboardBanner,
  LeaderboardHeaderCard,
  LinkButton,
  ListSkeleton,
  Notice,
  PageContainer,
  Stack,
  Tabs,
} from "@/components/ui";
import { LeaderboardBoard } from "@/components/gamification/LeaderboardBoard";
import { getCurrentViewer } from "@/lib/auth/viewer";
import {
  getLeaderboardFriends,
  getLeaderboardOverall,
  getLeaderboardWeekly,
} from "@/lib/gamification/queries";
import { toLeaderboardRows } from "@/lib/gamification/view";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.leaderboard.title,
  pageMessages.meta.pages.leaderboard,
);

const LIMIT = 100;

/** Students I follow. Needs an account; polite message until 009_friends.sql is run. */
async function FriendsTab({ selfUsername }: { selfUsername?: string }) {
  const messages = await getRequestMessages();
  const t = messages.leaderboard;

  if (!selfUsername) {
    return (
      <EmptyState
        message={t.friendsLogin}
        action={
          <LinkButton href="/kirish" variant="secondary">
            {messages.nav.login}
          </LinkButton>
        }
      />
    );
  }

  const friends = await getLeaderboardFriends(LIMIT);
  if (friends.status === "unavailable") {
    return (
      <EmptyState
        message={t.friendsUnavailable}
        action={
          <LinkButton href="/mashq" variant="secondary">
            {t.emptyAction}
          </LinkButton>
        }
      />
    );
  }

  return (
    <Stack gap="md">
      {friends.entries.length <= 1 ? <Notice>{t.friendsEmpty}</Notice> : null}
      <LeaderboardBoard
        rows={toLeaderboardRows(friends.entries, messages)}
        selfUsername={selfUsername}
      />
    </Stack>
  );
}

async function LeaderboardContent() {
  const messages = await getRequestMessages();
  const t = messages.leaderboard;
  const viewer = await getCurrentViewer();
  const selfUsername =
    viewer.isGuest || viewer.needsProfileSetup ? undefined : viewer.username;

  const [weekly, overall] = await Promise.all([
    getLeaderboardWeekly(LIMIT),
    getLeaderboardOverall(LIMIT),
  ]);

  return (
    <Stack gap="md">
      {viewer.isGuest ? (
        <LeaderboardBanner
          text={t.guestBannerText}
          action={
            <LinkButton href="/royxat" variant="primary">
              {messages.nav.register}
            </LinkButton>
          }
        />
      ) : null}

      <Tabs
        defaultTabId="haftalik"
        items={[
          {
            id: "haftalik",
            label: t.tabWeekly,
            content: (
              <LeaderboardBoard
                rows={toLeaderboardRows(weekly, messages)}
                selfUsername={selfUsername}
              />
            ),
          },
          {
            id: "umumiy",
            label: t.tabOverall,
            content: (
              <LeaderboardBoard
                rows={toLeaderboardRows(overall, messages)}
                selfUsername={selfUsername}
              />
            ),
          },
          {
            id: "dostlar",
            label: t.tabFriends,
            content: <FriendsTab selfUsername={selfUsername} />,
          },
        ]}
      />
    </Stack>
  );
}

export default async function LeaderboardPage() {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Stack gap="lg">
        <LeaderboardHeaderCard
          title={messages.leaderboard.title}
          intro={messages.leaderboard.intro}
        />
        <Suspense fallback={<ListSkeleton label={messages.auth.loading} rows={6} />}>
          <LeaderboardContent />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
