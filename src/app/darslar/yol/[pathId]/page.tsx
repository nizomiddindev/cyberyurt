import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ListSkeleton,
  PageContainer,
  PathRoadmap,
  type RoadmapPath,
} from "@/components/ui";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getLessonHierarchy } from "@/lib/lessons/loader";
import { getPathBannerArt } from "@/lib/lessons/path-art";
import { estimateLessonMinutes, loadPathsConfig } from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { buildModuleRecapQuestions } from "@/lib/lessons/recap";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

export function generateStaticParams() {
  return getLessonHierarchy().map((p) => ({ pathId: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pathId: string }>;
}): Promise<Metadata> {
  const { pathId } = await params;
  const pathGroup = getLessonHierarchy().find((p) => p.id === pathId);
  if (!pathGroup) {
    const msgs = getMessages();
    return createPageMetadata(msgs.lessons.title, msgs.meta.pages.lessons);
  }
  const meta = loadPathsConfig().paths.find((p) => p.id === pathId);
  return createPageMetadata(
    pathGroup.title,
    meta?.outcome ?? getMessages().meta.pages.lessons,
  );
}

async function PathDetailContent({ pathId }: { pathId: string }) {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const t = messages.lessons;
  const levelMap = t.pathLevels as Record<string, string>;
  const pathGroup = getLessonHierarchy(locale).find((p) => p.id === pathId);
  if (!pathGroup) notFound();

  const viewer = await getCurrentViewer();
  const progressMap = await getUserLessonProgress(viewer.userId);
  const pathsConfig = loadPathsConfig(locale);
  const pathMeta = pathsConfig.paths.find((p) => p.id === pathId);

  const isLessonDone = (lessonId: string, totalTasks: number) =>
    totalTasks > 0 && (progressMap[lessonId]?.length ?? 0) >= totalTasks;

  const allLessons = pathGroup.modules.flatMap((m) => m.lessons);
  const doneCount = allLessons.filter((l) =>
    isLessonDone(l.id, l.tasks.length),
  ).length;
  const nextLesson =
    allLessons.find((lesson) => !isLessonDone(lesson.id, lesson.tasks.length)) ??
    allLessons[0];

  const totalMinutes = allLessons.reduce(
    (sum, lesson) =>
      sum +
      (pathsConfig.lessons[lesson.id]?.minutes ??
        estimateLessonMinutes(lesson.tasks.length)),
    0,
  );

  const artVariant = getPathBannerArt(pathGroup.id);

  const roadmapPath: RoadmapPath = {
    id: pathGroup.id,
    title: pathGroup.title,
    outcome: pathMeta?.outcome ?? "",
    levelLabel: levelMap[pathGroup.id] ?? t.title,
    artVariant,
    modulesCount: pathGroup.modules.length,
    lessonsCount: allLessons.length,
    minutesText: `~${totalMinutes} ${t.minutesShort}`,
    ctaHref: nextLesson ? `/darslar/${nextLesson.id}` : "/darslar",
    ctaLabel: doneCount > 0 ? t.continuePath : t.startPath,
    modules: pathGroup.modules.map((mod) => {
      const modMeta = pathMeta?.modules.find((m) => m.id === mod.id);
      const recapCount = buildModuleRecapQuestions(mod.lessons, 6, 1).length;
      return {
        id: mod.id,
        title: mod.title,
        summary: modMeta?.summary ?? "",
        recapHref: `/darslar/yol/${pathGroup.id}/takrorlash/${mod.id}`,
        recapTitle: t.recapTitle,
        recapSummary: `${recapCount} ${t.recapRowSummary}`,
        lessons: mod.lessons.map((lesson) => {
          const lessonMeta = pathsConfig.lessons[lesson.id];
          const minutes =
            lessonMeta?.minutes ?? estimateLessonMinutes(lesson.tasks.length);
          const completedTasks = progressMap[lesson.id]?.length ?? 0;
          const totalTasks = lesson.tasks.length;
          const status = isLessonDone(lesson.id, totalTasks)
            ? ("done" as const)
            : lesson.id === nextLesson?.id
              ? ("next" as const)
              : ("todo" as const);
          return {
            id: lesson.id,
            href: `/darslar/${lesson.id}`,
            title: lesson.title,
            summary: lessonMeta?.summary ?? "",
            minutesLabel: `${minutes} ${t.minutesShort}`,
            completedTasks,
            totalTasks,
            status,
          };
        }),
      };
    }),
  };

  return (
    <PathRoadmap
      path={roadmapPath}
      backHref="/darslar"
      labels={{
        backLabel: t.backToLessons,
        statModules: t.statModules,
        statLessons: t.statLessons,
        statTime: t.statTime,
        statLevel: t.statLevel,
        whatYouLearn: t.whatYouLearn,
        tasksUnit: t.tasksUnit,
        lessonsUnit: t.lessonsUnit,
        startLabel: t.startLesson,
        continueLabel: t.continueLesson,
        doneLabel: t.done,
      }}
    />
  );
}

export default async function PathDetailPage({
  params,
}: {
  params: Promise<{ pathId: string }>;
}) {
  const locale = await getLocale();
  const { pathId } = await params;
  const pathGroup = getLessonHierarchy(locale).find((p) => p.id === pathId);
  if (!pathGroup) notFound();

  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Suspense fallback={<ListSkeleton label={messages.auth.loading} rows={6} />}>
        <PathDetailContent pathId={pathId} />
      </Suspense>
    </PageContainer>
  );
}
