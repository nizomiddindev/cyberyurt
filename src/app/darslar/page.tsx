import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Caption,
  Card,
  PageContainer,
  PageTitle,
  PathOverviewList,
  Stack,
  type PathOverviewCardItem,
} from "@/components/ui";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getLessonHierarchy } from "@/lib/lessons/loader";
import { estimateLessonMinutes, loadPathsConfig } from "@/lib/lessons/paths";
import { getUserLessonProgress } from "@/lib/lessons/progress";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.lessons.title,
  pageMessages.meta.pages.lessons,
);

async function LessonsCatalog() {
  const messages = getMessages();
  const t = messages.lessons;
  const viewer = await getCurrentViewer();
  const hierarchy = getLessonHierarchy();
  const pathsConfig = loadPathsConfig();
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

    return {
      id: item.pathGroup.id,
      title: item.pathGroup.title,
      outcome: item.outcome,
      lessonCountLabel: `${item.totalLessons} ${t.lessonsUnit}`,
      minutesLabel: `~${item.totalMinutes} ${t.minutesUnit}`,
      doneLessons: item.doneLessons,
      totalLessons: item.totalLessons,
      progressText: `${item.doneLessons}/${item.totalLessons} ${t.lessonsUnit}`,
      href: `/darslar/yol/${item.pathGroup.id}`,
      actionLabel,
      isCurrent: item.pathGroup.id === currentPathId,
      isComplete: item.isComplete,
    };
  });

  return <PathOverviewList paths={items} doneLabel={t.done} />;
}

export default function LessonsPage() {
  const messages = getMessages();

  return (
    <PageContainer>
      <Stack gap="lg">
        <Stack gap="sm">
          <PageTitle>{messages.lessons.title}</PageTitle>
          <Caption>{messages.lessons.intro}</Caption>
        </Stack>
        <Suspense
          fallback={
            <Card>
              <Badge>{messages.auth.loading}</Badge>
            </Card>
          }
        >
          <LessonsCatalog />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
