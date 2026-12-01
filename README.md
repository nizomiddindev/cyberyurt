# CyberYurt

A free cybersecurity education platform in Uzbek for teenagers (13–17). "Yurt" means both
*home* and *homeland*.

Good cybersecurity material for beginners is almost always in English and assumes a Linux
computer. CyberYurt needs neither: every term is explained in plain Uzbek, and a Linux
terminal runs inside the browser, even on a phone.

**Live: [cyberyurt.vercel.app](https://cyberyurt.vercel.app)** (no account needed to try it)

![Home page](docs/screenshots/home.png)

## What is inside

| | |
|---|---|
| **38 lessons** | Each one opens with an animated story (a suspicious file in a class chat, an attack on a monitor), then short tasks with a question. Wrong answers explain *why*. A "Tushunmadim" ("I don't get it") button swaps in a simpler explanation. |
| **142 glossary terms** | Tap any underlined word in a lesson to see its definition and an everyday analogy. The build fails if a lesson uses a term that is not explained. |
| **80 CTF challenges** | Cryptography, forensics, web, Linux, OSINT, networking, reverse engineering and phishing. All of them are solvable in the browser terminal. After solving, students see what they learned and how people defend against it. |
| **Browser terminal** | 37 commands (`grep`, `sed`, `cut`, `xxd`, `base64`, `sha256sum`…), pipes, redirection, `&&`/`\|\|`, Tab completion and history. Files stay in the student's own browser (OPFS). |
| **Tergov** ("Investigation") | A SOC simulator: three shifts where 30 alerts arrive and the student separates real attacks from false alarms using raw logs, plus six investigation cases with linked evidence files, 41 questions and a timeline to rebuild. Runs entirely in the browser. |
| **Qopqon** ("Trap") | A spot-the-scam game with 50 messages: SMS, messenger, e-mail and web pages, with every clue marked and explained afterwards. |
| **Tools** | 13 encoders, ciphers and analysers (Caesar, Vigenère, XOR, SHA-256, letter frequency, password strength). Nothing typed there leaves the browser. |
| **Learning paths** | Six paths split into modules with time estimates and a recap quiz that sends students back to the lessons they got wrong. A 5-question finder suggests where to start, and every lesson points to challenges on the same topic. |
| **Ranking** | Overall, weekly and friends-only, with levels, 13 badges, a challenge of the day, streaks and an activity calendar. |

| Lesson | Challenge |
|---|---|
| ![Lesson](docs/screenshots/lesson.png) | ![Challenge](docs/screenshots/challenge.png) |

| Qopqon | Tools |
|---|---|
| ![Qopqon game](docs/screenshots/qopqon.png) | ![Tools](docs/screenshots/tools.png) |

## Security and privacy decisions

The users are minors and the topic is security, so these were treated as features:

- **Flags are never stored in plain text.** The repository and the database hold only SHA-256
  hashes, and the database hashes the submitted flag itself, so sending a hash does not work.
- **The browser cannot give itself points.** XP changes only inside `SECURITY DEFINER`
  database functions. A trigger blocks direct edits, attempts are limited to 5 per minute, and
  a per-user lock stops parallel requests from counting one solve twice.
- **Row-level security on every table.** Other students can see only a username, level, XP and
  solved challenges. Real names, e-mails and schools are never exposed.
- **Friends without contact.** Following is private and one-way; there are no messages. The
  list cannot be read from the browser at all.
- **No uploaded pictures.** Avatars are ornaments generated from the username.
- **Guests save nothing**, and the terminal cannot read or write outside its own folder.

Some of these came from bugs found in our own reviews; the reasoning is in
[docs/DECISIONS.md](docs/DECISIONS.md).

## How it is built

Next.js 16 (App Router, React 19), TypeScript, Tailwind CSS 4, Supabase (Postgres, Auth, RLS),
xterm.js, Vitest. The shell, the lesson format, the animated scenes and the design system are
written for this project; there are no UI kits or animation libraries.

The owner makes the product, architecture and security decisions and works with AI coding
agents (Claude Code and Antigravity). Agent work is done on separate branches and reviewed
before merging.

```
content/        lessons, glossary, challenges, Qopqon messages (Markdown and YAML)
src/app/        pages and API routes
src/components/ ui/ holds all visual code; other folders hold behaviour
src/lib/        terminal, lessons, CTF, ranking, tools (tested, no UI)
supabase/       SQL migrations
scripts/        content validators that run before every build
docs/           specification, decisions, design rules, hand-off notes
```

## Quality checks

- `npm test` runs 293 tests. They include the real shell solving challenges with only the
  commands a student can type, and a check that the SQL matches the challenge files.
- `npm run build` first validates every lesson and runs every challenge's solver.

## Run it locally

Needs [Node.js](https://nodejs.org/) 20+ and Python 3 (for the challenge validator).

```bash
npm install
npm run dev        # http://localhost:3000
```

Without Supabase keys the site works in guest mode. To use accounts, copy `.env.example` to
`.env.local`, fill it in and run the files in `supabase/migrations/` in order.

## Ethics

Everything uses made-up people, companies and `.example` addresses, and no challenge touches a
real system. Lessons teach defence; the footer of every page says that using these skills on
other people's systems without permission is illegal.
