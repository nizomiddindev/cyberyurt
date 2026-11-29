import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Card,
  PageContainer,
  PageTitle,
  PracticeProgress,
  Stack,
  TwoColumns,
} from "@/components/ui";
import { ChallengeList } from "@/components/ctf/ChallengeList";
import { DailyChallenge } from "@/components/ctf/DailyChallenge";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getDailySlug } from "@/lib/ctf/daily";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeStats } from "@/lib/ctf/stats";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { CTF_CATEGORIES, type CtfCategory } from "@/lib/ctf/types";
import { createPageMetadata } from "@/lib/metadata";
import { getToday } from "@/lib/time/today";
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
  const [viewer, resolvedParams, today, stats] = await Promise.all([
    getCurrentViewer(),
    searchParams,
    getToday(),
    getChallengeStats(),
  ]);
  const ctfState = await getUserCtfState(viewer.userId);
  const challenges = getChallengeSummaries(ctfState.solves, stats);
  const dailySlug = getDailySlug(
    challenges.map((c) => c.slug),
    today,
  );
  const daily = challenges.find((c) => c.slug === dailySlug);

  return (
    <Stack gap="lg">
      <TwoColumns
        stretch
        left={
          <PracticeProgress
            title={getMessages().ctf.progressTitle}
            solved={challenges.filter((c) => c.solved).length}
            total={challenges.length}
          />
        }
        right={daily ? <DailyChallenge challenge={daily} today={today} /> : null}
      />
      <ChallengeList
        challenges={challenges}
        initialCategory={parseCategoryParam(resolvedParams.kategoriya)}
        dailySlug={dailySlug}
      />
    </Stack>
  );
}

export default function PracticePage(props: PageProps<"/mashq">) {
  const messages = getMessages();

  return (
    <PageContainer>
      <Stack gap="md">
        <PageTitle>{messages.ctf.title}</PageTitle>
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
