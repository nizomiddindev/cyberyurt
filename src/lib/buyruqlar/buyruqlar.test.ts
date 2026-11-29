import { describe, expect, it } from "vitest";
import { getBuyruqlar, parseBuyruqlar } from "@/lib/buyruqlar/loader";
import { COMMAND_NAMES } from "@/lib/terminal/commands";
import { MemoryFileSystem } from "@/lib/terminal/memory-fs";
import { ShellSession } from "@/lib/terminal/shell";
import { decodeText } from "@/lib/terminal/types";

describe("Buyruqlar cheat sheet", () => {
  const items = getBuyruqlar();

  it("includes every registered shell command and no unknown ones", () => {
    const documented = new Set(items.map((item) => item.name));
    const registered = new Set<string>(COMMAND_NAMES);

    const missing = [...registered].filter((name) => !documented.has(name));
    const extra = [...documented].filter((name) => !registered.has(name));

    expect(missing).toEqual([]);
    expect(extra).toEqual([]);
  });

  it("matches real ShellSession output for every command example", async () => {
    for (const item of items) {
      const fs = new MemoryFileSystem("ali");
      await fs.init();
      const shell = new ShellSession({ fs, username: "ali" });

      const result = await shell.execute(item.example);
      const actual = (
        result.display ?? `${decodeText(result.stdout)}${result.stderr}`
      ).trimEnd();
      const expected = item.output.trimEnd();

      expect(actual, `${item.name}: $ ${item.example}`).toBe(expected);
    }
  });

  it("uses U+2018 apostrophe in Uzbek o‘ and g‘ and rejects broken YAML", () => {
    for (const item of items) {
      expect(item.summary, item.name).not.toMatch(/[oOgG]'/);
    }
    expect(() => parseBuyruqlar("- name: x\n  group: bad\n  summary: a\n  example: ls\n  output: ''")).toThrow(
      /unknown group/,
    );
    expect(() =>
      parseBuyruqlar(
        "- name: ls\n  group: fayllar\n  summary: a\n  example: ls\n  output: ''\n- name: ls\n  group: fayllar\n  summary: b\n  example: ls\n  output: ''",
      ),
    ).toThrow(/duplicate/);
  });
});
