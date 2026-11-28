import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import YAML from "yaml";
import { sha256Hex } from "@/lib/ctf/loader";
import { MemoryFileSystem } from "@/lib/terminal/memory-fs";
import { ShellSession } from "@/lib/terminal/shell";
import { decodeText } from "@/lib/terminal/types";

const REVERSE_DIR = path.join(process.cwd(), "content", "challenges", "reverse");

function readChallenge(slug: string) {
  const dir = path.join(REVERSE_DIR, slug);
  const data = YAML.parse(fs.readFileSync(path.join(dir, "challenge.yaml"), "utf-8")) as {
    flag_sha256: string;
    points: number;
    category: string;
  };
  return { dir, data };
}

async function mount(slug: string): Promise<ShellSession> {
  const { dir } = readChallenge(slug);
  const mem = new MemoryFileSystem("ali");
  await mem.init();
  const target = `/home/ali/challenges/${slug}`;
  await mem.mkdir(target, true);
  for (const name of fs.readdirSync(path.join(dir, "files"))) {
    await mem.writeFile(`${target}/${name}`, new Uint8Array(fs.readFileSync(path.join(dir, "files", name))));
  }
  const shell = new ShellSession({ fs: mem, username: "ali" });
  expect((await shell.execute(`cd ~/challenges/${slug}`)).exitCode).toBe(0);
  return shell;
}

const out = async (shell: ShellSession, cmd: string) => decodeText((await shell.execute(cmd)).stdout);

describe("Reverse challenges are solvable with the browser shell only", () => {
  it("parol-qayerda: file -> strings -> grep -> base64 -d", async () => {
    const shell = await mount("parol-qayerda");
    expect(await out(shell, "file kirish")).toContain("ELF");
    const line = await out(shell, "strings kirish | grep SECRET");
    const b64 = line.match(/SECRET_B64=([A-Za-z0-9+/=]+)/)?.[1] ?? "";
    const flag = await out(shell, `echo ${b64} | base64 -d`);
    expect(sha256Hex(flag.trim())).toBe(readChallenge("parol-qayerda").data.flag_sha256);
  });

  it("teskari-tekshiruv: read qulf.asm, then undo rot13+reverse with rev and tr", async () => {
    const shell = await mount("teskari-tekshiruv");
    const asm = await out(shell, "cat qulf.asm");
    expect(asm).toContain("call    rot13");
    expect(asm.indexOf("rot13")).toBeLessThan(asm.indexOf("teskari  "));
    const line = await out(shell, "strings qulf | grep KUTILGAN");
    const value = line.trim().replace("KUTILGAN=", "");
    const flag = await out(shell, `echo '${value}' | rev | tr A-Za-z N-ZA-Mn-za-m`);
    expect(sha256Hex(flag.trim())).toBe(readChallenge("teskari-tekshiruv").data.flag_sha256);
  });

  it("strings only shows the program texts (no random noise lines)", async () => {
    const shell = await mount("parol-qayerda");
    const lines = (await out(shell, "strings kirish")).trim().split("\n");
    expect(lines.length).toBeLessThanOrEqual(8);
  });

  it("007 migration matches both challenge.yaml files and has no plaintext flag", () => {
    const sql = fs.readFileSync(
      path.join(process.cwd(), "supabase", "migrations", "007_reverse_challenges.sql"),
      "utf-8",
    );
    for (const slug of ["parol-qayerda", "teskari-tekshiruv"]) {
      const { data } = readChallenge(slug);
      expect(data.category).toBe("Reverse");
      expect(sql).toContain(`('${slug}', '${data.flag_sha256}', ${data.points},`);
    }
    expect(sql).not.toMatch(/KIBER\{/);
  });
});
