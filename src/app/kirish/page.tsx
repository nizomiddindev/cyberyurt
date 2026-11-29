import type { Metadata } from "next";
import { PageContainer } from "@/components/ui";
import { LoginForm } from "@/components/auth/LoginForm";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.loginTitle,
  pageMessages.meta.pages.login,
);

export default function LoginPage() {
  return (
    <PageContainer narrow>
      <LoginForm />
    </PageContainer>
  );
}
