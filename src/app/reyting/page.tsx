import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Card,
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
      <Stack gap="md">
        <Notice>{t.friendsLogin}</Notice>
        <Stack direction="row" gap="sm">
          <LinkButton href="/kirish" variant="primary">
            {messages.nav.login}
          </LinkButton>
        </Stack>
      </Stack>
    );
  }

  const friends = await getLeaderboardFriends(LIMIT);
  if (friends.status === "unavailable") {
    return <Notice>{t.friendsUnavailable}</Notice>;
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
  const t = getMessages().leaderboard;
  const viewer = await getCurrentViewer();
  const selfUsername =
    viewer.isGuest || viewer.needsProfileSetup ? undefined : viewer.username;

  const [overall, weekly] = await Promise.all([
    getLeaderboardOverall(LIMIT),
    getLeaderboardWeekly(LIMIT),
  ]);

  return (
    <Tabs
      defaultTabId="umumiy"
      items={[
        {
          id: "umumiy",
          label: t.tabOverall,
          content: (
            <LeaderboardBoard rows={toLeaderboardRows(overall)} selfUsername={selfUsername} />
          ),
        },
        {
          id: "haftalik",
          label: t.tabWeekly,
          content: (
            <LeaderboardBoard rows={toLeaderboardRows(weekly)} selfUsername={selfUsername} />
          ),
        },
        {
          id: "dostlar",
          label: t.tabFriends,
          content: <FriendsTab selfUsername={selfUsername} />,
        },
      ]}
    />
  );
}

export default function LeaderboardPage() {
  const messages = getMessages();

  return (
    <PageContainer>
      <Stack gap="md">
        <PageTitle>{messages.leaderboard.title}</PageTitle>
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
