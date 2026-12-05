import type { Metadata } from "next";
import { AuthSplitCard, PageContainer } from "@/components/ui";
import { LoginForm } from "@/components/auth/LoginForm";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.loginTitle,
  pageMessages.meta.pages.login,
);

export default async function LoginPage() {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <AuthSplitCard
        title={messages.auth.loginTitle}
        intro={messages.auth.loginIntro}
        sideTitle={messages.auth.sideTitle}
        sidePoints={messages.auth.sidePoints}
      >
        <LoginForm />
      </AuthSplitCard>
    </PageContainer>
  );
}
