import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { FormSkeleton, PageContainer, PageTitle, Stack } from "@/components/ui";
import { ProfileSetupForm } from "@/components/auth/ProfileSetupForm";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.setupTitle,
  pageMessages.meta.pages.setup,
);

async function ProfileSetupGate() {
  const viewer = await getCurrentViewer();

  if (viewer.isGuest || !viewer.userId) {
    redirect("/kirish");
  }

  if (!viewer.needsProfileSetup) {
    redirect("/");
  }

  return <ProfileSetupForm userId={viewer.userId} />;
}

export default async function ProfileSetupPage() {
  const messages = await getRequestMessages();

  return (
    <PageContainer narrow>
      <Stack gap="md">
        <PageTitle>{messages.auth.setupTitle}</PageTitle>
        <Suspense fallback={<FormSkeleton label={messages.auth.loading} />}>
          <ProfileSetupGate />
        </Suspense>
      </Stack>
    </PageContainer>
  );
}
