# Handoff

## Latest session (2026-12-05, Claude Code): EN / UZ button
Owner asked for a quick EN button with an English translation of the site.

**Done:** every interface string has an English version (`src/locales/en.json`, same keys as `uz.json`,
checked by `src/locales/locales.test.ts`). The EN/UZ button sits in the header on desktop and phone
as plain "EN | UZ" text, the current one green (`src/components/i18n/LanguageToggle.tsx`, look in `ui/LanguageSwitch.tsx`). The choice is a cookie
`cy-lang` (a year, no personal data); the privacy page now mentions it. Server components read it with
`getRequestMessages()` (`src/locales/server.ts`), client components with `useMessages()`
(`src/locales/client.tsx`). The root layout renders everything inside one `<Suspense>` because the
cookie is a request value (cacheComponents rule).

**Update (same day, owner feedback "the translation is not good"):** the grey note line is gone; the
English wording was rewritten to sound natural (nav: Learn, Practice, Investigations, Compete, Resources;
Qopqon is "Spot the Trap"); challenge categories show English names (`ctf.categoryNames`); aria labels
in the header and banners follow the language.

**Content translation (in progress):** English copies of content files go in `content/en/` with the same
file names (rules: `docs/TRANSLATION.md`). Every loader takes a `locale` argument and uses the English file
when it exists and has the same shape, otherwise the Uzbek one (`withEnglish` in `src/lib/content-cache.ts`).
Points, hint costs, flag hashes, ids and challenge files always come from the Uzbek file.
`scripts/validate-translations.mjs` checks structure (runs in prebuild, in a test, and as
`npm run validate:translations` with a progress report). Six Antigravity worktrees are translating:
`D:/AGY workspace/cyberyurt-tarjima-1..3` (lessons in three parts), `-4` (challenges + command list),
`-5` (glossary + paths.yaml), `-6` (Tergov + Qopqon); branches `drafts/tarjima-N` from df327d9.
Review each REPORT.md, run the validator, then merge.

**Still Uzbek:** page titles/metadata (`generateMetadata` uses Uzbek), challenge files themselves, `/en` page.
**Verified:** types, lint, 309 tests, production build; browser: EN and UZ on home, practice, a challenge
page and the glossary with sample English files (removed afterwards).

## Latest session (2026-12-01, Claude Code; six Antigravity chats in parallel worktrees)
Owner asked for much more content and a SOC simulator before a university interview (2026-12-02, 06:30).

**New:** `/tergov` (3 SOC shifts with 30 alerts, 6 investigation cases with 41 questions, content in
`content/tergov/`), 40 challenges (80 in total, SQL `013` and `014`), 21 lessons in 4 new paths (38 in
total), the 17 old lessons extended to 8 tasks each (first tasks keep their order, so saved progress stays
valid), 71 terms (142), 20 Qopqon messages (50), banner art per path (`src/lib/lessons/path-art.ts`).

**Fixed in review:** a React hook after an early return in the shift console, three broken YAML values in
Qopqon, and `/mashq` taking 11.5 s (every challenge re-read all lessons): content is now read once per
server process (`src/lib/content-cache.ts`), 0.1 s.

**Verified:** lint, types, 293 tests, build; every challenge solved by its solver and by the real shell; all
80 hashes match the local flags; migrations in a local Postgres (new rows add up to 80); headless Edge
played all 3 shifts (100% with the answer key) and all 6 cases at 1440 and 390 px without console errors;
guest and signed-in pages checked. 013 and 014 were run on the live
database on 2026-12-01 (80 rows, md5 equal to the files). Antigravity then proofread all content
(branch drafts/proof, reviewed and merged); Tergov choices are no longer always in first place.
**Not verified:** a real account solving a new challenge on the live site.

**Antigravity hit its 5-hour limit** in four of six chats after writing everything; the remaining checks were
done by Claude. Old branches/worktrees: `D:/AGY workspace/cyberyurt-*` (can be removed after the push).

**English page:** `/en` (branch drafts/en, reviewed): real counts, three playable alerts from `content/en/alerts.yaml`,
security decisions, limits. Claims were checked against the code and softened where too strong.

**Next:** test a new challenge with a real account on the live site.


## Earlier session (2026-11-29, Claude Code; Antigravity in parallel worktrees)
Owner asked for: a robocontest-like ranking with a friends board, more CTFs, a better home page
and good ideas from other sites, before an interview.

**Needs the owner**
- The e-mail sign-up flow has still never been tested with a real inbox; "Confirm email" must be
  ON before real students.
- `solve.py`/`solve.sh` are in the PUBLIC repo, so anyone can read solutions and climb the
  ranking. Decide: make the repo private, or move solutions out of it.

**Live Supabase:** `008`–`011` were run on 2026-11-29 by Claude Code with the owner's OK (editor
text hash-checked against the files). Verified afterwards: 40 challenges whose hashes, points and
hint costs match the files exactly (md5 of all rows), the lock is in `submit_ctf_flag`, `follows`
has RLS with no policies and no rights for clients, the anon key is refused by every friends
function, `get_challenge_stats` answers. No real student has used these functions yet (0 users).

**Security bugs found in our own code and fixed**
- `submit_ctf_flag` (003/004): parallel requests could add XP several times and pass the 5/min
  limit. `008` locks per user and adds XP only when the solve row was inserted.
- `/auth/callback`: `next=/\evil.com` left the site. Now resolved and compared by origin
  (`src/lib/auth/safe-next.ts`).
- Hint route gave the hint text even when the unlock was not recorded. Now 503.
- Submit route claimed "+points" when the database did not answer. Now an error.

**New features**
- `/reyting`: podium, search, rank titles, ornament avatars, friends tab (`009`: private
  one-way follows, no messages, max 100).
- `/profil`: challenge map, difficulty bars, 13 badges with goals, follow button; streak and
  activity calendar only for the owner of the profile.
- `/mashq`: challenge of the day, search, hide solved, solve counts and first solver (`010`),
  "what we learned" after solving (`takeaway` in challenge.yaml), next challenge.
- `/qopqon`: spot-the-scam game (`content/qopqon/vaziyatlar.yaml`, 12 messages).
- `/asboblar`: 13 browser-only tools (`src/lib/tools/codecs.ts`).
- `/maxfiylik`: what is stored, in plain Uzbek. New home page and footer.
- 20 new challenges (40 live, `011`), 8 new lessons (11), 38 new terms (51), 8 new shell
  commands (37): `cut tac nl tee sha256sum md5sum diff sed`.

**How Antigravity's work was checked:** two branches in their own folders, every commit scanned
for flags, every file read. Fixed in review: a wrong hint, six challenges that could be skipped by
spotting the only line with braces, full-solution hints, sed acting like JavaScript regex, two
factual slips in lessons, one text mistake in an example.

**Verified:** lint, types, 192 tests, production build; 45 checks of all migrations in a local
Postgres (PGlite); 120 browser checks (headless Edge, desktop + 390 px, guest + signed in, solving a flag, terminal tasks) against
the production build with a local stand-in for Supabase. **Not verified:** signed-in
use on the real Supabase (there are no accounts yet), real e-mail login, real phones, true parallel flag requests (simulated with a trigger).

**Files:** `.gitattributes` keeps challenge files byte-for-byte; `.gitignore` now covers every
copy of the flag files. The real flags exist only in `content/challenges/.flags.local.json` on
the owner's PC: keep a private backup.

**Later the same day:** Antigravity added 6 lessons (17), 20 terms (71), 18 Qopqon messages (30) and
an Uzbek 404 page (branch `drafts/content-2`). Claude checked the scope, secrets, domains, answers and
command patterns, and ran all checks; the lesson texts were not read line by line.

**Quality pass (Antigravity, reviewed by Claude):** proofreading, `lesson-commands.test.ts` (every
lesson command runs in the real shell), `/buyruqlar` cheat sheet, page titles, Open Graph image and
favicon. Review fix: the profile title showed any text from the link; now only a valid username.

**2026-11-30, live test:** site is live at cyberyurt.vercel.app with Supabase and Google sign-in.
Verified there with a real Google account: wrong flag, hint cost, right flag, two submissions at
once count once. Bug found and fixed: a Google student without a profile could solve a challenge and
lose the XP; the submit route now answers `no_profile`. Still to do: the same guard inside
`submit_ctf_flag` (SQL 012, needs the owner's OK); e-mail sign-up needs SMTP.

**2026-11-30, new structure** (Antigravity in drafts/restructure, reviewed by Claude): 4-item menu + Yordamchi, phone tab bar,
guest home with one action, student dashboard, /boshlash, paths and recaps (content/paths.yaml), step-by-step lesson
player (?qadam=), practice shelves, Bellashuv. Review added: copyable command hints, full step names. Verified: 221
tests, build, guest and signed-in walk-through at 390-1280 px with the local Supabase stand-in. Not verified: real
phones, live site before deploy.

**2026-11-30, design v3** (branch `drafts/redesign-v3`): unified dark navy (`#141B2A`) + lime (`#A3E635`) + cobalt (`#2563EB`) theme with Ubuntu / Source Sans 3 / JetBrains Mono (light study theme removed); own character-free flat SVG art library (`src/components/ui/art/`); 68px `bg-header` with icon-above-label nav, 2-col `Yordamchi` dropdown, `Ctrl+K` safe search dialog (no hints/flags/answers), round avatar menu; Guest Home split hero + 4 real stats + 3 art cards + path cards + FAQ accordion + CTA; 62/38 signed-in Dashboard (`O‘qishim` Joriy/Yaqinda tabs, 3 challenge cards, weekly mission `"3 ta masala yeching"` from own solves, daily challenge, Bellashuv mini list); Learn banners + expandable numbered modules; Lesson room page with numbered accordions, inline `"Savollarga javob bering"`, resizable split terminal (`localStorage`); Mashq banner, `ForYouCard`, keyboard-scrollable shelves, card grid, Challenge room with accordion hints; restyled Bellashuv (zebra table), Profile (banner + tiles), split Auth (Google first), 4-col Footer; unused components/strings removed; `docs/DESIGN.md` rewritten as v3. See `REPORT.md` for full verification details.

**Design v3 review (Claude, 2026-11-30):** 152 browser checks (guest and signed in, 390-1440 px: lesson, terminal,
drag-resize, flag, search, friends, profile banner) and 225 tests passed; search index has no hints, flags or
hashes. Not verified: real phones, live site before deploy. README screenshots still show the old design.

## Earlier status (2026-11-27)
- **Milestone 1 completed** (`4ff9cf9`, `c75389b`).
- **Milestone 2 completed** (`2f4394d`).
- **Milestone 3 completed** (`4813017`).
- **Milestone 4 completed** (`83baeeb`, security fix `7b1420e`).
- **Milestone 5 completed** (`39cfadf`).
- **Milestone 6 completed** (all 6 core milestones from `docs/SPEC.md` built; lint, validators, 45 unit tests, and production build all pass).
- **Animated lesson scenes** (2026-11-28, by Claude Code, owner: "plain reading is boring, show the story"): new `::scene` Markdown block with 5 kinds (chat, file, path, terminal, monitor). Parser/validation in `src/lib/lessons/scenes.ts` (+ `validateSceneBlocks` in `scripts/validate-lessons.mjs`), player + stages in `src/components/ui/scenes/`, scenario now parsed into `lesson.scenarioBlocks` (scenes allowed there). All 3 lessons use them (7 scenes). Authoring guide: `docs/SCENES.md`. Also: glossary popover trigger no longer stretches line height. Not verified in a real browser: the "reduce motion" path (code shows the final state and hides controls).
- **Education section "study mode"** (2026-11-28, by Claude Code, owner asked for a distinct education area): `/darslar` and `/lugat` are light (paper + green pen + lime highlighter) through `StudyTheme` in `src/app/darslar/layout.tsx` and `src/app/lugat/layout.tsx`; the lessons page is a `PathRoadmap` (numbered path headers, lessons as stops on a line, "next" lesson highlighted with a Boshlash button). Terminal stays dark (`.theme-ink`). New strings `lessons.tasksUnit`, `lessons.startLesson`.
- **Design system v2** (2026-11-28, by Claude Code): owner rejected v1 (deep blue + coral) as AI-looking. Now graphite + acid lime (#C6F432), fonts Unbounded / Onest / JetBrains Mono, sharper corners, divided-row lists, TryHackMe-style `LessonHeader` banner and numbered task accordions, `SectionHeading`, `RowList`. See `docs/DESIGN.md` (rewritten) for the rules. Outside `ui/` only: fonts in `layout.tsx`, `LessonRunner` uses `LessonHeader`, `ChallengeList` uses `RowList`, home/darslar pages use `SectionHeading`.

### What was done in the design pass
- `src/components/ui/theme.css`: all colors (`page`, `deep`, `card`, `line`, `ink`, `accent`, `ok`, `bad`, ...) and animations (`animate-rise`, `animate-pop`, `animate-shake`, `animate-flash`) as Tailwind v4 `@theme` tokens; imported from `src/app/globals.css`. Respects `prefers-reduced-motion`.
- Restyled every component in `src/components/ui/` (same props as before). New optional props: `Badge tone`, `Notice tone` (`info` | `success` | `error`).
- Diagrams animate: `::steps` has a sliding progress track, tree/flow cards appear one by one, `::compare` diff rows flash once.
- Header highlights the active page (`usePathname` inside `Suspense`, required by Next.js 16 cache components).
- xterm colors and font moved to `ui/TerminalFrame.tsx` (`terminalTheme`, `getTerminalFontFamily()`), fixing the terminal falling back to Courier.
- Outside `ui/` only tiny prop changes: `LessonRunner` and `ChallengeRunner` pass `tone` to `Notice`/`Badge`; `SiteHeader` XP badge uses `tone="accent"`; `layout.tsx` body lost its gray classes.

### What was done in Milestone 5
- Built home page command bar parser (`src/lib/home/command-bar.ts`) supporting `cd <category>` (all 8 CTF categories + `darslar`, `mashq`, `lugat`, `terminal`, `reyting`) and `ls`, plus continue-lesson selector (`src/lib/home/continue.ts`).
- Added plain UI components `CommandBar`, `TileGrid`, and `ContinueCard` in `src/components/ui/HomeLayout.tsx` and client bar `src/components/home/HomeCommandBar.tsx`.
- Updated `/` (`src/app/page.tsx`) to show minimal greeting (`Salom, <username>`), terminal-style command bar, Continue card with progress bar, and all 8 CTF category tiles (icon + name only).
- Updated `/mashq` to honor `?kategoriya=<Category>` query parameter from category tiles and `cd <category>` navigation.
- Added unit tests (`src/lib/home/home.test.ts`).

### What was done in Milestone 6
- Created `supabase/migrations/004_xp_leaderboard.sql`:
  - `calculate_level(p_xp)` (`floor(xp / 200) + 1`, starting at level 1) and updated `submit_ctf_flag` so verified CTF solves atomically update both `profiles.xp` and `profiles.level`. No XP is awarded from student-writable `lesson_progress`.
  - Narrow `SECURITY DEFINER` leaderboard RPCs (`get_leaderboard_overall`, `get_leaderboard_weekly`, `get_leaderboard_class` revoked from `public, anon` and restricted to `role = 'student'` in the viewer's own class) and `get_public_profile_stats` returning ONLY `username`, `level`, `xp`, `solves_count`, `solved_slugs`, `created_at` (never `display_name`, `email`, `class_name`, or `school`). No broad `SELECT` policy added to `profiles`.
- Built XP/level/badge/stat helpers (`src/lib/gamification/xp.ts`), Supabase RPC loaders (`src/lib/gamification/queries.ts`), plain UI components (`src/components/ui/GamificationLayout.tsx`), `/reyting` leaderboard page (tabs: `Umumiy`, `Haftalik`, `Sinfim`), and `/profil/[username]` public profile page.
- Updated `SiteHeader` with `Reyting` nav link, clickable username profile link, and level/XP badges for signed-in users.
- Added unit + SQL privacy/security invariant tests (`src/lib/gamification/gamification.test.ts`).

### Supabase migrations
- `001`–`011` have all been run on the live project (`006`/`007` on 2026-11-28, `008`–`011` on 2026-11-29; `004` and `005` run by Claude Code in the SQL Editor on 2026-11-27, editor text hash-checked against the files; verified afterwards with the anon key: leaderboards/profile stats return 200, `get_leaderboard_class` returns permission denied).
- Note: an earlier note here wrongly said `004` had been run; it had not until 2026-11-27.

### Pilot without classes (2026-11-27, by Claude Code)
- Owner decision: no classes for the pilot. Removed the "Sinfim" tab from `/reyting` (only Umumiy + Haftalik).
- `005_lock_class_name.sql`: adds `class_name` to `protect_profile_privileged_columns` (students can no longer set it; new profiles get `null`) and revokes `get_leaderboard_class` from every client role. `getLeaderboardClass()` in `queries.ts`, the `hasClass` viewer field, and the class strings in `uz.json` are left unused for future teacher tools.
- Re-enabling classes later needs teacher tools / join codes (SECURITY DEFINER) to set `class_name`, then a migration that grants `get_leaderboard_class` again.

### Known bugs / limitations
- Full live Supabase email signup flow still postponed from Milestone 1 (Supabase "Confirm email" email delivery).
- (Fixed 2026-11-28) Output/error order in chains: `CommandResult.display` now keeps stdout and stderr in the order they happened (`cat nope || echo ok` shows the error first; in a pipe, earlier commands' errors come before the final output and the last command's own error after it). `stdout`/`stderr` are unchanged for pipes and tests.
- Dev-server note: after editing a client component, `npm run dev` sometimes keeps serving the old server HTML (hydration-mismatch warnings in the console). Restarting `npm run dev` fixes it; production builds are not affected.

### Terminal line-editor & security hardening (2026-11-27)
- Moved terminal line editing into pure, unit-tested `src/lib/terminal/line-editor.ts` with proper multi-row wrapping, exact wrap-boundary handling, Uzbek character width (`o‘`, `g‘` = 1 col per char), resize reflow, and Ctrl+W / Ctrl+U / Ctrl+K shortcuts.
- Enforced upload limits (5 MB/file, 50 MB total in `src/lib/terminal/limits.ts`) before `file.arrayBuffer()`, caught upload write errors (e.g. uploading while `cwd` is `/`), restricted `MemoryFileSystem` writes to `~` and `/tmp`, hardened `wget` to HTTPS-only (except `http://localhost` in dev), and added comprehensive tests (`line-editor.test.ts`, `security.test.ts`).
- Added shell command chaining (`&&`, `||`, `;`) to `src/lib/terminal/parser.ts`, `shell.ts`, and `completion.ts` (combining with pipes and `>`/`>>`, preserving quoted operators, propagating `cd` across chains, reporting each executed command in `executedCommands` for lesson auto-complete, and returning bash-like syntax errors); tested in `src/lib/terminal/chaining.test.ts`.

### CTF draft staging bank (2026-11-28)
- Built 16 staged CTF challenges in `content/challenges-draft/` (2 per category across all 8 categories: 6 easy, 6 medium, 4 hard), separate from the 5 live challenges in `content/challenges/`.
- Added `--dir` support to `scripts/validate-challenges.mjs`, `npm run validate:drafts`, gitignored `content/challenges-draft/.flags.local.json`, fake `.flags.example.json`, `seed_drafts_preview.sql` (hashes only), and `src/lib/ctf/drafts.test.ts`. Zero plaintext flags exist in git.

### 13 more CTF challenges live (2026-11-28, by Claude Code)
- Antigravity wrote 16 drafts in `content/challenges-draft/` (2 per category). Review found that 3 of them (`xor-kalit`, `oddiy-tekshiruv`, `bayt-qulf`) can only be solved by programming (Antigravity's test solved them in JavaScript, not in our shell). Those 3 stay drafts until the terminal has Python (v86 idea) — so the Reverse category has no live challenge yet.
- 2026-11-28 later: Reverse now has 2 live challenges written by Claude Code that need only the shell: `parol-qayerda` (easy, fake ELF: `file` + `strings` + `base64 -d`) and `teskari-tekshiruv` (medium, `qulf.asm` listing shows rot13 then reverse; undo with `rev | tr`). Added via `supabase/migrations/007_reverse_challenges.sql` (applied, 20 rows). Tests: `src/lib/ctf/reverse.test.ts`.
- The other 13 were moved to `content/challenges/` (18 live total at that point, 20 with Reverse) and inserted into Supabase with `supabase/migrations/006_more_challenges.sql` (applied and verified: 18 rows).
- Added real Linux commands so every live challenge is solvable in the browser shell: `rev`, `tr` (ranges, classes, `-d`, `-s`) in `src/lib/terminal/commands/transform.ts`. `base64 -d` now behaves like GNU: on missing `=` padding it still prints the decoded bytes, then `base64: invalid input`, exit 1 (needed for JWT payloads).
- `src/lib/ctf/drafts.test.ts` now solves every promoted challenge with shell commands only and checks `006` matches the yaml hashes/points. `ctf.test.ts` and `gamification.test.ts` count from data instead of hard-coded "5 challenges".
- Promoted flags were copied into the gitignored `content/challenges/.flags.local.json` so `generate.py` keeps working.
- Header: full nav only from `xl` (1280px); below that the menu button is used (nav + login buttons were wrapping/overlapping at ~1000–1250px).

### Deferred security fixes
- None open. (`class_name` is locked by `005`, which is applied.)

### Rules later milestones must keep
- XP/level can only change through a `SECURITY DEFINER` SQL function or `service_role` on the server; the `profiles` trigger blocks direct client writes.
- The GitHub repo is PUBLIC: plaintext flags must never be committed. Only SHA-256 hashes go in the repo/database, and `submit_ctf_flag` hashes `p_flag` inside Postgres.

## Next step
- Owner: decide about the public solutions (pushed on 2026-11-29, repo is public).
- Deploy to Vercel: code is ready, steps for the owner are in `docs/DEPLOY.md`. Tested from a clean
  clone with only the traced server files (all pages, 40 challenges); not yet deployed, and not
  built on Linux. Security headers are in `next.config.ts`.
- Before the pilot class: test the full email signup flow live (decide on "Confirm email"; if turned off for testing it MUST be turned back on).

## Open questions
- Domain `cyberyurt.com` not bought yet.
