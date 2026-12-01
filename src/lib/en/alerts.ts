import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { cachedList } from "@/lib/content-cache";
import {
  ALERT_SEVERITIES,
  ALERT_VERDICTS,
  type AlertContextItem,
  type AlertContextTab,
  type AlertSeverity,
  type AlertVerdict,
} from "@/lib/tergov/types";

const EN_ALERTS_FILE = path.join(process.cwd(), "content", "en", "alerts.yaml");
const CONTEXT_TONES = ["neutral", "warn", "bad", "ok"] as const;

export interface EnSocAlert {
  id: string;
  title: string;
  severity: AlertSeverity;
  time: string;
  source: string;
  asset: string;
  description: string;
  logs: string[];
  contextTabs: AlertContextTab[];
  verdict: AlertVerdict;
  clueLines: number[];
  explanation: string;
  takeaway: string;
}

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

function parseContextTabs(raw: unknown, ctx: string): AlertContextTab[] {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > 4) {
    throw new Error(`${ctx}: contextTabs must contain 1 to 4 tabs`);
  }
  const seen = new Set<string>();
  return raw.map((entry, idx) => {
    const tabCtx = `${ctx}.contextTabs[${idx}]`;
    const data = asRecord(entry, tabCtx);
    const id = requiredString(data, "id", tabCtx);
    if (seen.has(id)) {
      throw new Error(`${ctx}: duplicate contextTab id "${id}"`);
    }
    seen.add(id);

    if (!Array.isArray(data.items) || data.items.length === 0) {
      throw new Error(`${tabCtx}: items must be non-empty`);
    }

    const items: AlertContextItem[] = data.items.map((rawItem, itemIdx) => {
      const itemCtx = `${tabCtx}.items[${itemIdx}]`;
      const itemData = asRecord(rawItem, itemCtx);
      const tone = optionalString(itemData.tone) as
        | AlertContextItem["tone"]
        | undefined;
      if (tone && !CONTEXT_TONES.includes(tone)) {
        throw new Error(`${itemCtx}: unknown tone "${tone}"`);
      }
      return {
        label: requiredString(itemData, "label", itemCtx),
        value: requiredString(itemData, "value", itemCtx),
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

/** Parses and strictly validates the English showcase SOC alerts YAML. */
export function parseEnSocAlerts(yamlText: string): EnSocAlert[] {
  const raw = YAML.parse(yamlText) as unknown;
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error("English alerts: expected a non-empty list");
  }

  const ids = new Set<string>();

  return raw.map((entry, idx) => {
    const baseCtx = `English alert #${idx + 1}`;
    const data = asRecord(entry, baseCtx);
    const id = requiredString(data, "id", baseCtx);
    if (ids.has(id)) {
      throw new Error(`English alerts: duplicate id "${id}"`);
    }
    ids.add(id);

    const ctx = `English alert "${id}"`;
    const severity = requiredString(data, "severity", ctx) as AlertSeverity;
    if (!ALERT_SEVERITIES.includes(severity)) {
      throw new Error(`${ctx}: unknown severity "${severity}"`);
    }

    const verdict = requiredString(data, "verdict", ctx) as AlertVerdict;
    if (!ALERT_VERDICTS.includes(verdict)) {
      throw new Error(`${ctx}: verdict must be "hujum" or "yolgon"`);
    }

    if (!Array.isArray(data.logs) || data.logs.length < 4 || data.logs.length > 12) {
      throw new Error(`${ctx}: logs must contain 4 to 12 lines`);
    }
    const logs = data.logs.map((line, lineIdx) => {
      const text = String(line ?? "");
      if (!text.trim()) {
        throw new Error(`${ctx}: logs[${lineIdx}] cannot be empty`);
      }
      return text;
    });

    if (!Array.isArray(data.clueLines) || data.clueLines.length === 0) {
      throw new Error(`${ctx}: clueLines must be a non-empty list`);
    }
    const clueLines = data.clueLines.map((val, clueIdx) => {
      const num = typeof val === "number" ? val : Number(val);
      if (!Number.isInteger(num) || num < 1 || num > logs.length) {
        throw new Error(
          `${ctx}: clueLines[${clueIdx}] (${String(val)}) out of range 1..${logs.length}`,
        );
      }
      return num;
    });

    return {
      id,
      title: requiredString(data, "title", ctx),
      severity,
      time: requiredString(data, "time", ctx),
      source: requiredString(data, "source", ctx),
      asset: requiredString(data, "asset", ctx),
      description: requiredString(data, "description", ctx),
      logs,
      contextTabs: parseContextTabs(data.contextTabs, ctx),
      verdict,
      clueLines,
      explanation: requiredString(data, "explanation", ctx),
      takeaway: requiredString(data, "takeaway", ctx),
    };
  });
}

export const getEnSocAlerts = cachedList((): EnSocAlert[] => {
  return parseEnSocAlerts(fs.readFileSync(EN_ALERTS_FILE, "utf-8"));
});
