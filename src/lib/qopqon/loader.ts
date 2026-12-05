import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { cachedListByLocale, withEnglish } from "@/lib/content-cache";
import {
  QOPQON_KINDS,
  type QopqonCase,
  type QopqonKind,
  type QopqonPart,
} from "@/lib/qopqon/types";

const FILE = path.join(process.cwd(), "content", "qopqon", "vaziyatlar.yaml");

function optional(value: unknown): string | undefined {
  const text = value === undefined || value === null ? "" : String(value).trim();
  return text || undefined;
}

function required(data: Record<string, unknown>, key: string, id: string): string {
  const text = optional(data[key]);
  if (!text) throw new Error(`Qopqon "${id}": "${key}" is required`);
  return text;
}

/** Reads and checks content/qopqon/vaziyatlar.yaml; throws a clear error when it is wrong. */
export function parseQopqonCases(yamlText: string): QopqonCase[] {
  const raw = YAML.parse(yamlText) as unknown;
  if (!Array.isArray(raw)) throw new Error("Qopqon: expected a list of cases");
  const ids = new Set<string>();

  return raw.map((entry, index) => {
    const data = (entry ?? {}) as Record<string, unknown>;
    const id = optional(data.id) ?? `#${index + 1}`;
    if (ids.has(id)) throw new Error(`Qopqon: duplicate id "${id}"`);
    ids.add(id);

    const kind = required(data, "kind", id) as QopqonKind;
    if (!QOPQON_KINDS.includes(kind)) throw new Error(`Qopqon "${id}": unknown kind "${kind}"`);
    const verdict = required(data, "verdict", id);
    if (verdict !== "xavfli" && verdict !== "xavfsiz") {
      throw new Error(`Qopqon "${id}": verdict must be xavfli or xavfsiz`);
    }
    if (!Array.isArray(data.body) || data.body.length === 0) {
      throw new Error(`Qopqon "${id}": body is required`);
    }
    const body: QopqonPart[] = data.body.map((part) => {
      const piece = (part ?? {}) as Record<string, unknown>;
      // Spaces at the ends matter here, so this text is not trimmed.
      const text = String(piece.text ?? "");
      if (!text) throw new Error(`Qopqon "${id}": empty body part`);
      return { text, clue: optional(piece.clue) };
    });

    return {
      id,
      kind,
      verdict,
      context: required(data, "context", id),
      from: required(data, "from", id),
      fromClue: optional(data.fromClue),
      address: optional(data.address),
      addressClue: optional(data.addressClue),
      subject: optional(data.subject),
      subjectClue: optional(data.subjectClue),
      body,
      explain: required(data, "explain", id),
    };
  });
}

export const getQopqonCases = cachedListByLocale((locale): QopqonCase[] => {
  const uzbek = parseQopqonCases(fs.readFileSync(FILE, "utf-8"));
  return withEnglish(locale, ["qopqon", "vaziyatlar.yaml"], uzbek, (text) => {
    const english = parseQopqonCases(text);
    const sameIds = english.map((c) => `${c.id}:${c.verdict}`).join() === uzbek.map((c) => `${c.id}:${c.verdict}`).join();
    return sameIds ? english : uzbek;
  });
});
