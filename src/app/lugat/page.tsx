import type { Metadata } from "next";
import { PageContainer, PageTitle, Stack } from "@/components/ui";
import { GlossaryBrowser } from "@/components/lessons/GlossaryBrowser";
import { getAllGlossaryEntries } from "@/lib/lessons/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.glossary.title,
  pageMessages.meta.pages.glossary,
);

export default function GlossaryPage() {
  const messages = getMessages();
  const entries = getAllGlossaryEntries();

  return (
    <PageContainer>
      <Stack gap="md">
        <PageTitle>{messages.glossary.title}</PageTitle>
        <GlossaryBrowser entries={entries} />
      </Stack>
    </PageContainer>
  );
}
