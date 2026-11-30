import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.registerTitle,
  pageMessages.meta.pages.register,
);

export default function RegisterPage() {
  const messages = getMessages();

  return (
    <PageContainer narrow>
      <Stack gap="md">
        <Stack gap="sm">
          <PageTitle>{messages.auth.registerTitle}</PageTitle>
          <Caption>{messages.auth.registerIntro}</Caption>
        </Stack>
        <RegisterForm />
      </Stack>
    </PageContainer>
  );
}
