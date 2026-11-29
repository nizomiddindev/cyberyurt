import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { ToolBench } from "@/components/tools/ToolBench";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const messages = getMessages();
const t = messages.tools;

export const metadata: Metadata = createPageMetadata(
  t.title,
  messages.meta.pages.tools,
);

export default function ToolsPage() {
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
