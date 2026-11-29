import type { Metadata } from "next";
import { PageContainer } from "@/components/ui";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const pageMessages = getMessages();
export const metadata: Metadata = createPageMetadata(
  pageMessages.auth.registerTitle,
  pageMessages.meta.pages.register,
);

export default function RegisterPage() {
  return (
    <PageContainer narrow>
      <RegisterForm />
    </PageContainer>
  );
}
