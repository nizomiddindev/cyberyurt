import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import YAML from "yaml";
import { sha256Hex } from "@/lib/ctf/loader";
import { MemoryFileSystem } from "@/lib/terminal/memory-fs";
import { ShellSession } from "@/lib/terminal/shell";
import { decodeText } from "@/lib/terminal/types";

/**
 * Proof that a challenge is solvable in the browser terminal alone.
 *
 * A challenge folder may contain `solve.sh`: one CyberYurt shell command per
 * line (lines starting with # are notes). The commands run in our real
 * ShellSession inside ~/challenges/<slug>/; the LAST command must print the
 * flag. No JavaScript or Python may help, so a green test means a student can
 * do exactly the same by typing.
 */
const ROOTS = ["content/challenges", "content/challenges-draft"].map((p) =>
  path.join(process.cwd(), ...p.split("/")),
);

interface Solvable {
  slug: string;
  dir: string;
  flagSha256: string;
  commands: string[];
}

function findSolvable(): Solvable[] {
  const found: Solvable[] = [];
  for (const root of ROOTS) {
    for (const cat of fs.readdirSync(root, { withFileTypes: true })) {
      if (!cat.isDirectory()) continue;
      for (const entry of fs.readdirSync(path.join(root, cat.name), { withFileTypes: true })) {
        const dir = path.join(root, cat.name, entry.name);
        const script = path.join(dir, "solve.sh");
        if (!entry.isDirectory() || !fs.existsSync(script)) continue;
        const yaml = YAML.parse(fs.readFileSync(path.join(dir, "challenge.yaml"), "utf-8")) as {
          flag_sha256: string;
        };
        found.push({
          slug: entry.name,
          dir,
          flagSha256: yaml.flag_sha256,
          commands: fs
            .readFileSync(script, "utf-8")
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter((l) => l && !l.startsWith("#")),
        });
      }
    }
  }
  return found;
}

async function runInShell(challenge: Solvable): Promise<string> {
  const mem = new MemoryFileSystem("ali");
  await mem.init();
  const home = `/home/ali/challenges/${challenge.slug}`;
  await mem.mkdir(home, true);
  const filesDir = path.join(challenge.dir, "files");
  for (const name of fs.readdirSync(filesDir)) {
    await mem.writeFile(`${home}/${name}`, new Uint8Array(fs.readFileSync(path.join(filesDir, name))));
  }
  const shell = new ShellSession({ fs: mem, username: "ali" });
  await shell.execute(`cd ~/challenges/${challenge.slug}`);
  let last = "";
  for (const command of challenge.commands) {
    const result = await shell.execute(command);
    last = decodeText(result.stdout).trim();
  }
  return last;
}

describe("solve.sh: challenges are solvable with the browser shell only", () => {
  const challenges = findSolvable();

  it("never contains a plaintext flag", () => {
    for (const c of challenges) {
      expect(c.commands.join("\n"), c.slug).not.toContain("KIBER{");
      expect(c.commands.length, c.slug).toBeGreaterThan(0);
    }
  });

  it.each(challenges.map((c) => [c.slug, c] as const))("%s", async (_slug, challenge) => {
    expect(sha256Hex(await runInShell(challenge))).toBe(challenge.flagSha256);
  });
});
