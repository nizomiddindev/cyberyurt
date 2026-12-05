import type { Metadata } from "next";
import {
  Caption,
  PageContainer,
  PageTitle,
  ReadingColumn,
  Stack,
} from "@/components/ui";
import { StartQuiz, type StartCatalogEntry } from "@/components/start/StartQuiz";
import { getAllLessons } from "@/lib/lessons/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.start.title,
  pageMessages.meta.pages.start,
);

export default async function StartPage() {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const catalog: Record<string, StartCatalogEntry> = {};

  for (const lesson of getAllLessons(locale)) {
    catalog[lesson.id] = {
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      pathId: lesson.pathId,
      pathTitle: lesson.pathTitle,
    };
  }

  return (
    <PageContainer>
      <ReadingColumn>
        <Stack gap="lg">
          <Stack gap="sm">
            <PageTitle>{messages.start.title}</PageTitle>
            <Caption>{messages.start.intro}</Caption>
          </Stack>
          <StartQuiz catalog={catalog} />
        </Stack>
      </ReadingColumn>
    </PageContainer>
  );
}
