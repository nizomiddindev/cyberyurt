import type { Metadata } from "next";
import { PageContainer, PageTitle, ReadingColumn, Stack } from "@/components/ui";
import { QopqonGame } from "@/components/qopqon/QopqonGame";
import { createPageMetadata } from "@/lib/metadata";
import { getQopqonCases } from "@/lib/qopqon/loader";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const metaMessages = getMessages();

export const metadata: Metadata = createPageMetadata(
  metaMessages.qopqon.title,
  metaMessages.meta.pages.qopqon,
);

export default async function QopqonPage() {
  const locale = await getLocale();
  const t = (await getRequestMessages()).qopqon;
  return (
    <PageContainer>
      <ReadingColumn>
        <Stack gap="md">
          <PageTitle>{t.title}</PageTitle>
          <QopqonGame cases={getQopqonCases(locale)} />
        </Stack>
      </ReadingColumn>
    </PageContainer>
  );
}
