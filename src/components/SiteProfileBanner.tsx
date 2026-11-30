import { ProfileSetupBanner } from "@/components/ui";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { getMessages } from "@/locales";

export async function SiteProfileBanner() {
  const viewer = await getCurrentViewer();
  if (viewer.isGuest || !viewer.needsProfileSetup) {
    return null;
  }

  const messages = getMessages();
  return (
    <ProfileSetupBanner
      text={messages.auth.profileBannerText}
      actionLabel={messages.home.completeProfile}
      href="/profil-sozlash"
    />
  );
}
