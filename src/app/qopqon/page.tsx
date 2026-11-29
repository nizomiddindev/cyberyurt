import type { Metadata } from "next";
import { PageContainer, PageTitle, ReadingColumn, Stack } from "@/components/ui";
import { QopqonGame } from "@/components/qopqon/QopqonGame";
import { createPageMetadata } from "@/lib/metadata";
import { getQopqonCases } from "@/lib/qopqon/loader";
import { getMessages } from "@/locales";

const messages = getMessages();
const t = messages.qopqon;

export const metadata: Metadata = createPageMetadata(
  t.title,
  messages.meta.pages.qopqon,
);

export default function QopqonPage() {
  return (
    <PageContainer>
      <ReadingColumn>
        <Stack gap="md">
          <PageTitle>{t.title}</PageTitle>
          <QopqonGame cases={getQopqonCases()} />
        </Stack>
      </ReadingColumn>
    </PageContainer>
  );
}
