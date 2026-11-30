import type { ReactNode } from "react";

export type BadgeGlyphKind =
  | "shield"
  | "lock"
  | "magnifier"
  | "terminal"
  | "hook"
  | "antenna"
  | "gear"
  | "globe"
  | "file"
  | "link"
  | "eye"
  | "key"
  | "fingerprint"
  | "pipes";

export type BadgeRingTone = "accent" | "info" | "warn" | "bad";

const TONE_COLOR: Record<BadgeRingTone, string> = {
  accent: "var(--color-accent)",
  info: "var(--color-info)",
  warn: "var(--color-warn)",
  bad: "var(--color-bad)",
};

const TONE_SOFT: Record<BadgeRingTone, string> = {
  accent: "rgb(163 230 53 / 0.14)",
  info: "rgb(37 99 235 / 0.2)",
  warn: "rgb(245 184 61 / 0.16)",
  bad: "rgb(255 93 108 / 0.16)",
};

const LESSON_BADGE_MAP: Record<string, { kind: BadgeGlyphKind; tone: BadgeRingTone }> = {
  "fayl-nima": { kind: "file", tone: "info" },
  "terminal-bilan-tanishuv": { kind: "terminal", tone: "accent" },
  "internet-qanday-ishlaydi": { kind: "globe", tone: "info" },
  "havolani-oqish": { kind: "link", tone: "warn" },
  "kuchli-parol": { kind: "lock", tone: "accent" },
  "fishingni-tanish": { kind: "hook", tone: "bad" },
  "ikki-bosqichli-himoya": { kind: "key", tone: "accent" },
  "ijtimoiy-tarmoq-maxfiyligi": { kind: "eye", tone: "info" },
  "yangilanish-va-zaxira": { kind: "gear", tone: "warn" },
  "soc-nima": { kind: "shield", tone: "accent" },
  "log-oqish": { kind: "antenna", tone: "info" },
  "kodlash-va-shifrlash": { kind: "lock", tone: "warn" },
  "xesh-nima": { kind: "fingerprint", tone: "accent" },
  "fayllarni-qidirish": { kind: "magnifier", tone: "accent" },
  quvurlar: { kind: "pipes", tone: "info" },
  "fayl-turi": { kind: "file", tone: "warn" },
  metamalumot: { kind: "magnifier", tone: "info" },
};

const CATEGORY_BADGE_MAP: Record<string, { kind: BadgeGlyphKind; tone: BadgeRingTone }> = {
  Kriptografiya: { kind: "lock", tone: "warn" },
  Forensika: { kind: "magnifier", tone: "accent" },
  Veb: { kind: "globe", tone: "info" },
  Linux: { kind: "terminal", tone: "accent" },
  OSINT: { kind: "eye", tone: "info" },
  Tarmoq: { kind: "antenna", tone: "info" },
  Reverse: { kind: "gear", tone: "warn" },
  Fishing: { kind: "hook", tone: "bad" },
};

const FALLBACK_GLYPHS: BadgeGlyphKind[] = [
  "shield",
  "lock",
  "magnifier",
  "terminal",
  "globe",
  "antenna",
  "gear",
  "file",
];

function hashSlug(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function renderGlyph(kind: BadgeGlyphKind, color: string): ReactNode {
  const muted = "var(--color-ink-muted)";
  switch (kind) {
    case "shield":
      return (
        <>
          <path
            d="M32 15 L45 20.5 V31.5 C45 40 39.5 46.2 32 49.5 C24.5 46.2 19 40 19 31.5 V20.5 Z"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M27.2 32.2 L30.6 35.6 L37.6 28.2"
            fill="none"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "lock":
      return (
        <>
          <path
            d="M25 28 V23 C25 19.1 28.1 16 32 16 C35.9 16 39 19.1 39 23 V28"
            fill="none"
            stroke={muted}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect
            x="21"
            y="28"
            width="22"
            height="17"
            rx="3.5"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.4"
          />
          <circle cx="32" cy="35" r="2.4" fill={color} />
          <path d="M32 37.2 V40.8" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case "magnifier":
      return (
        <>
          <circle
            cx="29.5"
            cy="29.5"
            r="10.5"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.5"
          />
          <path
            d="M25.5 29.5 H33.5 M29.5 25.5 V33.5"
            stroke={muted}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M37.5 37.5 L45.5 45.5"
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      );
    case "terminal":
      return (
        <>
          <rect
            x="17"
            y="19"
            width="30"
            height="25"
            rx="4"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.3"
          />
          <path
            d="M23 27 L28.5 31.5 L23 36"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 36 H40"
            stroke={muted}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      );
    case "hook":
      return (
        <>
          <circle cx="32" cy="18.5" r="3" fill="none" stroke={muted} strokeWidth="2.2" />
          <path
            d="M32 21.5 V37 C32 41.4 28.6 45 24.5 45 C20.6 45 18 42.2 18 38.4 C18 36 19.3 33.8 21.5 32.8"
            fill="none"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M21.5 32.8 L19.5 36.8 M38 27 L44 31 L38 35"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "antenna":
      return (
        <>
          <circle cx="32" cy="28" r="3" fill={color} />
          <path
            d="M25.5 22.5 C22.5 25.5 22.5 30.5 25.5 33.5 M38.5 22.5 C41.5 25.5 41.5 30.5 38.5 33.5"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M20.5 18.5 C16 23.5 16 32.5 20.5 37.5 M43.5 18.5 C48 23.5 48 32.5 43.5 37.5"
            fill="none"
            stroke={muted}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M32 31 V46 M26.5 46 H37.5"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      );
    case "gear":
      return (
        <>
          <circle
            cx="32"
            cy="32"
            r="10.5"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.5"
            strokeDasharray="4.5 3.7"
          />
          <circle cx="32" cy="32" r="5" fill="none" stroke={color} strokeWidth="2.4" />
          <circle cx="32" cy="32" r="1.8" fill={muted} />
        </>
      );
    case "globe":
      return (
        <>
          <circle
            cx="32"
            cy="32"
            r="13.5"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.4"
          />
          <ellipse cx="32" cy="32" rx="6.2" ry="13.5" fill="none" stroke={muted} strokeWidth="1.9" />
          <path d="M19 32 H45 M21.5 25.5 H42.5 M21.5 38.5 H42.5" stroke={muted} strokeWidth="1.7" />
        </>
      );
    case "file":
      return (
        <>
          <path
            d="M22 17 H35 L42 24 V46 H22 Z"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M35 17 V24 H42" fill="none" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M26 31 H38 M26 36.5 H38 M26 42 H33" stroke={muted} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "link":
      return (
        <>
          <rect
            x="17.5"
            y="26.5"
            width="15"
            height="11"
            rx="5.5"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          <rect
            x="31.5"
            y="26.5"
            width="15"
            height="11"
            rx="5.5"
            fill="none"
            stroke={muted}
            strokeWidth="2.5"
          />
          <path d="M27.5 32 H36.5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case "eye":
      return (
        <>
          <path
            d="M16.5 32 C20.5 24.5 26 21.5 32 21.5 C38 21.5 43.5 24.5 47.5 32 C43.5 39.5 38 42.5 32 42.5 C26 42.5 20.5 39.5 16.5 32 Z"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="none" stroke={muted} strokeWidth="2.2" />
          <circle cx="32" cy="32" r="2.2" fill={color} />
        </>
      );
    case "key":
      return (
        <>
          <circle
            cx="25"
            cy="32"
            r="6.5"
            fill="var(--color-header)"
            stroke={color}
            strokeWidth="2.5"
          />
          <path
            d="M31.5 32 H46 M41 32 V37.5 M45.5 32 V36"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="32" r="1.8" fill={muted} />
        </>
      );
    case "fingerprint":
      return (
        <>
          <path
            d="M23 38 C21.5 34.5 21.5 29.5 23.5 26 C25.5 22.2 28.7 20.5 32 20.5 C36.8 20.5 41 24.4 41.5 29.5 C42 33.8 40.8 38.5 39 42"
            fill="none"
            stroke={muted}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M27.2 42.5 C25.5 38.2 25.4 32 27.2 28.5 C28.5 26 30.2 25 32 25 C35 25 37.2 27.6 37.2 31.2 C37.2 35.4 36 39.5 34.2 43.2"
            fill="none"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M31.8 30.2 C31.8 34.5 31 39 29.5 43.5"
            fill="none"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      );
    case "pipes":
      return (
        <>
          <path
            d="M17 24 H30 C32.8 24 34 25.5 34 28 V36 C34 38.5 35.5 40 38 40 H47"
            fill="none"
            stroke={color}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <rect x="20" y="20.5" width="4" height="7" rx="1" fill={muted} />
          <rect x="40" y="36.5" width="4" height="7" rx="1" fill={muted} />
          <circle cx="34" cy="32" r="3" fill="var(--color-header)" stroke={color} strokeWidth="2.2" />
        </>
      );
  }
}

export interface TopicBadgeProps {
  kind: BadgeGlyphKind;
  tone?: BadgeRingTone;
  /** Progress from 0 to 100 shown on the outer ring. Omit for full neutral/tinted ring. */
  progress?: number;
  size?: number;
}

/**
 * Round flat SVG icon badge with an optional progress ring.
 * Deterministic and purely decorative (aria-hidden).
 */
export function TopicBadge({
  kind,
  tone = "accent",
  progress,
  size = 48,
}: TopicBadgeProps) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const hasProgress = typeof progress === "number";
  const clamped = hasProgress ? Math.max(0, Math.min(100, progress)) : 0;
  const effectiveTone: BadgeRingTone = hasProgress && clamped >= 100 ? "accent" : tone;
  const ringColor = TONE_COLOR[effectiveTone];
  const innerTint = TONE_SOFT[effectiveTone];
  const dashOffset = circumference * (1 - clamped / 100);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Inner coin fill */}
      <circle cx="32" cy="32" r="24" fill="var(--color-deep)" />
      <circle cx="32" cy="32" r="24" fill={innerTint} />

      {/* Outer ring track */}
      <circle
        cx="32"
        cy="32"
        r={radius}
        stroke={hasProgress ? "var(--color-line-strong)" : ringColor}
        strokeOpacity={hasProgress ? 0.85 : 0.45}
        strokeWidth="3.5"
      />

      {/* Progress arc */}
      {hasProgress && clamped > 0 ? (
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke={ringColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 32 32)"
        />
      ) : null}

      {/* Flat geometric icon */}
      {renderGlyph(kind, ringColor)}
    </svg>
  );
}

export function getLessonBadgeSpec(slug: string): { kind: BadgeGlyphKind; tone: BadgeRingTone } {
  const found = LESSON_BADGE_MAP[slug];
  if (found) return found;
  const idx = hashSlug(slug);
  const tones: BadgeRingTone[] = ["accent", "info", "warn"];
  return {
    kind: FALLBACK_GLYPHS[idx % FALLBACK_GLYPHS.length] ?? "shield",
    tone: tones[idx % tones.length] ?? "accent",
  };
}

export function getCategoryBadgeSpec(category: string): { kind: BadgeGlyphKind; tone: BadgeRingTone } {
  const found = CATEGORY_BADGE_MAP[category];
  if (found) return found;
  const idx = hashSlug(category);
  return {
    kind: FALLBACK_GLYPHS[idx % FALLBACK_GLYPHS.length] ?? "shield",
    tone: "accent",
  };
}

export function LessonBadge({
  slug,
  progress,
  size = 48,
}: {
  slug: string;
  progress?: number;
  size?: number;
}) {
  const spec = getLessonBadgeSpec(slug);
  return <TopicBadge kind={spec.kind} tone={spec.tone} progress={progress} size={size} />;
}

export function CategoryBadge({
  category,
  progress,
  size = 48,
}: {
  category: string;
  progress?: number;
  size?: number;
}) {
  const spec = getCategoryBadgeSpec(category);
  return <TopicBadge kind={spec.kind} tone={spec.tone} progress={progress} size={size} />;
}
