import type { Metadata } from "next";
import { PageContainer, PageTitle, Stack } from "@/components/ui";
import { GlossaryBrowser } from "@/components/lessons/GlossaryBrowser";
import { getAllGlossaryEntries } from "@/lib/lessons/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.glossary.title,
  pageMessages.meta.pages.glossary,
);

export default async function GlossaryPage() {
  const locale = await getLocale();
  const messages = await getRequestMessages();
  const entries = getAllGlossaryEntries(locale);

  return (
    <PageContainer>
      <Stack gap="md">
        <PageTitle>{messages.glossary.title}</PageTitle>
        <GlossaryBrowser entries={entries} />
      </Stack>
    </PageContainer>
  );
}
