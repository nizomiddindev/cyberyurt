import type { Metadata } from "next";
import { AuthSplitCard, PageContainer } from "@/components/ui";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.registerTitle,
  pageMessages.meta.pages.register,
);

export default async function RegisterPage() {
  const messages = await getRequestMessages();

  return (
    <PageContainer>
      <AuthSplitCard
        title={messages.auth.registerTitle}
        intro={messages.auth.registerIntro}
        sideTitle={messages.auth.sideTitle}
        sidePoints={messages.auth.sidePoints}
      >
        <RegisterForm />
      </AuthSplitCard>
    </PageContainer>
  );
}
