import { ProfileSetupBanner } from "@/components/ui";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getRequestMessages } from "@/locales/server";

export async function SiteProfileBanner() {
  const viewer = await getCurrentViewer();
  if (viewer.isGuest || !viewer.needsProfileSetup) {
    return null;
  }

  const messages = await getRequestMessages();
  return (
    <ProfileSetupBanner
      text={messages.auth.profileBannerText}
      actionLabel={messages.home.completeProfile}
      href="/profil-sozlash"
    />
  );
}
