import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Badge,
  Card,
  PageContainer,
  PageTitle,
  PathRoadmap,
  Stack,
  type RoadmapPath,
} from "@/components/ui";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getLessonHierarchy } from "@/lib/lessons/loader";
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
  const progressMap = await getUserLessonProgress(viewer.userId);

  const isLessonDone = (lessonId: string, totalTasks: number) =>
    totalTasks > 0 && (progressMap[lessonId]?.length ?? 0) >= totalTasks;

  // The first lesson (in path order) that is not finished is the student's "next" stop.
  const nextLessonId = hierarchy
    .flatMap((p) => p.modules.flatMap((m) => m.lessons))
    .find((lesson) => !isLessonDone(lesson.id, lesson.tasks.length))?.id;

  const paths: RoadmapPath[] = hierarchy.map((pathGroup) => ({
    id: pathGroup.id,
    title: pathGroup.title,
    modules: pathGroup.modules.map((mod) => ({
      id: mod.id,
      title: mod.title,
      lessons: mod.lessons.map((lesson) => {
        const completedTasks = progressMap[lesson.id]?.length ?? 0;
        const totalTasks = lesson.tasks.length;
        const status = isLessonDone(lesson.id, totalTasks)
          ? ("done" as const)
          : lesson.id === nextLessonId
            ? ("next" as const)
            : ("todo" as const);
        return {
          id: lesson.id,
          href: `/darslar/${lesson.id}`,
          title: lesson.title,
          completedTasks,
          totalTasks,
          status,
        };
      }),
    })),
  }));

  return (
    <Stack gap="lg">
      {paths.map((path, index) => (
        <PathRoadmap
          key={path.id}
          path={path}
          index={index}
          tasksUnit={t.tasksUnit}
          startLabel={t.startLesson}
          doneLabel={t.done}
        />
      ))}
    </Stack>
  );
}

export default function LessonsPage() {
  const messages = getMessages();

  return (
    <PageContainer>
      <Stack gap="lg">
        <PageTitle>{messages.lessons.title}</PageTitle>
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
