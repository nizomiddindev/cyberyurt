# Design rules (v3)
Status: design system v3 — dark navy + bright lime + cobalt secondary action (2026-11-30).
Replaces v2 (graphite + light study mode). The light study theme has been removed everywhere;
lessons, glossary, and practice all share one dark design system.
All visual code lives in `src/components/ui/` (tokens in `src/components/ui/theme.css`,
illustrations in `src/components/ui/art/`). Pages compose UI components rather than writing
raw Tailwind color classes.

## Direction
- TryHackMe-class visual density, card shapes, hierarchy, and action placement, while keeping
  CyberYurt's own identity: tent mark, stacked wordmark, Uzbek Latin copy, and character-free
  code-drawn SVG illustrations (mountains, yurt geometry, shields, network lines).
- Never copy external logos, names, mascots, images, icons, or room names.
- Soft elevation shadows (`shadow-card`) on raised cards and small rounded-square icon tiles
  are part of the v3 system. No glowing text, no emoji icons.

## Tokens (`src/components/ui/theme.css`)
- Surfaces: `page` (`#141B2A`), `header` (`#202B41`), `card` (`#1B2437`),
  `card-hover` (`#222D44`), `deep` (`#101623`), `terminal` (`#090D14`, near black).
- Borders: `line` (`#2B3750`), `line-strong` (`#3A4864`).
- Text (all verified >= 4.5:1 across surfaces): `ink` (`#F9F9FB`), `ink-muted` (`#B8C0D0`),
  `ink-subtle` (`#8A95AC`).
- Actions:
  - Primary: `accent` (`#A3E635`), `accent-hover` (`#B6F04F`), `on-accent` (`#141B2A`).
  - Secondary action (`info`): `#2563EB`, `info-hover` (`#1D4ED8`), `on-info` (`#FFFFFF`).
- Status: `ok` (`#A3E635`), `warn` (`#F5B83D`), `bad` (`#FF5D6C`).

## Typography & Geometry
- Fonts (`next/font/google`):
  - Headings (`font-display`): **Ubuntu** (500, 700)
  - Body (`font-sans`): **Source Sans 3** (400, 600)
  - Code / terminal / counters (`font-mono`): **JetBrains Mono**
- Scale: base text `16px`, `h1` `32–40px`, `h2` `20–24px`, reading prose `max-w-[72ch]`.
- Radii: buttons/inputs `5px` (`rounded-[5px]`), cards `8px` (`rounded-lg`), tags `4px` (`rounded-[4px]`).
- Controls: buttons visually `36px` high on desktop (`sm:min-h-9`) and `>= 44px` (`min-h-11`)
  touch targets on phones (`390px`).

## Code-Drawn Illustrations (`src/components/ui/art/`)
- Flat 2–3 tone SVGs using CSS token variables, deterministic, `aria-hidden="true"`, character-free:
  - `LessonBadge` / `CategoryBadge` / `TopicBadge`: round badge emblem per lesson and challenge
    category inside a colored progress ring.
  - `BannerArt` / `CategoryCardArt`: wide geometric mountain/yurt + network-line banners for
    Hero, learning paths (`0-daraja`, `kiberxavfsizlik-asoslari`), Learn hub, Mashq, Qopqon,
    Dashboard greeting, Auth split panel, and vertical challenge cards.

## Page Patterns
- **Header (`68px`, `bg-header`, `max-w-[1280px]`)**: tent icon + stacked wordmark; desktop nav
  items with icon above label (`opacity-50` inactive, white label + green icon active);
  two-column `Yordamchi` dropdown; global `Ctrl+K` `SearchDialog` (safe client index over
  lessons, challenges, and terms — never hints, flags, or answers); streak + XP + round avatar
  menu (guests: `"Kirish"` outline + `"Bepul qo‘shilish"` green); phone header with logo, search,
  menu + restyled bottom tab bar.
- **Guest Home**: split hero (headline + sentence + green/outline CTAs left; animated terminal
  story in a raised window over banner art right), 4 real-number stat strip, 3 `"Qanday o‘rganasiz"`
  art cards, wide path cards, FAQ accordion, final CTA band.
- **Signed-in Dashboard**: two columns on `>= 1024px` (`62%` main / `38%` side). Main: slim
  greeting banner, tabbed `"O‘qishim"` (`Joriy` / `Yaqinda`) card with path progress + next 4
  lessons (round badge progress rings + connector line), `"Siz uchun masalalar"` row of 3 cards.
  Side: weekly mission card (7 day circles, streak, `"3 ta masala yeching"` from own solves),
  daily challenge, Bellashuv mini list.
- **Learn (`/darslar`, `/darslar/yol/[id]`)**: art page banner with real stats, wide path cards;
  path detail with art banner, 4-stat bar, green start/continue CTA, `"Nimani o‘rganasiz"`
  checklist, and numbered expandable module cards with lesson progress badges and recap rows.
- **Lesson Room (`/darslar/[slug]`)**: room banner (breadcrumb, badge, tags, terminal toggle,
  full-width progress bar + `%`), numbered task accordions (`1-vazifa Senariy`, ...; `?qadam=`
  opens a task; completing collapses with green check and opens/scrolls to next), `"Savollarga
  javob bering"` block with inline `"Tekshirish"` / green `"To‘g‘ri javob"` button state,
  `"Tushunmadim"` toggle, resizable right split terminal (saved in `localStorage`, keeps session),
  completion summary card.
- **Mashq (`/mashq`, `/mashq/[slug]`)**: art banner, wide raised `"Siz uchun"` card, keyboard-
  scrollable horizontal shelves of vertical cards, wide Qopqon card, search + filter card grid.
  Challenge room mirrors the lesson room banner, inline `"Bayroq"` submit row, accordion hints
  with copyable `CommandBlock`, resizable terminal split, and takeaway card.
- **Bellashuv, Profile, Auth, Helpers, Footer**: league-style leaderboard header, raised podium,
  zebra-striped table; profile banner hero, round avatar, stat tiles, badge tiles, challenge map,
  own-only activity heatmap; split auth cards (Google button first, form left, art + 3 facts
  right); 4-column footer.

## Rules That Stay Constant
- Uzbek Latin (`‘` U+2018 in `o‘`/`g‘`, tutuq `'`). Short concrete copy; no invented numbers,
  no lorem, no "coming soon".
- Zero sideways scroll across `390 / 768 / 1024 / 1440`; visible focus rings; `prefers-reduced-motion`
  respected globally.
- Security & privacy unchanged: minors' data stays private, plaintext flags never enter git/client.
