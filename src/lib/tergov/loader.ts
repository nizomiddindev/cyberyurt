import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import {
  ALERT_SEVERITIES,
  ALERT_VERDICTS,
  ATTACK_TYPES,
  EVIDENCE_FILE_KINDS,
  NETWORK_NODE_KINDS,
  RESPONSE_ACTIONS,
  type AlertContextItem,
  type AlertContextTab,
  type AlertSeverity,
  type AlertVerdict,
  type AttackTypeId,
  type CaseQuestion,
  type CaseReport,
  type EvidenceFile,
  type EvidenceFileKind,
  type NavbatShift,
  type NetworkLink,
  type NetworkMap,
  type NetworkNode,
  type NetworkNodeKind,
  type ResponseActionId,
  type SocAlert,
  type TergovCase,
  type TergovDifficulty,
  type TimelineCard,
} from "./types";

const TERGOV_ROOT = path.join(process.cwd(), "content", "tergov");
const SHIFTS_DIR = path.join(TERGOV_ROOT, "navbat");
const CASES_DIR = path.join(TERGOV_ROOT, "ish");

const DIFFICULTIES: readonly TergovDifficulty[] = ["easy", "medium", "hard"];
const CONTEXT_TONES = ["neutral", "warn", "bad", "ok"] as const;

function asRecord(value: unknown, ctx: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${ctx}: expected an object`);
  }
  return value as Record<string, unknown>;
}

function optionalString(value: unknown): string | undefined {
  const text = value === undefined || value === null ? "" : String(value).trim();
  return text || undefined;
}

function requiredString(
  data: Record<string, unknown>,
  key: string,
  ctx: string,
): string {
  const text = optionalString(data[key]);
  if (!text) throw new Error(`${ctx}: "${key}" is required`);
  return text;
}

function requiredNumber(
  data: Record<string, unknown>,
  key: string,
  ctx: string,
): number {
  const raw = data[key];
  const num = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(num)) {
    throw new Error(`${ctx}: "${key}" must be a valid number`);
  }
  return num;
}

function requiredStringArray(
  data: Record<string, unknown>,
  key: string,
  ctx: string,
  preserveEdges = false,
): string[] {
  const raw = data[key];
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error(`${ctx}: "${key}" must be a non-empty list`);
  }
  return raw.map((item, idx) => {
    const str = String(item ?? "");
    const value = preserveEdges ? str : str.trim();
    if (!value.trim()) {
      throw new Error(`${ctx}: "${key}[${idx}]" cannot be empty`);
    }
    return value;
  });
}

function parseDifficulty(
  data: Record<string, unknown>,
  ctx: string,
): TergovDifficulty {
  const value = requiredString(data, "difficulty", ctx) as TergovDifficulty;
  if (!DIFFICULTIES.includes(value)) {
    throw new Error(`${ctx}: unknown difficulty "${value}"`);
  }
  return value;
}

function parseNetworkMap(raw: unknown, ctx: string): NetworkMap {
  const data = asRecord(raw, `${ctx}.network`);
  if (!Array.isArray(data.nodes) || data.nodes.length < 3) {
    throw new Error(`${ctx}.network: at least 3 nodes are required`);
  }
  const nodeIds = new Set<string>();
  const nodes: NetworkNode[] = data.nodes.map((entry, idx) => {
    const item = asRecord(entry, `${ctx}.network.nodes[${idx}]`);
    const id = requiredString(item, "id", `${ctx}.network.nodes[${idx}]`);
    if (nodeIds.has(id)) {
      throw new Error(`${ctx}.network: duplicate node id "${id}"`);
    }
    nodeIds.add(id);
    const kind = requiredString(
      item,
      "kind",
      `${ctx}.network.nodes[${idx}]`,
    ) as NetworkNodeKind;
    if (!NETWORK_NODE_KINDS.includes(kind)) {
      throw new Error(`${ctx}.network.nodes[${idx}]: unknown kind "${kind}"`);
    }
    return {
      id,
      label: requiredString(item, "label", `${ctx}.network.nodes[${idx}]`),
      ip: requiredString(item, "ip", `${ctx}.network.nodes[${idx}]`),
      kind,
      x: requiredNumber(item, "x", `${ctx}.network.nodes[${idx}]`),
      y: requiredNumber(item, "y", `${ctx}.network.nodes[${idx}]`),
    };
  });

  if (!Array.isArray(data.links) || data.links.length === 0) {
    throw new Error(`${ctx}.network: links list is required`);
  }
  const links: NetworkLink[] = data.links.map((entry, idx) => {
    const item = asRecord(entry, `${ctx}.network.links[${idx}]`);
    const from = requiredString(item, "from", `${ctx}.network.links[${idx}]`);
    const to = requiredString(item, "to", `${ctx}.network.links[${idx}]`);
    if (!nodeIds.has(from) || !nodeIds.has(to)) {
      throw new Error(
        `${ctx}.network.links[${idx}]: unknown node reference "${from}" -> "${to}"`,
      );
    }
    return { from, to };
  });

  return { nodes, links };
}

function parseContextTabs(raw: unknown, ctx: string): AlertContextTab[] {
  if (!Array.isArray(raw) || raw.length < 2 || raw.length > 4) {
    throw new Error(`${ctx}: contextTabs must contain 2 to 4 tabs`);
  }
  const tabIds = new Set<string>();
  return raw.map((entry, idx) => {
    const tabCtx = `${ctx}.contextTabs[${idx}]`;
    const data = asRecord(entry, tabCtx);
    const id = requiredString(data, "id", tabCtx);
    if (tabIds.has(id)) {
      throw new Error(`${ctx}: duplicate contextTab id "${id}"`);
    }
    tabIds.add(id);

    if (!Array.isArray(data.items) || data.items.length === 0) {
      throw new Error(`${tabCtx}: items must be non-empty`);
    }
    const items: AlertContextItem[] = data.items.map((rawItem, itemIdx) => {
      const itemData = asRecord(rawItem, `${tabCtx}.items[${itemIdx}]`);
      const tone = optionalString(itemData.tone) as
        | AlertContextItem["tone"]
        | undefined;
      if (tone && !CONTEXT_TONES.includes(tone)) {
        throw new Error(`${tabCtx}.items[${itemIdx}]: unknown tone "${tone}"`);
      }
      return {
        label: requiredString(itemData, "label", `${tabCtx}.items[${itemIdx}]`),
        value: requiredString(itemData, "value", `${tabCtx}.items[${itemIdx}]`),
        tone,
      };
    });

    return {
      id,
      title: requiredString(data, "title", tabCtx),
      items,
    };
  });
}

function parseAlert(
  raw: unknown,
  idx: number,
  slug: string,
  nodeIds: Set<string>,
): SocAlert {
  const ctx = `Navbat "${slug}" alert #${idx + 1}`;
  const data = asRecord(raw, ctx);
  const id = requiredString(data, "id", ctx);
  const alertCtx = `Navbat "${slug}" alert "${id}"`;

  const severity = requiredString(data, "severity", alertCtx) as AlertSeverity;
  if (!ALERT_SEVERITIES.includes(severity)) {
    throw new Error(`${alertCtx}: unknown severity "${severity}"`);
  }

  const verdict = requiredString(data, "verdict", alertCtx) as AlertVerdict;
  if (!ALERT_VERDICTS.includes(verdict)) {
    throw new Error(`${alertCtx}: verdict must be "hujum" or "yolgon"`);
  }

  const assetNodeId = requiredString(data, "assetNodeId", alertCtx);
  if (!nodeIds.has(assetNodeId)) {
    throw new Error(
      `${alertCtx}: assetNodeId "${assetNodeId}" not found in network.nodes`,
    );
  }

  const logs = requiredStringArray(data, "logs", alertCtx, true);
  if (logs.length < 4 || logs.length > 12) {
    throw new Error(
      `${alertCtx}: logs must contain 4 to 12 lines (found ${logs.length})`,
    );
  }

  const rawClues = data.clueLines;
  if (!Array.isArray(rawClues) || rawClues.length === 0) {
    throw new Error(`${alertCtx}: clueLines must be a non-empty list of 1-based indices`);
  }
  const clueLines = rawClues.map((entry, clueIdx) => {
    const lineNum = typeof entry === "number" ? entry : Number(entry);
    if (!Number.isInteger(lineNum) || lineNum < 1 || lineNum > logs.length) {
      throw new Error(
        `${alertCtx}: clueLines[${clueIdx}] (${String(entry)}) out of range 1..${logs.length}`,
      );
    }
    return lineNum;
  });

  let attackType: AttackTypeId | undefined;
  let bestAction: ResponseActionId | undefined;
  let acceptedActions: ResponseActionId[] = [];

  if (verdict === "hujum") {
    attackType = requiredString(data, "attackType", alertCtx) as AttackTypeId;
    if (!ATTACK_TYPES.includes(attackType)) {
      throw new Error(`${alertCtx}: unknown attackType "${attackType}"`);
    }
    bestAction = requiredString(data, "bestAction", alertCtx) as ResponseActionId;
    if (!RESPONSE_ACTIONS.includes(bestAction)) {
      throw new Error(`${alertCtx}: unknown bestAction "${bestAction}"`);
    }
    const rawAccepted = requiredStringArray(data, "acceptedActions", alertCtx);
    acceptedActions = rawAccepted.map((act) => {
      if (!RESPONSE_ACTIONS.includes(act as ResponseActionId)) {
        throw new Error(`${alertCtx}: unknown acceptedAction "${act}"`);
      }
      return act as ResponseActionId;
    });
    if (!acceptedActions.includes(bestAction)) {
      throw new Error(`${alertCtx}: acceptedActions must include bestAction "${bestAction}"`);
    }
  }

  return {
    id,
    title: requiredString(data, "title", alertCtx),
    severity,
    time: requiredString(data, "time", alertCtx),
    source: requiredString(data, "source", alertCtx),
    asset: requiredString(data, "asset", alertCtx),
    assetNodeId,
    description: requiredString(data, "description", alertCtx),
    logs,
    contextTabs: parseContextTabs(data.contextTabs, alertCtx),
    verdict,
    attackType,
    bestAction,
    acceptedActions,
    clueLines,
    explanation: requiredString(data, "explanation", alertCtx),
    timelineNote: requiredString(data, "timelineNote", alertCtx),
    lessonId: requiredString(data, "lessonId", alertCtx),
  };
}

/** Parses and strictly validates one SOC shift YAML document. */
export function parseNavbatShift(yamlText: string, expectedSlug?: string): NavbatShift {
  const raw = YAML.parse(yamlText) as unknown;
  const ctx = expectedSlug ? `Navbat "${expectedSlug}"` : "Navbat";
  const data = asRecord(raw, ctx);
  const slug = requiredString(data, "slug", ctx);
  if (expectedSlug && slug !== expectedSlug) {
    throw new Error(`${ctx}: slug "${slug}" does not match filename "${expectedSlug}"`);
  }

  const network = parseNetworkMap(data.network, `Navbat "${slug}"`);
  const nodeIds = new Set(network.nodes.map((n) => n.id));

  if (!Array.isArray(data.alerts) || data.alerts.length === 0) {
    throw new Error(`Navbat "${slug}": alerts list is required`);
  }
  const alertIds = new Set<string>();
  const alerts = data.alerts.map((entry, idx) => {
    const parsed = parseAlert(entry, idx, slug, nodeIds);
    if (alertIds.has(parsed.id)) {
      throw new Error(`Navbat "${slug}": duplicate alert id "${parsed.id}"`);
    }
    alertIds.add(parsed.id);
    return parsed;
  });

  return {
    slug,
    title: requiredString(data, "title", `Navbat "${slug}"`),
    organisation: requiredString(data, "organisation", `Navbat "${slug}"`),
    roleTitle: requiredString(data, "roleTitle", `Navbat "${slug}"`),
    difficulty: parseDifficulty(data, `Navbat "${slug}"`),
    estimatedMinutes: requiredNumber(data, "estimatedMinutes", `Navbat "${slug}"`),
    summary: requiredString(data, "summary", `Navbat "${slug}"`),
    briefing: requiredString(data, "briefing", `Navbat "${slug}"`),
    skills: requiredStringArray(data, "skills", `Navbat "${slug}"`),
    shiftStart: requiredString(data, "shiftStart", `Navbat "${slug}"`),
    network,
    alerts,
  };
}

function parseEvidenceFile(raw: unknown, idx: number, slug: string): EvidenceFile {
  const ctx = `Ish "${slug}" file #${idx + 1}`;
  const data = asRecord(raw, ctx);
  const id = requiredString(data, "id", ctx);
  const fileCtx = `Ish "${slug}" file "${id}"`;
  const kind = requiredString(data, "kind", fileCtx) as EvidenceFileKind;
  if (!EVIDENCE_FILE_KINDS.includes(kind)) {
    throw new Error(`${fileCtx}: unknown kind "${kind}"`);
  }
  return {
    id,
    name: requiredString(data, "name", fileCtx),
    kind,
    summary: requiredString(data, "summary", fileCtx),
    lines: requiredStringArray(data, "lines", fileCtx, true),
  };
}

function parseCaseQuestion(
  raw: unknown,
  idx: number,
  slug: string,
  fileIds: Set<string>,
): CaseQuestion {
  const ctx = `Ish "${slug}" question #${idx + 1}`;
  const data = asRecord(raw, ctx);
  const id = requiredString(data, "id", ctx);
  const qCtx = `Ish "${slug}" question "${id}"`;

  const kind = requiredString(data, "kind", qCtx);
  if (kind !== "text" && kind !== "choice") {
    throw new Error(`${qCtx}: kind must be "text" or "choice"`);
  }

  const sourceFileId = requiredString(data, "sourceFileId", qCtx);
  if (!fileIds.has(sourceFileId)) {
    throw new Error(`${qCtx}: sourceFileId "${sourceFileId}" not found in files`);
  }

  const answers = requiredStringArray(data, "answers", qCtx);
  let options: string[] | undefined;
  if (kind === "choice") {
    options = requiredStringArray(data, "options", qCtx);
    if (options.length < 2) {
      throw new Error(`${qCtx}: choice question requires at least 2 options`);
    }
    for (const ans of answers) {
      if (!options.includes(ans)) {
        throw new Error(`${qCtx}: answer "${ans}" is not in options`);
      }
    }
  }

  const rawHints = requiredStringArray(data, "hints", qCtx);
  if (rawHints.length !== 2) {
    throw new Error(`${qCtx}: hints must contain exactly 2 steps`);
  }

  const evidenceBacked =
    data.evidenceBacked === undefined
      ? kind === "text"
      : Boolean(data.evidenceBacked);

  return {
    id,
    prompt: requiredString(data, "prompt", qCtx),
    kind,
    placeholder: optionalString(data.placeholder),
    options,
    answers,
    evidenceBacked,
    sourceFileId,
    nudge: requiredString(data, "nudge", qCtx),
    hints: [rawHints[0], rawHints[1]],
    explain: requiredString(data, "explain", qCtx),
  };
}

function parseTimelineCards(raw: unknown, slug: string): TimelineCard[] {
  const ctx = `Ish "${slug}" timeline`;
  if (!Array.isArray(raw) || raw.length < 5 || raw.length > 6) {
    throw new Error(`${ctx}: timeline must contain 5 or 6 cards`);
  }
  const ids = new Set<string>();
  const orders = new Set<number>();

  const cards = raw.map((entry, idx) => {
    const cardCtx = `${ctx}[${idx}]`;
    const data = asRecord(entry, cardCtx);
    const id = requiredString(data, "id", cardCtx);
    if (ids.has(id)) throw new Error(`${ctx}: duplicate card id "${id}"`);
    ids.add(id);

    const order = requiredNumber(data, "order", cardCtx);
    if (!Number.isInteger(order) || order < 1 || order > raw.length) {
      throw new Error(`${cardCtx}: order must be integer 1..${raw.length}`);
    }
    if (orders.has(order)) {
      throw new Error(`${ctx}: duplicate order ${order}`);
    }
    orders.add(order);

    return {
      id,
      order,
      time: requiredString(data, "time", cardCtx),
      title: requiredString(data, "title", cardCtx),
      detail: requiredString(data, "detail", cardCtx),
    };
  });

  return cards.sort((a, b) => a.order - b.order);
}

function parseCaseReport(raw: unknown, slug: string): CaseReport {
  const ctx = `Ish "${slug}" report`;
  const data = asRecord(raw, ctx);
  return {
    summary: requiredString(data, "summary", ctx),
    defenses: requiredStringArray(data, "defenses", ctx),
    lessonIds: requiredStringArray(data, "lessonIds", ctx),
  };
}

/** Parses and strictly validates one investigation case YAML document. */
export function parseTergovCase(yamlText: string, expectedSlug?: string): TergovCase {
  const raw = YAML.parse(yamlText) as unknown;
  const ctx = expectedSlug ? `Ish "${expectedSlug}"` : "Ish";
  const data = asRecord(raw, ctx);
  const slug = requiredString(data, "slug", ctx);
  if (expectedSlug && slug !== expectedSlug) {
    throw new Error(`${ctx}: slug "${slug}" does not match filename "${expectedSlug}"`);
  }

  if (!Array.isArray(data.files) || data.files.length === 0) {
    throw new Error(`Ish "${slug}": files list is required`);
  }
  const fileIds = new Set<string>();
  const files = data.files.map((entry, idx) => {
    const file = parseEvidenceFile(entry, idx, slug);
    if (fileIds.has(file.id)) {
      throw new Error(`Ish "${slug}": duplicate file id "${file.id}"`);
    }
    fileIds.add(file.id);
    return file;
  });

  if (!Array.isArray(data.questions) || data.questions.length < 6 || data.questions.length > 9) {
    throw new Error(`Ish "${slug}": questions must contain 6 to 9 items`);
  }
  const qIds = new Set<string>();
  const questions = data.questions.map((entry, idx) => {
    const q = parseCaseQuestion(entry, idx, slug, fileIds);
    if (qIds.has(q.id)) {
      throw new Error(`Ish "${slug}": duplicate question id "${q.id}"`);
    }
    qIds.add(q.id);
    return q;
  });

  return {
    slug,
    title: requiredString(data, "title", `Ish "${slug}"`),
    organisation: requiredString(data, "organisation", `Ish "${slug}"`),
    difficulty: parseDifficulty(data, `Ish "${slug}"`),
    estimatedMinutes: requiredNumber(data, "estimatedMinutes", `Ish "${slug}"`),
    summary: requiredString(data, "summary", `Ish "${slug}"`),
    briefing: requiredString(data, "briefing", `Ish "${slug}"`),
    skills: requiredStringArray(data, "skills", `Ish "${slug}"`),
    files,
    questions,
    timeline: parseTimelineCards(data.timeline, slug),
    report: parseCaseReport(data.report, slug),
  };
}

const DIFFICULTY_RANK: Record<TergovDifficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

function listYamlSlugs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".yaml"))
    .map((file) => file.slice(0, -".yaml".length))
    .sort();
}

function readShift(slug: string, locale: Locale): NavbatShift {
  const uzbek = parseNavbatShift(fs.readFileSync(path.join(SHIFTS_DIR, `${slug}.yaml`), "utf-8"), slug);
  return withEnglish(locale, ["tergov", "navbat", `${slug}.yaml`], uzbek, (text) => {
    const english = parseNavbatShift(text, slug);
    const key = (s: NavbatShift) => s.alerts.map((a) => `${a.id}:${a.verdict}`).join();
    return key(english) === key(uzbek) ? english : uzbek;
  });
}

function readCase(slug: string, locale: Locale): TergovCase {
  const uzbek = parseTergovCase(fs.readFileSync(path.join(CASES_DIR, `${slug}.yaml`), "utf-8"), slug);
  return withEnglish(locale, ["tergov", "ish", `${slug}.yaml`], uzbek, (text) => {
    const english = parseTergovCase(text, slug);
    const key = (c: TergovCase) => c.questions.map((q) => q.id).join();
    return key(english) === key(uzbek) ? english : uzbek;
  });
}

export const getAllShifts = cachedListByLocale((locale): NavbatShift[] => {
  const shifts = listYamlSlugs(SHIFTS_DIR).map((slug) => readShift(slug, locale));
  return shifts.sort(
    (a, b) =>
      DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] ||
      a.alerts.length - b.alerts.length,
  );
});

export function getShiftBySlug(slug: string, locale: Locale = DEFAULT_LOCALE): NavbatShift | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  if (!fs.existsSync(path.join(SHIFTS_DIR, `${slug}.yaml`))) return null;
  return readShift(slug, locale);
}

export const getAllCases = cachedListByLocale((locale): TergovCase[] => {
  const CASE_ORDER = [
    "yoqolgan-baholar",
    "soxta-hisob-faktura",
    "tungi-mehmon",
    "sekin-server",
    "qulflangan-fayllar",
    "jim-oqim",
  ];
  const cases = listYamlSlugs(CASES_DIR).map((slug) => readCase(slug, locale));
  return cases.sort((a, b) => {
    const ai = CASE_ORDER.indexOf(a.slug);
    const bi = CASE_ORDER.indexOf(b.slug);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
  });
});

export function getCaseBySlug(slug: string, locale: Locale = DEFAULT_LOCALE): TergovCase | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  if (!fs.existsSync(path.join(CASES_DIR, `${slug}.yaml`))) return null;
  return readCase(slug, locale);
}

export function getTergovCounts(): {
  shifts: number;
  alerts: number;
  cases: number;
  questions: number;
} {
  const shifts = getAllShifts();
  const cases = getAllCases();
  return {
    shifts: shifts.length,
    alerts: shifts.reduce((sum, s) => sum + s.alerts.length, 0),
    cases: cases.length,
    questions: cases.reduce((sum, c) => sum + c.questions.length, 0),
  };
}
import { cachedListByLocale, withEnglish } from "@/lib/content-cache";
import { DEFAULT_LOCALE, type Locale } from "@/locales";

