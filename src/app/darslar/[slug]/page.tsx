import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageContainer, SplitSkeleton } from "@/components/ui";
import { LessonRunner } from "@/components/lessons/LessonRunner";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getUserCtfState } from "@/lib/ctf/progress";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import {
  getAllLessons,
  getGlossaryMap,
  getLessonById,
} from "@/lib/lessons/loader";
import { estimateLessonMinutes, getLessonMeta } from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { getNextLesson } from "@/lib/lessons/steps";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

export function generateStaticParams() {
  return getAllLessons().map((lesson) => ({ slug: lesson.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/darslar/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const messages = getMessages();
  const lesson = getLessonById(slug);
  if (!lesson) {
    return createPageMetadata(
      messages.lessons.notFound,
      messages.meta.pages.lessons,
    );
  }
  const description = `${lesson.pathTitle} — ${lesson.moduleTitle}: ${lesson.title} ${messages.meta.pages.lessonDetailSuffix}`;
  return createPageMetadata(lesson.title, description);
}

async function LessonView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const { slug } = await params;
  const lesson = getLessonById(slug, locale);
  if (!lesson) {
    notFound();
  }

  const messages = await getRequestMessages();
  const viewer = await getCurrentViewer();
  const [progressMap, ctfState] = await Promise.all([
    getUserLessonProgress(viewer.userId),
    getUserCtfState(viewer.userId),
  ]);

  const glossary = getGlossaryMap(locale);
  const allLessons = getAllLessons(locale);
  const lessonMeta = getLessonMeta(lesson.id, locale);
  const allChallenges = getChallengeSummaries(ctfState.solves, null, locale);
  const challengeBySlug = new Map(allChallenges.map((c) => [c.slug, c]));

  const relatedChallenges = (lessonMeta?.challenges ?? [])
    .map((chSlug) => challengeBySlug.get(chSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((ch) => ({
      slug: ch.slug,
      title: ch.title,
      meta: `${messages.ctf.categoryNames[ch.category]} · ${messages.ctf.difficulty[ch.difficulty]} · ${ch.points} ${messages.ctf.pointsUnit}`,
      solved: ch.solved,
      href: `/mashq/${ch.slug}`,
    }));

  const next = getNextLesson(allLessons, lesson.id);
  const nextLesson = next
    ? { id: next.id, title: next.title, href: `/darslar/${next.id}` }
    : null;

  const prerequisites = lesson.prerequisites
    .map((prereqId) => {
      const target = allLessons.find((l) => l.id === prereqId);
      if (!target) return null;
      const doneCount = progressMap[prereqId]?.length ?? 0;
      const done = target.tasks.length > 0 && doneCount >= target.tasks.length;
      return { id: target.id, title: target.title, done };
    })
    .filter((item): item is { id: string; title: string; done: boolean } =>
      Boolean(item),
    );

  const levelMap = messages.lessons.pathLevels as Record<string, string>;
  const minutes =
    lessonMeta?.minutes ?? estimateLessonMinutes(lesson.tasks.length);

  return (
    <LessonRunner
      lesson={lesson}
      summary={lessonMeta?.summary ?? ""}
      minutes={minutes}
      levelLabel={levelMap[lesson.pathId] ?? messages.lessons.title}
      glossary={glossary}
      prerequisites={prerequisites}
      initialCompletedTaskIds={progressMap[lesson.id] ?? []}
      relatedChallenges={relatedChallenges}
      nextLesson={nextLesson}
      pathHref={`/darslar/yol/${lesson.pathId}`}
      username={viewer.username}
      userId={viewer.userId}
      isGuest={viewer.isGuest}
    />
  );
}

export default async function LessonDetailPage(props: PageProps<"/darslar/[slug]">) {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Suspense fallback={<SplitSkeleton label={messages.auth.loading} />}>
        <LessonView params={props.params} />
      </Suspense>
    </PageContainer>
  );
}
