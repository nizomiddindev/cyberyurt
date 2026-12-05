import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { ToolBench } from "@/components/tools/ToolBench";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const metaMessages = getMessages();

export const metadata: Metadata = createPageMetadata(
  metaMessages.tools.title,
  metaMessages.meta.pages.tools,
);

export default async function ToolsPage() {
  const t = (await getRequestMessages()).tools;
  return (
    <PageContainer>
      <Stack gap="md">
        <Stack gap="sm">
          <PageTitle>{t.title}</PageTitle>
          <Caption>{t.localOnly}</Caption>
        </Stack>
        <ToolBench />
      </Stack>
    </PageContainer>
  );
}
