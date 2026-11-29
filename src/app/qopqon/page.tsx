import type { Metadata } from "next";
import { PageContainer, PageTitle, ReadingColumn, Stack } from "@/components/ui";
import { QopqonGame } from "@/components/qopqon/QopqonGame";
import { siteConfig } from "@/config/site";
import { getQopqonCases } from "@/lib/qopqon/loader";
import { getMessages } from "@/locales";

const t = getMessages().qopqon;

export const metadata: Metadata = {
  title: `${t.title} · ${siteConfig.siteName}`,
};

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
