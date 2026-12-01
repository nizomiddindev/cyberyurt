import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isCommandHint } from "@/lib/ctf/hint-command";
import { getAllServerChallenges, sha256Hex } from "@/lib/ctf/loader";
import { MemoryFileSystem } from "@/lib/terminal/memory-fs";
import { ShellSession } from "@/lib/terminal/shell";
import { decodeText } from "@/lib/terminal/types";

const BATCH_2_SLUGS = [
  "ruxsat-xatosi",
  "yashirin-cron",
  "zanjir-izlari",
  "sessiya-hisobi",
  "har-oninchi-qator",
  "izohdagi-api",
  "zaif-kuki",
  "sarlavha-qalqoni",
  "yol-buzilishi",
  "idor-izquvar",
  "ochiq-ftp",
  "port-taqillatish",
  "mayoq-signali",
  "ttl-sirli-iz",
  "arxiv-sahifa",
  "taxallus-izidan",
  "jadval-va-surat",
  "oxshash-domen",
  "dkim-va-spf",
  "yonaltirish-zanjiri",
] as const;

describe("CTF batch 2 (20 new challenges)", () => {
  const all = getAllServerChallenges();
  const bySlug = new Map(all.map((c) => [c.slug, c]));
  const batch2 = BATCH_2_SLUGS.map((slug) => bySlug.get(slug));

  it("includes all 20 batch-2 challenges with expected category and difficulty counts", () => {
    for (let i = 0; i < BATCH_2_SLUGS.length; i++) {
      expect(batch2[i], BATCH_2_SLUGS[i]).toBeDefined();
    }
    const items = batch2.filter((c): c is NonNullable<typeof c> => Boolean(c));
    expect(items).toHaveLength(20);

    const byCat = new Map<string, number>();
    const byDiff = new Map<string, number>();
    for (const c of items) {
      byCat.set(c.category, (byCat.get(c.category) ?? 0) + 1);
      byDiff.set(c.difficulty, (byDiff.get(c.difficulty) ?? 0) + 1);
    }

    expect(byCat.get("Linux")).toBe(5);
    expect(byCat.get("Veb")).toBe(5);
    expect(byCat.get("Tarmoq")).toBe(4);
    expect(byCat.get("OSINT")).toBe(3);
    expect(byCat.get("Fishing")).toBe(3);

    expect(byDiff.get("easy")).toBe(6);
    expect(byDiff.get("medium")).toBe(8);
    expect(byDiff.get("hard")).toBe(6);

    for (const c of items) {
      if (c.difficulty === "easy") {
        expect(c.points, c.slug).toBeGreaterThanOrEqual(100);
        expect(c.points, c.slug).toBeLessThanOrEqual(150);
      } else if (c.difficulty === "medium") {
        expect(c.points, c.slug).toBeGreaterThanOrEqual(200);
        expect(c.points, c.slug).toBeLessThanOrEqual(250);
      } else {
        expect(c.points, c.slug).toBeGreaterThanOrEqual(300);
        expect(c.points, c.slug).toBeLessThanOrEqual(400);
      }
    }
  });

  it("uses copyable-command h2 hints, clean Uzbek Latin orthography, and realistic files under 60 KB", () => {
    const items = batch2.filter((c): c is NonNullable<typeof c> => Boolean(c));
    for (const c of items) {
      expect(c.hints, c.slug).toHaveLength(2);
      expect(isCommandHint(c.hints[1]!.text), `${c.slug} h2: ${c.hints[1]!.text}`).toBe(true);
      expect(c.takeaway, c.slug).not.toBeNull();

      const allCopy = [
        c.title,
        c.description,
        c.hints[0]!.text,
        c.takeaway!.what,
        c.takeaway!.life,
        c.takeaway!.defend,
      ].join("\n");
      expect(allCopy, `${c.slug} Uzbek o‘/g‘ check`).not.toMatch(/[oOgG]'/);

      const dir = path.join(process.cwd(), "content", "challenges", c.categoryFolder, c.slug);
      expect(fs.existsSync(path.join(dir, "solve.sh")), c.slug).toBe(true);

      const filesDir = path.join(dir, "files");
      const fileNames = fs.readdirSync(filesDir);
      expect(fileNames.length, c.slug).toBeGreaterThanOrEqual(2);
      let totalBytes = 0;
      for (const name of fileNames) {
        const stat = fs.statSync(path.join(filesDir, name));
        expect(stat.isFile(), `${c.slug}/${name}`).toBe(true);
        totalBytes += stat.size;
      }
      expect(totalBytes, `${c.slug} size=${totalBytes}`).toBeLessThan(60 * 1024);
    }
  });

  it("never leaks plaintext flag prefixes or uses non-documentation IPs", () => {
    const sqlPath = path.join(process.cwd(), "supabase", "migrations", "014_ctf_batch_2.sql");
    const sql = fs.readFileSync(sqlPath, "utf-8");
    expect(sql).not.toContain("KIBER{");

    const allowedIp = /^(192\.0\.2\.|198\.51\.100\.|203\.0\.113\.|10\.|192\.168\.)/;
    const items = batch2.filter((c): c is NonNullable<typeof c> => Boolean(c));
    for (const c of items) {
      const dir = path.join(process.cwd(), "content", "challenges", c.categoryFolder, c.slug);
      const filesDir = path.join(dir, "files");
      for (const name of fs.readdirSync(filesDir)) {
        const text = fs.readFileSync(path.join(filesDir, name), "utf-8");
        expect(text, `${c.slug}/${name}`).not.toContain("KIBER{");
        for (const match of text.matchAll(/\b(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\b/g)) {
          expect(match[1], `${c.slug}/${name} IP ${match[1]}`).toMatch(allowedIp);
        }
      }
    }
  });

  it("produces the exact flag hash when running each challenge's copyable h2 hint in ShellSession", async () => {
    const items = batch2.filter((c): c is NonNullable<typeof c> => Boolean(c));
    for (const c of items) {
      const mem = new MemoryFileSystem("ali");
      await mem.init();
      const home = `/home/ali/challenges/${c.slug}`;
      await mem.mkdir(home, true);
      const filesDir = path.join(
        process.cwd(),
        "content",
        "challenges",
        c.categoryFolder,
        c.slug,
        "files",
      );
      for (const name of fs.readdirSync(filesDir)) {
        await mem.writeFile(
          `${home}/${name}`,
          new Uint8Array(fs.readFileSync(path.join(filesDir, name))),
        );
      }
      const shell = new ShellSession({ fs: mem, username: "ali" });
      await shell.execute(`cd ~/challenges/${c.slug}`);
      const res = await shell.execute(c.hints[1]!.text);
      expect(res.stderr, `${c.slug} h2 stderr`).toBe("");
      expect(sha256Hex(decodeText(res.stdout).trim()), c.slug).toBe(c.flagSha256);
    }
  });
});
