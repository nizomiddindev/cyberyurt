import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cachedByLocale, withEnglish } from "@/lib/content-cache";

describe("English content fallback", () => {
  let dir: string;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "cy-en-"));
    fs.mkdirSync(path.join(dir, "content", "en"), { recursive: true });
    vi.spyOn(process, "cwd").mockReturnValue(dir);
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it("keeps Uzbek for the Uzbek interface even when an English file exists", () => {
    fs.writeFileSync(path.join(dir, "content", "en", "a.txt"), "hello");
    expect(withEnglish("uz", ["a.txt"], "salom", (raw) => raw)).toBe("salom");
  });

  it("uses the English file when it exists and parses", () => {
    fs.writeFileSync(path.join(dir, "content", "en", "a.txt"), "hello");
    expect(withEnglish("en", ["a.txt"], "salom", (raw) => raw)).toBe("hello");
  });

  it("falls back to Uzbek when the English file is missing or broken", () => {
    expect(withEnglish("en", ["missing.txt"], "salom", (raw) => raw)).toBe("salom");
    fs.writeFileSync(path.join(dir, "content", "en", "bad.txt"), "x");
    const broken = () => {
      throw new Error("bad yaml");
    };
    expect(withEnglish("en", ["bad.txt"], "salom", broken)).toBe("salom");
  });

  it("keeps a separate value per language, Uzbek by default", () => {
    const read = cachedByLocale((locale) => `value-${locale}`);
    expect(read()).toBe("value-uz");
    expect(read("en")).toBe("value-en");
  });
});
