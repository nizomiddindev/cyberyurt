# English content translation

The interface strings live in `src/locales/en.json`. This file is about the **content**:
lessons, challenges, glossary, paths, Qopqon, Tergov and the command list.

## Where English files go

English files mirror the Uzbek ones under `content/en/`, with the **same file and folder names**
(file names are ids, never translate them):

| Uzbek original | English copy |
| --- | --- |
| `content/lessons/kuchli-parol.md` | `content/en/lessons/kuchli-parol.md` |
| `content/glossary/arp.md` | `content/en/glossary/arp.md` |
| `content/challenges/veb/<slug>/challenge.yaml` | `content/en/challenges/veb/<slug>/challenge.yaml` (text only, see below) |
| `content/paths.yaml` | `content/en/paths.yaml` |
| `content/qopqon/vaziyatlar.yaml` | `content/en/qopqon/vaziyatlar.yaml` |
| `content/buyruqlar/buyruqlar.yaml` | `content/en/buyruqlar/buyruqlar.yaml` |
| `content/tergov/ish/*.yaml`, `content/tergov/navbat/*.yaml` | `content/en/tergov/ish/*.yaml`, `content/en/tergov/navbat/*.yaml` |

A missing English file is fine: the site shows the Uzbek one. A broken English file fails the build.

## Check your work

```
npm run validate:translations
```

It prints how much is translated and every rule that is broken. It must end with `Translations OK`.

## The one rule

Translate only what a person reads. Keep everything a program reads **exactly** the same:
ids, slugs, orders, `pathId`, `moduleId`, prerequisites, glossary slugs inside `[[...]]`,
commands, file names, IP addresses, times, log lines, terminal output, points, costs, answers that
are data (Tergov), node ids, colours/tones, numbers.

## Lessons

- Same frontmatter keys. Translate `title`, `pathTitle`, `moduleTitle`. Keep the rest.
- `## Senariy` becomes `## Scenario`. `## Vazifa 3: Kuchli parol` becomes `## Task 3: Strong password`.
- Keep every block in the same order: `::scene ...`, `::diagram ...`, `::steps`, `::compare`,
  `:::simpler`, `:::question`, `:::terminal-task`. Do not add or remove blocks.
- `[[parol|Parol]]` becomes `[[parol|password]]`: the slug before `|` stays Uzbek, the label after it
  is English. `[[brute-force]]` stays as it is.
- `:::question`: translate `prompt`, every option, `answer` and `explanation`. `answer` must be
  copied character for character from one of the options. Keep the same number of options and the
  correct option in the same position.
- `:::terminal-task`: translate `instruction`, but keep the commands in backticks identical.
  `matchCommand` and `checkFile` never change.
- `::scene terminal`: keep `prompt`, every `cmd` and every `out` identical. Translate `title`, `caption`.
- `::scene chat`, `monitor`, `path`, `::compare`: translate the visible text, keep `me`, `from`, `to`,
  `time`, `path`, `diff`.
- Inline code (`` `bekzod2010` ``) stays the same unless it is a plain example word that a reader
  must understand; when in doubt keep it.
- Uzbek names (Bekzod, Malika, Toshkent) stay. They are part of the story.

## Challenges

Only `slug`, `title`, `description`, `hints` (with `id` and `text` only) and `takeaway`
(`what`, `life`, `defend`). Never copy `flag_sha256`, `points`, `category`, `difficulty`, hint `cost`
or any file. Never write a flag (`KIBER{...}`) anywhere. File names mentioned in the text
(`redirect.log`) stay the same; the challenge files themselves stay Uzbek.

```yaml
slug: aldovchi-havola
title: Tricky link
description: "..."
hints:
  - id: h1
    text: "..."
  - id: h2
    text: "..."
takeaway:
  what: "..."
  life: "..."
  defend: "..."
```

## Glossary

Same frontmatter: `slug` stays, translate `term`, `definition`, `analogy`. Keep the term itself when
English uses the same word (ARP, Firewall).

## YAML files (paths, Qopqon, Tergov, command list)

Copy the whole file and translate the text values in place. Same keys, same list lengths, same order.
The validator lists the keys that are data (`id`, `slug`, `time`, `ip`, `logs`, `lines`, `example`,
`output`, `verdict`, `acceptedActions`, `clueLines`, ...); those must stay identical.
In Tergov, `answers` lists accepted answers: keep every Uzbek answer and you may **add** English ones.

## Style

Write for a curious 13–17 year old: short sentences, plain words, active voice, no jargon without
a one-line explanation. Natural English, not word-for-word. Keep it as long and as detailed as the
Uzbek text; never shorten a lesson.
