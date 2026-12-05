import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer, PageTitle, Stack, TerminalSkeleton } from "@/components/ui";
import { HomeCommandBar } from "@/components/home/HomeCommandBar";
import { TerminalLoader } from "@/components/terminal/TerminalLoader";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.terminal.title,
  pageMessages.meta.pages.terminal,
);

async function TerminalWorkspace() {
  const viewer = await getCurrentViewer();
  return (
    <Stack gap="md">
      <HomeCommandBar username={viewer.username} />
      <TerminalLoader
        username={viewer.username}
        userId={viewer.userId}
        isGuest={viewer.isGuest}
      />
    </Stack>
  );
}

export default async function TerminalPage() {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <Stack gap="md">
        <PageTitle>{messages.terminal.title}</PageTitle>
        <Suspense fallback={<TerminalSkeleton label={messages.terminal.loading} />}>
          <TerminalWorkspace />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
