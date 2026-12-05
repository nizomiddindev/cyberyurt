import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { cachedListByLocale, withEnglish } from "@/lib/content-cache";
import {
  COMMAND_GROUPS,
  type CommandCheatsheetItem,
  type CommandGroup,
} from "@/lib/buyruqlar/types";

const FILE = path.join(process.cwd(), "content", "buyruqlar", "buyruqlar.yaml");

function requireText(data: Record<string, unknown>, key: string, id: string): string {
  const value = data[key] === undefined || data[key] === null ? "" : String(data[key]).trim();
  if (!value) throw new Error(`Buyruqlar "${id}": "${key}" is required`);
  return value;
}

export function parseBuyruqlar(yamlText: string): CommandCheatsheetItem[] {
  const raw = YAML.parse(yamlText) as unknown;
  if (!Array.isArray(raw)) {
    throw new Error("Buyruqlar: expected a list of commands");
  }

  const seen = new Set<string>();
  return raw.map((entry, idx) => {
    const data = (entry ?? {}) as Record<string, unknown>;
    const name = requireText(data, "name", `#${idx + 1}`);
    if (seen.has(name)) {
      throw new Error(`Buyruqlar: duplicate command "${name}"`);
    }
    seen.add(name);

    const group = requireText(data, "group", name) as CommandGroup;
    if (!COMMAND_GROUPS.includes(group)) {
      throw new Error(`Buyruqlar "${name}": unknown group "${group}"`);
    }

    if (typeof data.output !== "string") {
      throw new Error(`Buyruqlar "${name}": "output" must be a string`);
    }

    return {
      name,
      group,
      summary: requireText(data, "summary", name),
      example: requireText(data, "example", name),
      output: data.output.replace(/\r\n/g, "\n"),
    };
  });
}

export const getBuyruqlar = cachedListByLocale((locale): CommandCheatsheetItem[] => {
  const uzbek = parseBuyruqlar(fs.readFileSync(FILE, "utf-8"));
  return withEnglish(locale, ["buyruqlar", "buyruqlar.yaml"], uzbek, (text) => {
    const english = parseBuyruqlar(text);
    const key = (list: CommandCheatsheetItem[]) => list.map((c) => c.name + c.example).join();
    return key(english) === key(uzbek) ? english : uzbek;
  });
});
