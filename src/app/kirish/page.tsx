import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { LoginForm } from "@/components/auth/LoginForm";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.loginTitle,
  pageMessages.meta.pages.login,
);

export default function LoginPage() {
  const messages = getMessages();

  return (
    <PageContainer narrow>
      <Stack gap="md">
        <Stack gap="sm">
          <PageTitle>{messages.auth.loginTitle}</PageTitle>
          <Caption>{messages.auth.loginIntro}</Caption>
        </Stack>
        <LoginForm />
      </Stack>
    </PageContainer>
  );
}
