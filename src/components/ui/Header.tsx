"use client";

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
import { ChevronDown, Flame, LogOut, Menu, Tent, User, X } from "lucide-react";
import { Avatar } from "./Avatar";
import { Badge } from "./Badge";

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
  items: HeaderDropdownItem[];
}

export interface HeaderProps {
  brandName: string;
  navItems: HeaderNavItem[];
  helperMenu?: HeaderDropdown;
  mobileTabs: HeaderNavItem[];
  menuLabel: string;
  closeLabel: string;
  actions?: ReactNode;
  mobileActions?: ReactNode;
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Wordmark({ name }: { name: string }) {
  const match = name.match(/^(.*?)([A-Z][a-z]+)$/);
  if (!match || !match[1]) return <span>{name}</span>;
  return (
    <span aria-hidden="true">
      {match[1]}
      <span className="text-accent">{match[2]}</span>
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
          className={`animate-rise absolute top-full z-40 mt-2 rounded-lg border border-line bg-card p-1.5 shadow-lg ${panelWidthClass} ${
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
            className={`relative inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${focusRing} ${
              active
                ? "text-ink after:absolute after:inset-x-3 after:-bottom-2 after:h-0.5 after:rounded-full after:bg-accent"
                : "text-ink-muted hover:bg-card hover:text-ink"
            }`}
          >
            <span>{item.label}</span>
          </Link>
        );
      })}

      {helperMenu ? (
        <DropdownMenu
          label={helperMenu.label}
          align="left"
          panelWidthClass="w-72"
          triggerClassName={(open) =>
            `relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${focusRing} ${
              helperActive || open
                ? "text-ink"
                : "text-ink-muted hover:bg-card hover:text-ink"
            } ${
              helperActive
                ? "after:absolute after:inset-x-3 after:-bottom-2 after:h-0.5 after:rounded-full after:bg-accent"
                : ""
            }`
          }
          renderTriggerContent={(open) => (
            <>
              <span>{helperMenu.label}</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
              />
            </>
          )}
          renderItems={(close) =>
            helperMenu.items.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  aria-current={active ? "page" : undefined}
                  onClick={close}
                  className={`flex min-h-11 items-start gap-3 rounded-md px-3 py-2.5 transition-colors ${focusRing} ${
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-ink hover:bg-card-hover"
                  }`}
                >
                  {item.icon ? (
                    <span
                      className={`mt-0.5 shrink-0 ${
                        active ? "text-accent" : "text-ink-muted"
                      }`}
                    >
                      {item.icon}
                    </span>
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-5">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-4 text-ink-muted">
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })
          }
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
    <div className="mx-auto grid max-w-lg grid-cols-4">
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium leading-none transition-colors ${focusRing} ${
              active
                ? "text-accent before:absolute before:inset-x-4 before:top-0 before:h-0.5 before:rounded-b-full before:bg-accent"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span aria-hidden="true">{item.icon}</span>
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
    <div className="flex flex-col gap-1">
      <span className="px-3 pb-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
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
            className={`flex min-h-11 items-start gap-3 rounded-md px-3 py-2.5 transition-colors ${focusRing} ${
              active ? "bg-accent-soft text-accent" : "text-ink hover:bg-card"
            }`}
          >
            {item.icon ? (
              <span
                className={`mt-0.5 shrink-0 ${
                  active ? "text-accent" : "text-ink-muted"
                }`}
              >
                {item.icon}
              </span>
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium leading-5">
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
        className="inline-flex min-h-8 items-center gap-1 rounded-sm border border-line bg-card px-2 py-0.5 font-mono text-xs font-medium text-ink"
      >
        <Flame
          size={14}
          aria-hidden="true"
          className={streak > 0 ? "text-accent" : "text-ink-subtle"}
        />
        <span className="tabular-nums">{streak}</span>
      </span>
      <Badge tone="accent">{xp} XP</Badge>
    </div>
  );
}

/** Avatar button with accessible dropdown menu (Profil, Chiqish). */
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
      panelWidthClass="w-48"
      triggerAriaLabel={username}
      triggerClassName={() =>
        `inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-card px-2 py-1 text-ink transition-colors hover:border-line-strong hover:bg-card-hover ${focusRing}`
      }
      renderTriggerContent={(open) => (
        <>
          <Avatar username={username} size={28} />
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={`text-ink-muted transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
          />
        </>
      )}
      renderItems={(close) => (
        <>
          <div className="truncate border-b border-line px-3 py-2 font-mono text-xs text-ink-muted">
            {username}
          </div>
          <Link
            href={profileHref}
            role="menuitem"
            onClick={close}
            className={`mt-1 flex min-h-11 items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-card-hover ${focusRing}`}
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
            className={`flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium text-ink transition-colors hover:bg-card-hover disabled:opacity-50 ${focusRing}`}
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
  actions,
  mobileActions,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-page">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <div className="flex min-w-0 items-center gap-4">
            <Link
              href="/"
              aria-label={brandName}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md font-display text-[15px] font-bold tracking-tight text-ink ${focusRing}`}
            >
              <Tent
                size={20}
                strokeWidth={2.25}
                aria-hidden="true"
                className="text-accent"
              />
              <Wordmark name={brandName} />
            </Link>

            <nav aria-label="Asosiy" className="hidden items-center gap-1 lg:flex">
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

          <div className="hidden shrink-0 items-center gap-2 lg:flex">{actions}</div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? closeLabel : menuLabel}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-line text-ink hover:bg-card lg:hidden ${focusRing}`}
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>

        {menuOpen ? (
          <div className="animate-rise max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-page px-4 pb-24 pt-3 lg:hidden">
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
        aria-label="Mobil navigatsiya"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-page pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <Suspense
          fallback={<MobileBottomTabsContent items={mobileTabs} pathname={null} />}
        >
          <ActiveMobileBottomTabs items={mobileTabs} />
        </Suspense>
      </nav>
    </>
  );
}
