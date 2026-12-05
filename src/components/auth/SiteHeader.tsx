import {
  BookOpen,
  BookText,
  Flag,
  Home,
  LayoutGrid,
  ShieldAlert,
  Terminal as TerminalIcon,
  TerminalSquare,
  Trophy,
  User,
  Wrench,
} from "lucide-react";
import {
  Header,
  HeaderStreakXp,
  LinkButton,
  Stack,
  type HeaderDropdown,
  type HeaderNavItem,
  type SearchDialogLabels,
} from "@/components/ui";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { UserMenu } from "@/components/auth/UserMenu";
import { siteConfig } from "@/config/site";
import { getCurrentViewer } from "@/lib/auth/viewer";
import { computeStreak } from "@/lib/gamification/activity";
import { getOwnActivityDays } from "@/lib/gamification/queries";
import { buildPublicSearchIndex } from "@/lib/search";
import { getToday } from "@/lib/time/today";
import type { Messages } from "@/locales";
import { getLocale, getRequestMessages } from "@/locales/server";

function getNavItems(messages: Messages, isSignedIn: boolean): HeaderNavItem[] {
  const core: HeaderNavItem[] = [
    {
      href: "/darslar",
      label: messages.nav.learn,
      icon: <BookOpen size={18} aria-hidden="true" />,
    },
    {
      href: "/mashq",
      label: messages.nav.practice,
      icon: <Flag size={18} aria-hidden="true" />,
    },
    {
      href: "/tergov",
      label: messages.nav.tergov,
      icon: <ShieldAlert size={18} aria-hidden="true" />,
    },
    {
      href: "/reyting",
      label: messages.nav.compete,
      icon: <Trophy size={18} aria-hidden="true" />,
    },
  ];
  if (isSignedIn) {
    return [
      {
        href: "/",
        label: messages.nav.home,
        icon: <Home size={18} aria-hidden="true" />,
      },
      ...core,
    ];
  }
  return core;
}

function getHelperMenu(messages: Messages): HeaderDropdown {
  return {
    label: messages.nav.helpers,
    icon: <LayoutGrid size={18} aria-hidden="true" />,
    items: [
      {
        href: "/terminal",
        label: messages.nav.terminal,
        description: messages.nav.helperDesc.terminal,
        icon: <TerminalIcon size={16} aria-hidden="true" />,
      },
      {
        href: "/buyruqlar",
        label: messages.nav.commands,
        description: messages.nav.helperDesc.commands,
        icon: <TerminalSquare size={16} aria-hidden="true" />,
      },
      {
        href: "/asboblar",
        label: messages.nav.tools,
        description: messages.nav.helperDesc.tools,
        icon: <Wrench size={16} aria-hidden="true" />,
      },
      {
        href: "/lugat",
        label: messages.nav.glossary,
        description: messages.nav.helperDesc.glossary,
        icon: <BookText size={16} aria-hidden="true" />,
      },
    ],
  };
}

function getMobileTabs(messages: Messages): HeaderNavItem[] {
  return [
    {
      href: "/",
      label: messages.nav.home,
      icon: <Home size={19} aria-hidden="true" />,
    },
    {
      href: "/darslar",
      label: messages.nav.learn,
      icon: <BookOpen size={19} aria-hidden="true" />,
    },
    {
      href: "/mashq",
      label: messages.nav.practice,
      icon: <Flag size={19} aria-hidden="true" />,
    },
    {
      href: "/tergov",
      label: messages.nav.tergov,
      icon: <ShieldAlert size={19} aria-hidden="true" />,
    },
    {
      href: "/reyting",
      label: messages.nav.compete,
      icon: <Trophy size={19} aria-hidden="true" />,
    },
  ];
}

function getSearchLabels(messages: Messages): SearchDialogLabels {
  return {
    buttonLabel: messages.nav.search,
    title: messages.nav.search,
    placeholder: messages.nav.searchPlaceholder,
    empty: messages.nav.searchEmpty,
    close: messages.ui.close,
    kinds: messages.nav.searchKinds,
  };
}

export function SiteHeaderFallback({ messages }: { messages: Messages }) {
  return (
    <Header
      brandName={siteConfig.siteName}
      navItems={getNavItems(messages, false)}
      helperMenu={getHelperMenu(messages)}
      mobileTabs={getMobileTabs(messages)}
      menuLabel={messages.nav.menu}
      closeLabel={messages.ui.close}
      languageSwitch={<LanguageToggle />}
    />
  );
}

export async function SiteHeader() {
  const messages = await getRequestMessages();
  const viewer = await getCurrentViewer();
  const signedIn = !viewer.isGuest;
  const searchItems = buildPublicSearchIndex(await getLocale());

  let streak = 0;
  if (signedIn && viewer.userId) {
    const [days, today] = await Promise.all([
      getOwnActivityDays(viewer.userId),
      getToday(),
    ]);
    streak = computeStreak(days, today).current;
  }

  const profileHref = viewer.needsProfileSetup
    ? "/profil-sozlash"
    : `/profil/${encodeURIComponent(viewer.username)}`;

  const desktopActions = viewer.isGuest ? (
    <Stack direction="row" gap="sm">
      <LinkButton href="/kirish" variant="secondary">
        {messages.nav.login}
      </LinkButton>
      <LinkButton href="/royxat" variant="primary">
        {messages.nav.joinFree}
      </LinkButton>
    </Stack>
  ) : (
    <Stack direction="row" gap="sm">
      <HeaderStreakXp
        streak={streak}
        streakLabel={messages.home.streakLabel}
        xp={viewer.xp}
      />
      <UserMenu username={viewer.username} profileHref={profileHref} />
    </Stack>
  );

  const mobileActions = viewer.isGuest ? (
    <Stack direction="row" gap="sm">
      <LinkButton href="/kirish" variant="secondary">
        {messages.nav.login}
      </LinkButton>
      <LinkButton href="/royxat" variant="primary">
        {messages.nav.joinFree}
      </LinkButton>
    </Stack>
  ) : (
    <Stack gap="sm">
      <HeaderStreakXp
        streak={streak}
        streakLabel={messages.home.streakLabel}
        xp={viewer.xp}
      />
      <Stack direction="row" gap="sm">
        <LinkButton href={profileHref} variant="secondary">
          <User size={16} aria-hidden="true" />
          <span>{messages.nav.profile}</span>
        </LinkButton>
        <LogoutButton />
      </Stack>
    </Stack>
  );

  return (
    <Header
      brandName={siteConfig.siteName}
      navItems={getNavItems(messages, signedIn)}
      helperMenu={getHelperMenu(messages)}
      mobileTabs={getMobileTabs(messages)}
      menuLabel={messages.nav.menu}
      closeLabel={messages.ui.close}
      languageSwitch={<LanguageToggle />}
      searchItems={searchItems}
      searchLabels={getSearchLabels(messages)}
      actions={desktopActions}
      mobileActions={mobileActions}
    />
  );
}
