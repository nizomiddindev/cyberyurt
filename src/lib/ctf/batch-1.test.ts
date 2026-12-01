import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isCommandHint } from "@/lib/ctf/hint-command";
import { getAllServerChallenges, sha256Hex } from "@/lib/ctf/loader";
import { binaryDecode, sha256, xorDecode } from "@/lib/tools/codecs";

const BATCH_1_SLUGS = [
  "klub-kundaligi",
  "ikkilik-xabar",
  "polibiy-jadvali",
  "bitta-bayt-xor",
  "panjara-shifri",
  "tuzli-xesh",
  "yolgondakam-qatlam",
  "kitob-shifri",
  "ikki-kengaytma",
  "pochta-ilovasi",
  "brauzer-tarixi",
  "sehrli-bayt-ovi",
  "zaxira-farqi",
  "sochilgan-jurnal",
  "juft-almashtirish",
  "ikki-qismli-kalit",
  "jadval-almashtirish",
  "indeks-xor-qulf",
  "arifmetik-qulf",
  "holat-mashinasi",
] as const;

const CHALLENGES_ROOT = path.join(process.cwd(), "content", "challenges");

function dirSizeBytes(dir: string): number {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    total += entry.isDirectory() ? dirSizeBytes(full) : fs.statSync(full).size;
  }
  return total;
}

describe("CTF Batch 1 (20 challenges: Kriptografiya 8, Forensika 6, Reverse 6)", () => {
  const all = getAllServerChallenges();
  const bySlug = new Map(all.map((c) => [c.slug, c]));
  const batch = BATCH_1_SLUGS.map((slug) => {
    const item = bySlug.get(slug);
    expect(item, `Missing challenge ${slug}`).toBeDefined();
    return item!;
  });

  it("matches the exact category, difficulty, and point distribution", () => {
    const byCategory = new Map<string, number>();
    const byDifficulty = new Map<string, number>();

    for (const c of batch) {
      byCategory.set(c.category, (byCategory.get(c.category) ?? 0) + 1);
      byDifficulty.set(c.difficulty, (byDifficulty.get(c.difficulty) ?? 0) + 1);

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

    expect(byCategory.get("Kriptografiya")).toBe(8);
    expect(byCategory.get("Forensika")).toBe(6);
    expect(byCategory.get("Reverse")).toBe(6);
    expect(byDifficulty.get("easy")).toBe(6);
    expect(byDifficulty.get("medium")).toBe(8);
    expect(byDifficulty.get("hard")).toBe(6);
  });

  it("has 2 hints with copyable command h2, realistic multi-file sets under 60 KB, and clean Uzbek typography", () => {
    for (const c of batch) {
      expect(c.hints, c.slug).toHaveLength(2);
      expect(isCommandHint(c.hints[1].text), `${c.slug} h2 should match isCommandHint`).toBe(true);
      expect(c.files.length, `${c.slug} should have multiple realistic files`).toBeGreaterThanOrEqual(3);

      const dir = path.join(CHALLENGES_ROOT, c.categoryFolder, c.slug);
      expect(dirSizeBytes(dir), `${c.slug} exceeds 60 KB`).toBeLessThan(60 * 1024);
      expect(fs.existsSync(path.join(dir, "solve.sh")), c.slug).toBe(true);

      const rawYaml = fs.readFileSync(path.join(dir, "challenge.yaml"), "utf-8");
      const prose = [
        c.title,
        c.description,
        c.hints[0].text.replace(/'[^']*\/g'/g, ""),
        c.takeaway?.what ?? "",
        c.takeaway?.life ?? "",
        c.takeaway?.defend ?? "",
      ].join("\n");
      expect(prose, `${c.slug} uses straight apostrophe in o'/g'`).not.toMatch(/[oOgG]'/);
      expect(rawYaml, `${c.slug} leaks plaintext prefix`).not.toContain("KIBER{");
    }
  });

  it("never contains plaintext KIBER{ in files, scripts, or SQL migration", () => {
    const sql = fs.readFileSync(
      path.join(process.cwd(), "supabase", "migrations", "013_ctf_batch_1.sql"),
      "utf-8",
    );
    expect(sql).not.toContain("KIBER{");

    for (const c of batch) {
      expect(sql).toContain(`('${c.slug}', '${c.flagSha256}', ${c.points},`);
      const dir = path.join(CHALLENGES_ROOT, c.categoryFolder, c.slug);
      for (const name of ["challenge.yaml", "generate.py", "solve.py", "solve.sh"]) {
        const text = fs.readFileSync(path.join(dir, name), "utf-8");
        expect(text, `${c.slug}/${name}`).not.toContain("KIBER{");
      }
      const filesDir = path.join(dir, "files");
      for (const f of fs.readdirSync(filesDir)) {
        const buf = fs.readFileSync(path.join(filesDir, f));
        expect(buf.includes(Buffer.from("KIBER{")), `${c.slug}/files/${f}`).toBe(false);
      }
    }
  });

  it("also works cleanly with /asboblar codecs on binary, single-byte XOR, and salted SHA-256", async () => {
    const binSignal = fs.readFileSync(
      path.join(CHALLENGES_ROOT, "kriptografiya", "ikkilik-xabar", "files", "signal.txt"),
      "utf-8",
    );
    const binLine = binSignal.split(/\r?\n/).find((l) => l.startsWith("KOD: "))!;
    const binDecoded = binaryDecode(binLine.slice("KOD: ".length));
    expect(sha256Hex(binDecoded)).toBe(bySlug.get("ikkilik-xabar")!.flagSha256);

    const xorLog = fs.readFileSync(
      path.join(CHALLENGES_ROOT, "kriptografiya", "bitta-bayt-xor", "files", "hisobot.log"),
      "utf-8",
    );
    const xorLine = xorLog.split(/\r?\n/).find((l) => l.startsWith("XOR_HEX="))!;
    const xorDecoded = xorDecode(xorLine.slice("XOR_HEX=".length), "U");
    expect(sha256Hex(xorDecoded)).toBe(bySlug.get("bitta-bayt-xor")!.flagSha256);

    const hashTxt = fs.readFileSync(
      path.join(CHALLENGES_ROOT, "kriptografiya", "tuzli-xesh", "files", "hash.txt"),
      "utf-8",
    );
    const expectedHash = hashTxt.match(/^SHA256=([0-9a-f]{64})$/m)?.[1];
    expect(await sha256("yurt26:kitob_siri")).toBe(expectedHash);
  });

  it("ensures medium and hard challenges cannot be solved trivially with raw grep or strings", () => {
    for (const c of batch) {
      if (c.difficulty === "easy") continue;
      const filesDir = path.join(CHALLENGES_ROOT, c.categoryFolder, c.slug, "files");
      for (const f of fs.readdirSync(filesDir)) {
        const raw = fs.readFileSync(path.join(filesDir, f)).toString("latin1");
        const tokens = raw.match(/[ -~]{4,}/g) ?? [];
        for (const tok of tokens) {
          expect(sha256Hex(tok.trim()), `${c.slug}/${f} leaked raw token`).not.toBe(c.flagSha256);
        }
      }
    }
  });
});
