"use client";

import { useMessages } from "@/locales/client";

import {
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Flame,
  LogOut,
  Menu,
  Search,
  Tent,
  User,
  X,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { Badge } from "./Badge";
import {
  SearchDialog,
  type SearchDialogItem,
  type SearchDialogLabels,
} from "./SearchDialog";

export interface HeaderNavItem {
  href: string;
  label: string;
  icon?: ReactNode;
}

export interface HeaderDropdownItem {
  href: string;
  label: string;
  description: string;
  icon?: ReactNode;
}

export interface HeaderDropdown {
  label: string;
  icon?: ReactNode;
  items: HeaderDropdownItem[];
}

export interface HeaderProps {
  brandName: string;
  navItems: HeaderNavItem[];
  helperMenu?: HeaderDropdown;
  mobileTabs: HeaderNavItem[];
  menuLabel: string;
  closeLabel: string;
  searchItems?: SearchDialogItem[];
  searchLabels?: SearchDialogLabels;
  actions?: ReactNode;
  mobileActions?: ReactNode;
  /** EN / UZ switch, shown on desktop and phone. */
  languageSwitch?: ReactNode;
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function StackedWordmark({ name }: { name: string }) {
  const match = name.match(/^(.*?)([A-Z][a-z]+)$/);
  if (!match || !match[1]) {
    return (
      <span className="font-display text-base font-bold leading-none tracking-tight text-ink">
        {name}
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="flex flex-col leading-none">
      <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-ink">
        {match[1]}
      </span>
      <span className="font-display text-[14px] font-bold uppercase tracking-[0.06em] text-accent">
        {match[2]}
      </span>
    </span>
  );
}

function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getFocusableMenuItems(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>('[role="menuitem"]'));
}

function DropdownMenu({
  label,
  align = "left",
  panelWidthClass = "w-72",
  triggerClassName,
  triggerAriaLabel,
  renderTriggerContent,
  renderItems,
}: {
  label: string;
  align?: "left" | "right";
  panelWidthClass?: string;
  triggerClassName: (open: boolean) => string;
  triggerAriaLabel?: string;
  renderTriggerContent: (open: boolean) => ReactNode;
  renderItems: (close: () => void) => ReactNode;
}) {
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function focusItem(index: number) {
    requestAnimationFrame(() => {
      const items = getFocusableMenuItems(menuRef.current);
      if (items.length === 0) return;
      const target = items[((index % items.length) + items.length) % items.length];
      target?.focus();
    });
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      focusItem(0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      focusItem(-1);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = getFocusableMenuItems(menuRef.current);
    const activeIndex = items.findIndex((el) => el === document.activeElement);

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (items.length > 0) {
        items[(activeIndex + 1) % items.length]?.focus();
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (items.length > 0) {
        items[(activeIndex - 1 + items.length) % items.length]?.focus();
      }
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  function onWrapperBlur(event: FocusEvent<HTMLDivElement>) {
    if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
    }
  }

  return (
    <div ref={wrapperRef} onBlur={onWrapperBlur} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-label={triggerAriaLabel}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={onTriggerKeyDown}
        className={triggerClassName(open)}
      >
        {renderTriggerContent(open)}
      </button>

      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
          className={`animate-rise absolute top-full z-40 mt-2 rounded-lg border border-line-strong bg-card p-2 shadow-card ${panelWidthClass} ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {renderItems(() => setOpen(false))}
        </div>
      ) : null}
    </div>
  );
}

function DesktopNavContent({
  items,
  helperMenu,
  pathname,
}: {
  items: HeaderNavItem[];
  helperMenu?: HeaderDropdown;
  pathname: string | null;
}) {
  const helperActive = Boolean(
    helperMenu?.items.some((item) => isActivePath(pathname, item.href)),
  );

  return (
    <>
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex h-[68px] flex-col items-center justify-center gap-1 whitespace-nowrap px-3.5 text-xs font-semibold tracking-wide transition-opacity ${focusRing} ${
              active
                ? "text-ink opacity-100 after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:rounded-t-full after:bg-accent"
                : "text-ink opacity-50 hover:opacity-95"
            }`}
          >
            {item.icon ? (
              <span
                aria-hidden="true"
                className={active ? "text-accent" : "text-ink"}
              >
                {item.icon}
              </span>
            ) : null}
            <span>{item.label}</span>
          </Link>
        );
      })}

      {helperMenu ? (
        <DropdownMenu
          label={helperMenu.label}
          align="left"
          panelWidthClass="w-[460px]"
          triggerClassName={(open) =>
            `relative flex h-[68px] cursor-pointer flex-col items-center justify-center gap-1 whitespace-nowrap px-3.5 text-xs font-semibold tracking-wide transition-opacity ${focusRing} ${
              helperActive || open
                ? "text-ink opacity-100"
                : "text-ink opacity-50 hover:opacity-95"
            } ${
              helperActive
                ? "after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:rounded-t-full after:bg-accent"
                : ""
            }`
          }
          renderTriggerContent={(open) => (
            <>
              <span
                aria-hidden="true"
                className={helperActive || open ? "text-accent" : "text-ink"}
              >
                {helperMenu.icon}
              </span>
              <span className="inline-flex items-center gap-0.5">
                <span>{helperMenu.label}</span>
                <ChevronDown
                  size={12}
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
                />
              </span>
            </>
          )}
          renderItems={(close) => (
            <div className="grid grid-cols-2 gap-1.5">
              {helperMenu.items.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                    className={`flex min-h-14 items-start gap-3 rounded-[6px] p-2.5 transition-colors ${focusRing} ${
                      active
                        ? "bg-accent-soft text-accent"
                        : "text-ink hover:bg-card-hover"
                    }`}
                  >
                    {item.icon ? (
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-line bg-deep ${
                          active ? "text-accent border-accent/40" : "text-accent"
                        }`}
                      >
                        {item.icon}
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-5 text-ink">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-4 text-ink-muted">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        />
      ) : null}
    </>
  );
}

function ActiveDesktopNav(props: {
  items: HeaderNavItem[];
  helperMenu?: HeaderDropdown;
}) {
  const pathname = usePathname();
  return <DesktopNavContent {...props} pathname={pathname} />;
}

function MobileBottomTabsContent({
  items,
  pathname,
}: {
  items: HeaderNavItem[];
  pathname: string | null;
}) {
  return (
    <div
      className={`mx-auto grid max-w-lg ${
        items.length >= 5 ? "grid-cols-5" : "grid-cols-4"
      }`}
    >
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold leading-none transition-opacity ${focusRing} ${
              active
                ? "text-ink opacity-100 before:absolute before:inset-x-4 before:top-0 before:h-[3px] before:rounded-b-full before:bg-accent"
                : "text-ink opacity-55 hover:opacity-95"
            }`}
          >
            <span aria-hidden="true" className={active ? "text-accent" : "text-ink"}>
              {item.icon}
            </span>
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

function ActiveMobileBottomTabs({ items }: { items: HeaderNavItem[] }) {
  const pathname = usePathname();
  return <MobileBottomTabsContent items={items} pathname={pathname} />;
}

function MobileDrawerHelperLinks({
  helperMenu,
  pathname,
  onNavigate,
}: {
  helperMenu: HeaderDropdown;
  pathname: string | null;
  onNavigate: () => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="px-2 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
        {helperMenu.label}
      </span>
      {helperMenu.items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={`flex min-h-12 items-start gap-3 rounded-[6px] px-3 py-2.5 transition-colors ${focusRing} ${
              active ? "bg-accent-soft text-accent" : "text-ink hover:bg-card"
            }`}
          >
            {item.icon ? (
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-line bg-deep ${
                  active ? "text-accent border-accent/40" : "text-accent"
                }`}
              >
                {item.icon}
              </span>
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold leading-5 text-ink">
                {item.label}
              </span>
              <span className="mt-0.5 block text-xs leading-4 text-ink-muted">
                {item.description}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

function ActiveMobileDrawerHelperLinks(props: {
  helperMenu: HeaderDropdown;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  return <MobileDrawerHelperLinks {...props} pathname={pathname} />;
}

/** Streak flame + XP pill shown on the right side of the header for signed-in users. */
export function HeaderStreakXp({
  streak,
  streakLabel,
  xp,
}: {
  streak: number;
  streakLabel: string;
  xp: number;
}) {
  return (
    <div className="inline-flex items-center gap-2">
      <span
        aria-label={`${streak} ${streakLabel}`}
        title={`${streak} ${streakLabel}`}
        className="inline-flex min-h-8 items-center gap-1 rounded-[4px] border border-line bg-deep/80 px-2 py-0.5 font-mono text-xs font-semibold text-ink"
      >
        <Flame
          size={14}
          aria-hidden="true"
          className={streak > 0 ? "text-warn" : "text-ink-subtle"}
        />
        <span className="tabular-nums">{streak}</span>
      </span>
      <Badge tone="accent">{xp} XP</Badge>
    </div>
  );
}

/** Round avatar button with accessible dropdown menu (Profil, Chiqish). */
export function HeaderUserMenu({
  username,
  profileHref,
  profileLabel,
  logoutLabel,
  onLogout,
  loggingOut = false,
}: {
  username: string;
  profileHref: string;
  profileLabel: string;
  logoutLabel: string;
  onLogout: () => void;
  loggingOut?: boolean;
}) {
  return (
    <DropdownMenu
      label={username}
      align="right"
      panelWidthClass="w-52"
      triggerAriaLabel={username}
      triggerClassName={() =>
        `inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-line-strong bg-deep text-ink transition-colors hover:border-accent ${focusRing}`
      }
      renderTriggerContent={() => <Avatar username={username} size={32} round />}
      renderItems={(close) => (
        <>
          <div className="truncate border-b border-line px-3 py-2 font-mono text-xs font-semibold text-ink-muted">
            {username}
          </div>
          <Link
            href={profileHref}
            role="menuitem"
            onClick={close}
            className={`mt-1 flex min-h-10 items-center gap-2.5 rounded-[5px] px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-card-hover ${focusRing}`}
          >
            <User size={16} aria-hidden="true" className="text-ink-muted" />
            <span>{profileLabel}</span>
          </Link>
          <button
            type="button"
            role="menuitem"
            disabled={loggingOut}
            onClick={() => {
              close();
              onLogout();
            }}
            className={`flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-[5px] px-3 py-2 text-left text-sm font-semibold text-ink transition-colors hover:bg-card-hover disabled:opacity-50 ${focusRing}`}
          >
            <LogOut size={16} aria-hidden="true" className="text-ink-muted" />
            <span>{logoutLabel}</span>
          </button>
        </>
      )}
    />
  );
}

export function Header({
  brandName,
  navItems,
  helperMenu,
  mobileTabs,
  menuLabel,
  closeLabel,
  searchItems = [],
  searchLabels,
  actions,
  mobileActions,
  languageSwitch,
}: HeaderProps) {
  const uiText = useMessages().ui;
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const hasSearch = Boolean(searchLabels && searchItems.length > 0);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!hasSearch) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasSearch]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-header">
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-5">
            <Link
              href="/"
              aria-label={brandName}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-[5px] px-1 ${focusRing}`}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-line-strong bg-deep text-accent">
                <Tent size={20} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <StackedWordmark name={brandName} />
            </Link>

            <nav aria-label={uiText.mainNav} className="hidden items-center gap-0.5 lg:flex">
              <Suspense
                fallback={
                  <DesktopNavContent
                    items={navItems}
                    helperMenu={helperMenu}
                    pathname={null}
                  />
                }
              >
                <ActiveDesktopNav items={navItems} helperMenu={helperMenu} />
              </Suspense>
            </nav>
          </div>

          {/* Desktop right controls: search + user/guest actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            {hasSearch && searchLabels ? (
              <button
                type="button"
                aria-label={searchLabels.buttonLabel}
                onClick={() => setSearchOpen(true)}
                className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-[5px] border border-line-strong bg-deep/75 px-3 text-sm text-ink-muted transition-colors hover:border-ink-subtle hover:text-ink ${focusRing}`}
              >
                <Search size={16} aria-hidden="true" />
                <kbd className="hidden rounded-[3px] border border-line bg-card px-1.5 py-0.5 font-mono text-[11px] text-ink-subtle xl:inline-block">
                  Ctrl K
                </kbd>
              </button>
            ) : null}
            {languageSwitch}
            {actions}
          </div>

          {/* Phone right controls: search + menu */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            {languageSwitch}
            {hasSearch && searchLabels ? (
              <button
                type="button"
                aria-label={searchLabels.buttonLabel}
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
                className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[5px] border border-line-strong bg-deep/60 text-ink hover:bg-card ${focusRing}`}
              >
                <Search size={19} aria-hidden="true" />
              </button>
            ) : null}

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? closeLabel : menuLabel}
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[5px] border border-line-strong bg-deep/60 text-ink hover:bg-card ${focusRing}`}
            >
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="animate-rise max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-line bg-header px-4 pb-24 pt-3 lg:hidden">
            <nav aria-label={uiText.mainMenu} className="mb-3 grid grid-cols-2 gap-1.5 border-b border-line pb-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-11 items-center gap-2.5 rounded-[6px] border border-line bg-deep/60 px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-card ${focusRing}`}
                >
                  {item.icon ? (
                    <span aria-hidden="true" className="text-accent">
                      {item.icon}
                    </span>
                  ) : null}
                  <span className="truncate">{item.label}</span>
                </Link>
              ))}
            </nav>

            {helperMenu ? (
              <nav aria-label={helperMenu.label}>
                <Suspense
                  fallback={
                    <MobileDrawerHelperLinks
                      helperMenu={helperMenu}
                      pathname={null}
                      onNavigate={() => setMenuOpen(false)}
                    />
                  }
                >
                  <ActiveMobileDrawerHelperLinks
                    helperMenu={helperMenu}
                    onNavigate={() => setMenuOpen(false)}
                  />
                </Suspense>
              </nav>
            ) : null}

            {mobileActions ?? actions ? (
              <div
                className="mt-3 flex flex-col gap-2 border-t border-line pt-3"
                onClick={() => setMenuOpen(false)}
              >
                {mobileActions ?? actions}
              </div>
            ) : null}
          </div>
        ) : null}
      </header>

      <nav
        aria-label={uiText.mobileNav}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-header pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <Suspense
          fallback={<MobileBottomTabsContent items={mobileTabs} pathname={null} />}
        >
          <ActiveMobileBottomTabs items={mobileTabs} />
        </Suspense>
      </nav>

      {hasSearch && searchLabels ? (
        <SearchDialog
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          items={searchItems}
          labels={searchLabels}
        />
      ) : null}
    </>
  );
}
