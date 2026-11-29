"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeaderUserMenu } from "@/components/ui";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { getMessages } from "@/locales";

export function UserMenu({
  username,
  profileHref,
}: {
  username: string;
  profileHref: string;
}) {
  const router = useRouter();
  const messages = getMessages();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    setLoggingOut(true);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
    setLoggingOut(false);
  }

  return (
    <HeaderUserMenu
      username={username}
      profileHref={profileHref}
      profileLabel={messages.nav.profile}
      logoutLabel={messages.nav.logout}
      onLogout={handleLogout}
      loggingOut={loggingOut}
    />
  );
}
