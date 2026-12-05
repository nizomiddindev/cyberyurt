// Checks the English content in content/en/ against the Uzbek originals.
// A translation may change human-readable text only: ids, order, commands, log lines,
// answers that are data, flags, points and file names must stay exactly the same.
// Missing English files are fine (the site falls back to Uzbek); broken ones are not.
//
//   node scripts/validate-translations.mjs            check everything
//   node scripts/validate-translations.mjs --report   also print how much is translated
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const ROOT = process.cwd();
const UZ = path.join(ROOT, "content");
const EN = path.join(ROOT, "content", "en");

function read(file) {
  return fs.readFileSync(file, "utf-8").replace(/\r\n/g, "\n");
}

function splitFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error("missing YAML frontmatter");
  return { data: YAML.parse(match[1]) ?? {}, body: match[2].trim() };
}

function listFiles(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(ext)).sort();
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isEmpty = (v) => v === undefined || v === null || String(v).trim() === "";

// ---------- lessons ----------

/** The skeleton of a lesson body: headings and blocks in order, plus data that must not change. */
function lessonSkeleton(body) {
  const lines = body.split("\n");
  const items = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t.startsWith("## ")) {
      const heading = t.slice(3).trim().toLowerCase();
      items.push({ kind: ["senariy", "scenario"].includes(heading) ? "scenario" : "task" });
      continue;
    }
    const isScene = t.startsWith("::scene ");
    const isDiagram = ["::diagram tree", "::diagram flow", "::steps", "::compare"].includes(t);
    const isTriple = [":::simpler", ":::question", ":::terminal-task"].includes(t);
    if (!isScene && !isDiagram && !isTriple) continue;
    const end = isTriple ? ":::" : "::end";
    const inner = [];
    let j = i + 1;
    while (j < lines.length && lines[j].trim() !== end) inner.push(lines[j++]);
    const text = inner.join("\n");
    const item = { kind: t };
    if (t === ":::question") {
      const q = YAML.parse(text) ?? {};
      item.optionCount = Array.isArray(q.options) ? q.options.length : 0;
      item.question = q;
    } else if (t === ":::terminal-task") {
      const task = YAML.parse(text) ?? {};
      item.data = { matchCommand: task.matchCommand ?? null, checkFile: task.checkFile ?? null };
      item.instruction = String(task.instruction ?? "");
    } else if (t === "::scene terminal") {
      const scene = YAML.parse(text) ?? {};
      item.data = (scene.lines ?? []).map((l) => ({ cmd: l.cmd, out: l.out ?? null, prompt: l.prompt ?? null }));
      item.prompt = scene.prompt;
    } else if (t === "::scene path") {
      item.data = (YAML.parse(text) ?? {}).path;
    } else if (t === "::scene monitor") {
      const s = YAML.parse(text) ?? {};
      item.data = { from: s.from, to: s.to, time: s.time };
    } else if (t === "::scene chat") {
      const s = YAML.parse(text) ?? {};
      item.data = (s.messages ?? []).map((m) => Boolean(m.me));
    } else if (t === "::diagram flow" || t === "::steps") {
      const list = YAML.parse(text) ?? [];
      item.data = Array.isArray(list) ? list.length : 0;
    } else if (t === "::compare") {
      const c = YAML.parse(text) ?? {};
      item.data = (c.rows ?? []).map((r) => Boolean(r.diff));
    }
    items.push(item);
    i = j;
  }
  return items;
}

function inlineCode(text) {
  return [...String(text).matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
}

function checkLessons(errors, stats) {
  const uzDir = path.join(UZ, "lessons");
  const enDir = path.join(EN, "lessons");
  const glossary = new Set(listFiles(path.join(UZ, "glossary"), ".md").map((f) => f.slice(0, -3)));
  const uzFiles = listFiles(uzDir, ".md");
  stats.lessons = [listFiles(enDir, ".md").length, uzFiles.length];

  for (const file of listFiles(enDir, ".md")) {
    const where = `content/en/lessons/${file}`;
    if (!uzFiles.includes(file)) {
      errors.push(`${where}: no Uzbek lesson with this file name`);
      continue;
    }
    let uz, en;
    try {
      uz = splitFrontmatter(read(path.join(uzDir, file)));
      en = splitFrontmatter(read(path.join(enDir, file)));
    } catch (err) {
      errors.push(`${where}: ${err.message}`);
      continue;
    }
    for (const key of ["id", "pathId", "pathOrder", "moduleId", "moduleOrder", "lessonOrder", "prerequisites", "hasTerminal"]) {
      if (!same(uz.data[key], en.data[key])) errors.push(`${where}: frontmatter "${key}" must stay ${JSON.stringify(uz.data[key])}`);
    }
    for (const key of ["title", "pathTitle", "moduleTitle"]) {
      if (isEmpty(en.data[key])) errors.push(`${where}: frontmatter "${key}" is empty`);
    }
    if (!/^## Scenario\s*$/m.test(en.body)) errors.push(`${where}: needs a "## Scenario" heading`);
    for (const m of en.body.matchAll(/^## (.+)$/gm)) {
      const h = m[1].trim();
      if (h !== "Scenario" && !/^Task \d+: \S/.test(h)) errors.push(`${where}: heading "## ${h}" must be "## Task N: Title"`);
    }

    const a = lessonSkeleton(uz.body);
    const b = lessonSkeleton(en.body);
    const kinds = (list) => list.map((x) => x.kind).join(" > ");
    if (kinds(a) !== kinds(b)) {
      errors.push(`${where}: sections/blocks differ from the Uzbek lesson.\n    uz: ${kinds(a)}\n    en: ${kinds(b)}`);
      continue;
    }
    a.forEach((ua, i) => {
      const ea = b[i];
      const label = `${where}: block #${i + 1} (${ua.kind})`;
      if ("data" in ua && !same(ua.data, ea.data)) {
        errors.push(`${label}: commands/data must stay identical to the Uzbek version`);
      }
      if (ua.kind === "::scene terminal" && ua.prompt !== ea.prompt) errors.push(`${label}: prompt must stay "${ua.prompt}"`);
      if (ua.kind === ":::question") {
        const q = ea.question;
        if (ua.optionCount !== ea.optionCount) errors.push(`${label}: needs ${ua.optionCount} options`);
        if (isEmpty(q.prompt) || isEmpty(q.answer) || isEmpty(q.explanation)) errors.push(`${label}: prompt, answer and explanation are required`);
        if (Array.isArray(q.options) && !q.options.map(String).includes(String(q.answer).trim())) {
          errors.push(`${label}: answer must be exactly one of the options`);
        }
      }
      if (ua.kind === ":::terminal-task") {
        const want = inlineCode(ua.instruction);
        const got = inlineCode(ea.instruction);
        if (!same(want, got)) errors.push(`${label}: the commands in backticks must stay identical (${want.join(" | ")})`);
      }
    });

    for (const m of en.body.matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g)) {
      if (!glossary.has(m[1])) errors.push(`${where}: unknown glossary term [[${m[1]}]] (keep the Uzbek slug)`);
    }
    if (/[oOgG]‘/.test(en.body + JSON.stringify(en.data))) {
      // Allowed in names like "O‘zbekiston", but usually a sign of untranslated text.
      stats.warnings.push(`${where}: contains o‘/g‘, check for untranslated Uzbek`);
    }
  }
}

// ---------- glossary ----------

function checkGlossary(errors, stats) {
  const uzDir = path.join(UZ, "glossary");
  const enDir = path.join(EN, "glossary");
  const uzFiles = listFiles(uzDir, ".md");
  stats.glossary = [listFiles(enDir, ".md").length, uzFiles.length];
  for (const file of listFiles(enDir, ".md")) {
    const where = `content/en/glossary/${file}`;
    if (!uzFiles.includes(file)) {
      errors.push(`${where}: no Uzbek term with this slug`);
      continue;
    }
    try {
      const uz = splitFrontmatter(read(path.join(uzDir, file))).data;
      const en = splitFrontmatter(read(path.join(enDir, file))).data;
      if (en.slug !== uz.slug) errors.push(`${where}: slug must stay "${uz.slug}"`);
      if (isEmpty(en.term) || isEmpty(en.definition)) errors.push(`${where}: term and definition are required`);
      if (!isEmpty(uz.analogy) && isEmpty(en.analogy)) errors.push(`${where}: analogy is missing`);
    } catch (err) {
      errors.push(`${where}: ${err.message}`);
    }
  }
}

// ---------- challenges ----------

function challengeDirs(base) {
  const out = new Map();
  if (!fs.existsSync(base)) return out;
  for (const cat of fs.readdirSync(base, { withFileTypes: true })) {
    if (!cat.isDirectory() || cat.name.startsWith(".")) continue;
    for (const slug of fs.readdirSync(path.join(base, cat.name), { withFileTypes: true })) {
      if (slug.isDirectory()) out.set(`${cat.name}/${slug.name}`, path.join(base, cat.name, slug.name, "challenge.yaml"));
    }
  }
  return out;
}

const CHALLENGE_KEYS = new Set(["slug", "title", "description", "hints", "takeaway"]);

function checkChallenges(errors, stats) {
  const uz = challengeDirs(path.join(UZ, "challenges"));
  const en = challengeDirs(path.join(EN, "challenges"));
  stats.challenges = [en.size, uz.size];
  for (const [key, enFile] of en) {
    const where = `content/en/challenges/${key}/challenge.yaml`;
    if (!uz.has(key)) {
      errors.push(`${where}: no Uzbek challenge in this folder`);
      continue;
    }
    if (!fs.existsSync(enFile)) {
      errors.push(`${where}: missing`);
      continue;
    }
    const raw = read(enFile);
    if (raw.includes("KIBER{")) errors.push(`${where}: must never contain a flag`);
    const a = YAML.parse(read(uz.get(key))) ?? {};
    const b = YAML.parse(raw) ?? {};
    for (const k of Object.keys(b)) {
      if (!CHALLENGE_KEYS.has(k)) errors.push(`${where}: only slug, title, description, hints, takeaway belong here (found "${k}")`);
    }
    if (b.slug !== a.slug) errors.push(`${where}: slug must stay "${a.slug}"`);
    if (isEmpty(b.title) || isEmpty(b.description)) errors.push(`${where}: title and description are required`);
    const ids = (h) => (Array.isArray(h) ? h.map((x) => x.id) : []);
    if (!same(ids(a.hints), ids(b.hints))) errors.push(`${where}: hints must have the ids ${JSON.stringify(ids(a.hints))}`);
    for (const h of Array.isArray(b.hints) ? b.hints : []) {
      if (isEmpty(h.text)) errors.push(`${where}: hint ${h.id} has no text`);
      if ("cost" in h) errors.push(`${where}: hint costs stay in the Uzbek file only`);
    }
    for (const k of ["what", "life", "defend"]) {
      if (isEmpty(b.takeaway?.[k])) errors.push(`${where}: takeaway.${k} is required`);
    }
  }
}

// ---------- generic YAML mirrors (paths, qopqon, tergov, buyruqlar) ----------

/** Keys whose values are data, not prose: they must be identical in the translation. */
const DATA_KEYS = new Set([
  "id", "slug", "difficulty", "estimatedMinutes", "minutes", "severity", "time", "shiftStart",
  "ip", "kind", "x", "y", "assetNodeId", "verdict", "acceptedActions", "clueLines", "lessonId",
  "lessonIds", "logs", "lines", "order", "sourceFileId", "evidenceBacked", "tone", "name",
  "challenges", "group", "example", "output", "address", "from", "source", "asset",
]);

/** Keys that hold accepted answers: the English list must keep every Uzbek answer. */
const ANSWER_KEYS = new Set(["answers"]);

function compareShape(a, b, where, errors, keyName = "") {
  if (DATA_KEYS.has(keyName)) {
    if (!same(a, b)) errors.push(`${where}: "${keyName}" is data and must stay ${JSON.stringify(a)}`);
    return;
  }
  if (ANSWER_KEYS.has(keyName)) {
    const missing = (a ?? []).filter((x) => !(b ?? []).includes(x));
    if (missing.length) errors.push(`${where}: "answers" must keep ${JSON.stringify(missing)} (you may add English ones)`);
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) {
      errors.push(`${where}: list needs ${a.length} items`);
      return;
    }
    a.forEach((x, i) => compareShape(x, b[i], `${where}[${i}]`, errors, ""));
    return;
  }
  if (a && typeof a === "object") {
    if (!b || typeof b !== "object") {
      errors.push(`${where}: must be an object`);
      return;
    }
    const ka = Object.keys(a).sort();
    const kb = Object.keys(b).sort();
    if (!same(ka, kb)) errors.push(`${where}: keys must be ${ka.join(", ")} (found ${kb.join(", ")})`);
    for (const k of ka) if (k in b) compareShape(a[k], b[k], `${where}.${k}`, errors, k);
    return;
  }
  if (typeof a === "string" && a.trim() && isEmpty(b)) errors.push(`${where}: text is empty`);
  if (typeof a !== "string" && !same(a, b)) errors.push(`${where}: must stay ${JSON.stringify(a)}`);
}

function checkMirror(rel, errors, stats, statKey) {
  const uzFile = path.join(UZ, rel);
  const enFile = path.join(EN, rel);
  stats[statKey] = stats[statKey] ?? [0, 0];
  stats[statKey][1] += 1;
  if (!fs.existsSync(enFile)) return;
  stats[statKey][0] += 1;
  try {
    compareShape(YAML.parse(read(uzFile)), YAML.parse(read(enFile)), `content/en/${rel}`, errors);
  } catch (err) {
    errors.push(`content/en/${rel}: ${err.message}`);
  }
}

function checkOrphans(errors) {
  for (const sub of ["tergov/ish", "tergov/navbat"]) {
    for (const f of listFiles(path.join(EN, sub), ".yaml")) {
      if (!fs.existsSync(path.join(UZ, sub, f))) errors.push(`content/en/${sub}/${f}: no Uzbek file with this name`);
    }
  }
}

export function validateTranslations() {
  const errors = [];
  const stats = { warnings: [] };
  checkLessons(errors, stats);
  checkGlossary(errors, stats);
  checkChallenges(errors, stats);
  checkMirror("paths.yaml", errors, stats, "paths");
  checkMirror("qopqon/vaziyatlar.yaml", errors, stats, "qopqon");
  checkMirror("buyruqlar/buyruqlar.yaml", errors, stats, "buyruqlar");
  for (const sub of ["tergov/ish", "tergov/navbat"]) {
    for (const f of listFiles(path.join(UZ, sub), ".yaml")) checkMirror(`${sub}/${f}`, errors, stats, "tergov");
  }
  checkOrphans(errors);
  return { errors, stats };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { errors, stats } = validateTranslations();
  if (process.argv.includes("--report")) {
    for (const [k, v] of Object.entries(stats)) if (k !== "warnings") console.log(`${k}: ${v[0]}/${v[1]} translated`);
    for (const w of stats.warnings) console.warn(`warning: ${w}`);
  }
  if (errors.length) {
    console.error(`Translation check failed (${errors.length}):\n- ${errors.join("\n- ")}`);
    process.exit(1);
  }
  console.log("Translations OK");
}
