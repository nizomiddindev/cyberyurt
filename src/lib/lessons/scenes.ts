/**
 * Animated lesson scenes (`::scene <kind>` blocks in lesson Markdown).
 *
 * A scene shows the story instead of only telling it: a group chat where a
 * suspicious file arrives, a file name being "scanned", folders opening into a
 * path, commands typing themselves in a terminal, a security monitor during an
 * attack. Everything is drawn from code (no image files), and every text is
 * plain Uzbek in the Markdown so it stays editable.
 *
 * This module only parses and validates the YAML; the drawing lives in
 * src/components/ui/scenes/.
 */
import YAML from "yaml";

export interface ChatSceneMessage {
  from: string;
  text?: string;
  /** Attached file shown as a document card. */
  file?: { name: string; size?: string };
  /** Message written by the student (right side). */
  me?: boolean;
  /** When this message appears, mark this text inside the latest attached file name. */
  mark?: string;
}

export interface ChatScene {
  kind: "chat";
  title: string;
  subtitle?: string;
  /** Time of the first message ("21:40"); each next message is one minute later. */
  time?: string;
  messages: ChatSceneMessage[];
}

/** "21:40" + n minutes -> "21:4n" (wraps past midnight). */
export function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(":").map(Number);
  const total = (((h * 60 + m + minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export interface FileScene {
  kind: "file";
  /** Full file name, e.g. vazifa.pdf.exe */
  name: string;
  /** What it pretends to be ("PDF hujjat"). */
  looks: string;
  /** What it really is ("Ishga tushadigan dastur"). */
  really: string;
  note?: string;
}

export interface PathScene {
  kind: "path";
  /** Absolute path, e.g. /home/ali/dars.txt */
  path: string;
  /** Optional caption for each segment ("/", "home", "ali", "dars.txt"). */
  notes: Record<string, string>;
}

export interface TerminalSceneLine {
  cmd: string;
  out?: string;
  note?: string;
  /** Overrides the scene prompt for this line (e.g. before ssh). */
  prompt?: string;
}

export interface TerminalScene {
  kind: "terminal";
  prompt: string;
  title?: string;
  lines: TerminalSceneLine[];
}

export interface MonitorScene {
  kind: "monitor";
  title: string;
  time: string;
  metric: string;
  from: number;
  to: number;
  alert: string;
  action: string;
  result: string;
}

export type SceneSpec = ChatScene | FileScene | PathScene | TerminalScene | MonitorScene;

export const SCENE_KINDS = ["chat", "file", "path", "terminal", "monitor"] as const;
export type SceneKind = (typeof SCENE_KINDS)[number];

export function isSceneKind(value: string): value is SceneKind {
  return (SCENE_KINDS as readonly string[]).includes(value);
}

function str(value: unknown): string {
  return value === undefined || value === null ? "" : String(value).trim();
}

function requireStr(obj: Record<string, unknown>, key: string, kind: string): string {
  const value = str(obj[key]);
  if (!value) throw new Error(`::scene ${kind}: "${key}" is required`);
  return value;
}

/** Parse and validate the YAML inside `::scene <kind>` ... `::end`. Throws a clear error. */
export function parseSceneSpec(kind: string, yamlText: string): SceneSpec {
  if (!isSceneKind(kind)) {
    throw new Error(`::scene: unknown kind "${kind}" (use one of: ${SCENE_KINDS.join(", ")})`);
  }
  const raw = (YAML.parse(yamlText) ?? {}) as Record<string, unknown>;
  if (typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error(`::scene ${kind}: expected YAML key/value pairs`);
  }

  switch (kind) {
    case "chat": {
      const list = raw.messages;
      if (!Array.isArray(list) || list.length === 0) {
        throw new Error(`::scene chat: "messages" must be a non-empty list`);
      }
      const messages = list.map((item, i) => {
        const m = (item ?? {}) as Record<string, unknown>;
        const from = requireStr(m, "from", "chat");
        const text = str(m.text) || undefined;
        const fileName = str(m.file);
        if (!text && !fileName) {
          throw new Error(`::scene chat: message #${i + 1} needs "text" or "file"`);
        }
        return {
          from,
          text,
          file: fileName ? { name: fileName, size: str(m.size) || undefined } : undefined,
          me: m.me === true,
          mark: str(m.mark) || undefined,
        } satisfies ChatSceneMessage;
      });
      messages.forEach((m, i) => {
        if (!m.mark) return;
        const lastFile = [...messages.slice(0, i + 1)].reverse().find((x) => x.file)?.file;
        if (!lastFile || !lastFile.name.includes(m.mark)) {
          throw new Error(
            `::scene chat: message #${i + 1} marks "${m.mark}" but no earlier file name contains it`,
          );
        }
      });
      const time = str(raw.time) || undefined;
      if (time && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)) {
        throw new Error(`::scene chat: "time" must look like 21:40`);
      }
      return {
        kind,
        title: requireStr(raw, "title", "chat"),
        subtitle: str(raw.subtitle) || undefined,
        time,
        messages,
      };
    }

    case "file": {
      const name = requireStr(raw, "name", "file");
      if (!name.includes(".") || name.endsWith(".")) {
        throw new Error(`::scene file: "name" must contain an extension (e.g. vazifa.pdf.exe)`);
      }
      return {
        kind,
        name,
        looks: requireStr(raw, "looks", "file"),
        really: requireStr(raw, "really", "file"),
        note: str(raw.note) || undefined,
      };
    }

    case "path": {
      const path = requireStr(raw, "path", "path");
      if (!path.startsWith("/") || path.length < 2 || path.includes("//")) {
        throw new Error(`::scene path: "path" must be an absolute path like /home/ali/dars.txt`);
      }
      const notesRaw = (raw.notes ?? {}) as Record<string, unknown>;
      const notes: Record<string, string> = {};
      for (const [key, value] of Object.entries(notesRaw)) notes[key] = str(value);
      return { kind, path, notes };
    }

    case "terminal": {
      const list = raw.lines;
      if (!Array.isArray(list) || list.length === 0) {
        throw new Error(`::scene terminal: "lines" must be a non-empty list`);
      }
      return {
        kind,
        prompt: requireStr(raw, "prompt", "terminal"),
        title: str(raw.title) || undefined,
        lines: list.map((item) => {
          const l = (item ?? {}) as Record<string, unknown>;
          return {
            cmd: requireStr(l, "cmd", "terminal"),
            out: str(l.out) || undefined,
            note: str(l.note) || undefined,
            prompt: str(l.prompt) || undefined,
          };
        }),
      };
    }

    case "monitor": {
      const from = Number(raw.from);
      const to = Number(raw.to);
      if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) {
        throw new Error(`::scene monitor: "from" and "to" must be numbers with to > from`);
      }
      return {
        kind,
        title: requireStr(raw, "title", "monitor"),
        time: requireStr(raw, "time", "monitor"),
        metric: requireStr(raw, "metric", "monitor"),
        from,
        to,
        alert: requireStr(raw, "alert", "monitor"),
        action: requireStr(raw, "action", "monitor"),
        result: requireStr(raw, "result", "monitor"),
      };
    }
  }
}

/** Path segments shown one by one: "/", "home", "ali", "dars.txt". */
export function pathSegments(path: string): string[] {
  return ["/", ...path.split("/").filter(Boolean)];
}

/** "vazifa.pdf.exe" -> base "vazifa", fake ".pdf", real ".exe" */
export function splitFileName(name: string): { base: string; fake: string[]; ext: string } {
  const parts = name.split(".");
  const ext = `.${parts.pop()}`;
  const [base, ...rest] = parts;
  return { base: base ?? "", fake: rest.map((p) => `.${p}`), ext };
}

/** How many animation beats a scene has (the player steps 0..beats). */
export function sceneBeats(scene: SceneSpec): number {
  switch (scene.kind) {
    case "chat":
      return scene.messages.length;
    case "file":
      return 4;
    case "path":
      return pathSegments(scene.path).length;
    case "terminal":
      return scene.lines.length;
    case "monitor":
      return 5;
  }
}

/** Milliseconds to stay on beat `index` before showing the next one. */
export function sceneBeatDuration(scene: SceneSpec, index: number): number {
  switch (scene.kind) {
    case "chat": {
      const m = scene.messages[index];
      const length = (m?.text?.length ?? 0) + (m?.file ? 30 : 0);
      return 1100 + Math.min(2600, length * 38);
    }
    case "file":
      return [1500, 1900, 2200, 2400][index] ?? 2000;
    case "path":
      return 1700;
    case "terminal": {
      const l = scene.lines[index];
      const outLines = l?.out ? l.out.split("\n").length : 0;
      return 900 + (l?.cmd.length ?? 0) * 60 + outLines * 350 + (l?.note ? 900 : 0);
    }
    case "monitor":
      return [1600, 2600, 2200, 2200, 2400][index] ?? 2000;
  }
}
