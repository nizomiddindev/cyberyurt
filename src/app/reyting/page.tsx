import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Caption,
  Card,
  LeaderboardBanner,
  LinkButton,
  Notice,
  PageContainer,
  PageTitle,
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

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.leaderboard.title,
  pageMessages.meta.pages.leaderboard,
);

const LIMIT = 100;

/** Students I follow. Needs an account; polite message until 009_friends.sql is run. */
async function FriendsTab({ selfUsername }: { selfUsername?: string }) {
  const messages = getMessages();
  const t = messages.leaderboard;

  if (!selfUsername) {
    return (
      <Notice>
        <Stack direction="row" gap="sm">
          <span>{t.friendsLogin}</span>
          <LinkButton href="/kirish" variant="secondary">
            {messages.nav.login}
          </LinkButton>
        </Stack>
      </Notice>
    );
  }

  const friends = await getLeaderboardFriends(LIMIT);
  if (friends.status === "unavailable") {
    return (
      <Notice>
        <Stack direction="row" gap="sm">
          <span>{t.friendsUnavailable}</span>
          <LinkButton href="/mashq" variant="secondary">
            {t.emptyAction}
          </LinkButton>
        </Stack>
      </Notice>
    );
  }

  return (
    <Stack gap="md">
      {friends.entries.length <= 1 ? <Notice>{t.friendsEmpty}</Notice> : null}
      <LeaderboardBoard
        rows={toLeaderboardRows(friends.entries)}
        selfUsername={selfUsername}
      />
    </Stack>
  );
}

async function LeaderboardContent() {
  const messages = getMessages();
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
                rows={toLeaderboardRows(weekly)}
                selfUsername={selfUsername}
              />
            ),
          },
          {
            id: "umumiy",
            label: t.tabOverall,
            content: (
              <LeaderboardBoard
                rows={toLeaderboardRows(overall)}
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

export default function LeaderboardPage() {
  const messages = getMessages();

  return (
    <PageContainer>
      <Stack gap="lg">
        <Stack gap="sm">
          <PageTitle>{messages.leaderboard.title}</PageTitle>
          <Caption>{messages.leaderboard.intro}</Caption>
        </Stack>
        <Suspense
          fallback={
            <Card>
              <Badge>{messages.auth.loading}</Badge>
            </Card>
          }
        >
          <LeaderboardContent />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
