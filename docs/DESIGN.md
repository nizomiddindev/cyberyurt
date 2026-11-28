# Design rules
Status: design system v2 "graphite + acid lime" (2026-11-28). Replaces v1 (deep blue + coral),
which the owner rejected as looking AI-made.
All visual code lives in `src/components/ui/` (tokens in `src/components/ui/theme.css`).
Pages and logic never write their own Tailwind color/spacing classes; they compose ui components.

## Direction
- Speak the language of cyber-learning platforms (TryHackMe, HTB Academy: dark + one bright
  green) without copying them: graphite with a faint green tint (not navy), acid lime accent
  `#C6F432` (THM uses #A3EA2A, HTB #9FEF00).
- Personality comes from typography and structure, not decoration: Unbounded for display
  headings, Onest for text, JetBrains Mono for terminal, labels and numbers.
- Things that made v1 look AI-made and are now banned: icons inside tinted rounded squares,
  everything as floating rounded-2xl cards, hover lift on every element, soft pastel fills.

## Tokens (use these names, never raw hex in components)
- Surfaces: `page` (#0C0F0E), `deep` (#090B0A, inputs/terminal), `card` (#121615), `card-hover`.
- Lines: `line`, `line-strong`. Text: `ink`, `ink-muted`, `ink-subtle`.
- One accent: `accent` (#C6F432), `accent-hover`, `accent-soft`, text on it `on-accent`.
- Status: `ok` = accent family (correct, solved), `bad` (#FF5D5D, wrong answers, errors).
- Radius: controls `rounded-md` (6px), panels `rounded-lg` (8px), tags `rounded-sm`.
- Fonts: `font-display` (Unbounded) for page/lesson titles and card titles only;
  `font-sans` (Onest) everywhere else; `font-mono` (JetBrains Mono) for terminal, prompts,
  counters, task labels and section labels.

## Two modes
- Hacker mode (default, dark): home, Mashq (CTF), Reyting, Terminal, profile.
- Study mode (light, education section): `/darslar` and `/lugat`, via `<StudyTheme>` in their
  `layout.tsx`. Same components, different tokens (`.theme-study` in theme.css): warm paper
  `#F4F2EA`, ink `#171A15`, deep-green "pen" accent `#3B6E00` (text/buttons), the brand lime
  as a highlighter (`accent-soft`). Long reading on light paper is easier for students.
- The terminal is always dark (`.theme-ink` on `TerminalFrame`), like a code block in a book.

## Animated scenes (lessons)
- Lessons show the story with `::scene` blocks (chat, file, path, terminal, monitor) — see
  `docs/SCENES.md`. Every lesson opens its scenario with one.
- Scene stages are dark "device screens" (`.theme-ink`) on the paper page; controls below in
  the page theme. They autoplay once when scrolled into view, one beat at a time; the stage
  reserves its final height so the page never jumps; clicking the stage skips a beat.
- Drawn with HTML/SVG/CSS only (no image files, no animation libraries, no gradients).

## Patterns
- Lessons hub: `PathRoadmap` — big "01/02" path header with progress, lessons as stops on one
  vertical line (done = filled check, next = lime-highlighted row + "Boshlash", todo = number).
- Lists are one bordered panel with divided rows (CTF list, lessons in a path), not separate cards.
- Section labels: `SectionHeading` (mono, uppercase, hairline to the right).
- Lesson page: `LessonHeader` banner (breadcrumb, big title, progress bar + %), numbered task
  accordions (mono "Vazifa N" label, lime rail on the open one), question boxes under each task.
- Category tiles: outline icon + name only; lime top edge and corner arrow on hover.
- Primary button = lime fill; secondary = outline; ghost = text. One primary per area.

## Motion
- Allowed: `animate-rise` (things appearing), `animate-pop` (success, rewards), `animate-shake`
  (wrong answer), `animate-flash` (highlight a difference once), width/position transitions
  (progress bars, the `::steps` track), the tile top-edge reveal.
- Motion only answers something the student did or something appearing. No looping decoration.
- Under 1 second. `prefers-reduced-motion` turns it off (handled in theme.css). CSS/SVG only.

## Rules that will not change
- Minimal text everywhere (names, labels, buttons). No descriptions under titles, no
  marketing sentences, no "how it works 1-2-3" sections. Exception: lesson/docs content.
- No gradients, glassmorphism, blur/glow, emoji icons, stock or AI illustrations, lorem ipsum,
  centered hero + 3 feature cards.
- Category tiles: icon + name only.
- Mobile-first (390px), touch targets >= 44px, readable contrast.
- Lesson reading areas must be comfortable for long text (max ~68 characters per line).
- Diagrams are rendered from code (::diagram, ::steps, ::compare), never image files.
- Lesson page layout stays as SPEC: tasks (accordion) left, terminal right.
