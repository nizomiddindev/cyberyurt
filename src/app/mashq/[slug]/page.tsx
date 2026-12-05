import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageContainer, SplitSkeleton } from "@/components/ui";
import { ChallengeRunner } from "@/components/ctf/ChallengeRunner";
import { getCurrentViewer } from "@/lib/auth/viewer";
import {
  getAllServerChallenges,
  getServerChallengeBySlug,
  toPublicChallengeDetail,
} from "@/lib/ctf/loader";
import { getNextChallenge } from "@/lib/ctf/next";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeStats } from "@/lib/ctf/stats";
import { getHelpingLessonForChallenge } from "@/lib/lessons/paths";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

export function generateStaticParams() {
  return getAllServerChallenges().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/mashq/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const messages = getMessages();
  const challenge = getServerChallengeBySlug(slug);
  if (!challenge) {
    return createPageMetadata(messages.ctf.title, messages.meta.pages.practice);
  }
  const diffLabel = messages.ctf.difficulty[challenge.difficulty].toLowerCase();
  const description = `${challenge.category} ${messages.meta.pages.challengeCategoryUnit} ${diffLabel} ${messages.meta.pages.challengeSummarySuffix} (${challenge.points} ${messages.ctf.pointsUnit}).`;
  return createPageMetadata(challenge.title, description);
}

async function ChallengeView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const { slug } = await params;
  const challenge = getServerChallengeBySlug(slug, locale);
  if (!challenge) {
    notFound();
  }

  const viewer = await getCurrentViewer();
  const [ctfState, stats] = await Promise.all([
    getUserCtfState(viewer.userId),
    getChallengeStats(),
  ]);
  const unlockedHints = new Set(ctfState.unlockedHints[challenge.slug] ?? []);
  const solved = Object.prototype.hasOwnProperty.call(
    ctfState.solves,
    challenge.slug,
  );
  const pointsAwarded = solved ? ctfState.solves[challenge.slug] : null;

  const publicChallenge = toPublicChallengeDetail(
    challenge,
    unlockedHints,
    { solved, pointsAwarded },
    stats,
  );
  const next = getNextChallenge(
    getAllServerChallenges(locale),
    challenge.slug,
    new Set(Object.keys(ctfState.solves)),
  );
  const helping = getHelpingLessonForChallenge(challenge.slug, locale);
  const helpingLesson = helping
    ? { id: helping.id, title: helping.title }
    : null;

  return (
    <ChallengeRunner
      challenge={publicChallenge}
      username={viewer.username}
      userId={viewer.userId}
      isGuest={viewer.isGuest}
      next={next}
      helpingLesson={helpingLesson}
    />
  );
}

export default async function ChallengeDetailPage(
  props: PageProps<"/mashq/[slug]">,
) {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Suspense fallback={<SplitSkeleton label={messages.auth.loading} />}>
        <ChallengeView params={props.params} />
      </Suspense>
    </PageContainer>
  );
}
