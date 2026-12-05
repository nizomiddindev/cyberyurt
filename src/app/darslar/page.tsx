import type { Metadata } from "next";
import { Suspense } from "react";
import {
  LearnPageBanner,
  ListSkeleton,
  PageContainer,
  PathOverviewList,
  Stack,
  type PathOverviewCardItem,
} from "@/components/ui";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getLessonHierarchy } from "@/lib/lessons/loader";
import { getPathBannerArt } from "@/lib/lessons/path-art";
import { estimateLessonMinutes, loadPathsConfig } from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.lessons.title,
  pageMessages.meta.pages.lessons,
);

async function LessonsCatalog() {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const t = messages.lessons;
  const levelMap = t.pathLevels as Record<string, string>;
  const viewer = await getCurrentViewer();
  const hierarchy = getLessonHierarchy(locale);
  const pathsConfig = loadPathsConfig(locale);
  const progressMap = await getUserLessonProgress(viewer.userId);

  const isLessonDone = (lessonId: string, totalTasks: number) =>
    totalTasks > 0 && (progressMap[lessonId]?.length ?? 0) >= totalTasks;

  const computed = hierarchy.map((pathGroup) => {
    const lessons = pathGroup.modules.flatMap((m) => m.lessons);
    const doneLessons = lessons.filter((l) =>
      isLessonDone(l.id, l.tasks.length),
    ).length;
    const totalMinutes = lessons.reduce(
      (sum, l) =>
        sum +
        (pathsConfig.lessons[l.id]?.minutes ??
          estimateLessonMinutes(l.tasks.length)),
      0,
    );
    const pathMeta = pathsConfig.paths.find((p) => p.id === pathGroup.id);
    return {
      pathGroup,
      lessons,
      doneLessons,
      totalLessons: lessons.length,
      totalMinutes,
      outcome: pathMeta?.outcome ?? "",
      isComplete: lessons.length > 0 && doneLessons >= lessons.length,
    };
  });

  const currentPathId =
    computed.find((p) => !p.isComplete)?.pathGroup.id ??
    computed[0]?.pathGroup.id;

  const items: PathOverviewCardItem[] = computed.map((item) => {
    const actionLabel = item.isComplete
      ? t.viewPath
      : item.doneLessons > 0
        ? t.continueLesson
        : t.startLesson;
    const artVariant = getPathBannerArt(item.pathGroup.id);

    return {
      id: item.pathGroup.id,
      title: item.pathGroup.title,
      levelLabel: levelMap[item.pathGroup.id] ?? t.title,
      outcome: item.outcome,
      moduleCountLabel: `${item.pathGroup.modules.length} ${t.modulesUnit}`,
      lessonCountLabel: `${item.totalLessons} ${t.lessonsUnit}`,
      minutesLabel: `~${item.totalMinutes} ${t.minutesUnit}`,
      doneLessons: item.doneLessons,
      totalLessons: item.totalLessons,
      progressText: `${item.doneLessons}/${item.totalLessons} ${t.lessonsUnit}`,
      href: `/darslar/yol/${item.pathGroup.id}`,
      actionLabel,
      isCurrent: item.pathGroup.id === currentPathId,
      isComplete: item.isComplete,
      artVariant,
    };
  });

  return (
    <div className="lg:[&>ol]:grid lg:[&>ol]:grid-cols-2 lg:[&>ol]:gap-5 lg:[&>ol>li]:flex lg:[&>ol>li>article]:w-full lg:[&>ol>li>article]:grid-cols-1 lg:[&>ol>li>article]:grid-rows-[176px_minmax(0,1fr)] lg:[&>ol>li>article>div:first-child]:h-44 lg:[&>ol>li>article>div:first-child]:border-b lg:[&>ol>li>article>div:first-child]:border-r-0">
      <PathOverviewList paths={items} doneLabel={t.done} />
    </div>
  );
}

export default async function LessonsPage() {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const t = messages.lessons;
  const hierarchy = getLessonHierarchy(locale);
  const pathsConfig = loadPathsConfig(locale);
  const totalModules = hierarchy.reduce((sum, p) => sum + p.modules.length, 0);
  const allLessons = hierarchy.flatMap((p) => p.modules.flatMap((m) => m.lessons));
  const totalMinutes = allLessons.reduce(
    (sum, l) =>
      sum +
      (pathsConfig.lessons[l.id]?.minutes ??
        estimateLessonMinutes(l.tasks.length)),
    0,
  );

  return (
    <PageContainer>
      <Stack gap="lg">
        <LearnPageBanner
          title={t.title}
          intro={t.intro}
          stats={[
            { value: String(hierarchy.length), label: t.pathsUnit },
            { value: String(totalModules), label: t.modulesUnit },
            { value: String(allLessons.length), label: t.lessonsUnit },
            { value: `~${totalMinutes}`, label: t.minutesUnit },
          ]}
        />
        <Suspense fallback={<ListSkeleton label={messages.auth.loading} rows={3} />}>
          <LessonsCatalog />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
