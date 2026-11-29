import crypto from "node:crypto";
import { beforeEach, describe, expect, it } from "vitest";
import { md5Bytes, sha256Bytes } from "@/lib/terminal/commands/extra";
import { MemoryFileSystem } from "@/lib/terminal/memory-fs";
import { ShellSession } from "@/lib/terminal/shell";
import { decodeText, encodeText } from "@/lib/terminal/types";

async function createShell(): Promise<ShellSession> {
  const fs = new MemoryFileSystem("ali");
  await fs.init();
  return new ShellSession({ fs, username: "ali", allowedOrigin: "http://localhost:3000" });
}

async function run(shell: ShellSession, cmd: string) {
  const r = await shell.execute(cmd);
  return { out: decodeText(r.stdout), err: r.stderr, code: r.exitCode };
}

describe("cut", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("extracts delimiter-separated fields and ranges", async () => {
    await run(shell, 'echo -e "a:b:c:d\\n1:2:3:4" > data.txt');
    expect((await run(shell, "cut -d : -f 2 data.txt")).out).toBe("b\n2\n");
    expect((await run(shell, "cut -d: -f1,3-4 data.txt")).out).toBe("a:c:d\n1:3:4\n");
    expect((await run(shell, "cut -d: -f2- data.txt")).out).toBe("b:c:d\n2:3:4\n");
    expect((await run(shell, "cut -d: -f-2 data.txt")).out).toBe("a:b\n1:2\n");
  });

  it("uses tab as default delimiter and preserves non-delimited lines unless -s", async () => {
    await run(shell, 'echo -e "x\\ty\\tz\\nplain" > t.txt');
    expect((await run(shell, "cut -f 2 t.txt")).out).toBe("y\nplain\n");
    expect((await run(shell, "cut -s -f 2 t.txt")).out).toBe("y\n");
  });

  it("extracts character positions with -c from stdin and files", async () => {
    expect((await run(shell, "echo cyberyurt | cut -c 1-5")).out).toBe("cyber\n");
    expect((await run(shell, "echo cyberyurt | cut -c 1,6-9")).out).toBe("cyurt\n");
  });

  it("returns clear errors on bad flags, invalid ranges, and missing files", async () => {
    expect((await run(shell, "cut data.txt")).code).not.toBe(0);
    expect((await run(shell, "cut -d ab -f 1")).err).toContain("single character");
    expect((await run(shell, "cut -f 1 -c 1")).code).not.toBe(0);
    expect((await run(shell, "cut -f 0")).code).not.toBe(0);
    expect((await run(shell, "cut -f 4-2")).code).not.toBe(0);
    expect((await run(shell, "cut -f 1 nope.txt")).err).toContain("cut: nope.txt");
  });
});

describe("tac", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("reverses line order from stdin and files", async () => {
    expect((await run(shell, 'echo -e "one\\ntwo\\nthree" | tac')).out).toBe("three\ntwo\none\n");
    await run(shell, 'echo -e "a\\nb\\nc" > lines.txt');
    expect((await run(shell, "tac lines.txt")).out).toBe("c\nb\na\n");
  });

  it("handles missing files and unknown options", async () => {
    expect((await run(shell, "tac missing.txt")).code).not.toBe(0);
    expect((await run(shell, "tac -z")).code).not.toBe(0);
  });
});

describe("nl", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("numbers non-empty lines by default and all lines with -ba", async () => {
    await run(shell, 'echo -e "alpha\\n\\nbeta" > f.txt');
    const def = await run(shell, "nl f.txt");
    expect(def.code).toBe(0);
    expect(def.out).toBe("     1\talpha\n       \n     2\tbeta\n");

    const all = await run(shell, "nl -ba f.txt");
    expect(all.out).toBe("     1\talpha\n     2\t\n     3\tbeta\n");
  });

  it("works in pipelines and validates options", async () => {
    const res = await run(shell, 'echo -e "x\\ny" | nl -w 2 -s ": "');
    expect(res.out).toBe(" 1: x\n 2: y\n");
    expect((await run(shell, "nl -b x")).code).not.toBe(0);
    expect((await run(shell, "nl nope.txt")).code).not.toBe(0);
  });
});

describe("tee", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("writes stdin to stdout and file, and appends with -a", async () => {
    const r1 = await run(shell, "echo hello | tee out.txt");
    expect(r1.code).toBe(0);
    expect(r1.out).toBe("hello\n");
    expect((await run(shell, "cat out.txt")).out).toBe("hello\n");

    const r2 = await run(shell, "echo world | tee -a out.txt copy.txt");
    expect(r2.code).toBe(0);
    expect(r2.out).toBe("world\n");
    expect((await run(shell, "cat out.txt")).out).toBe("hello\nworld\n");
    expect((await run(shell, "cat copy.txt")).out).toBe("world\n");
  });

  it("respects home-directory write boundaries", async () => {
    const r = await run(shell, "echo hi | tee /forbidden.txt");
    expect(r.code).toBe(1);
    expect(r.err).toContain("tee: /forbidden.txt");
    expect(r.out).toBe("hi\n");
  });
});

describe("sha256sum and md5sum", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("matches Node crypto reference digests on empty, short, and multi-block inputs", () => {
    const samples = [
      "",
      "abc",
      "salom\n",
      "The quick brown fox jumps over the lazy dog",
      "A".repeat(1000),
    ];
    for (const s of samples) {
      const bytes = encodeText(s);
      const expectedSha = crypto.createHash("sha256").update(bytes).digest("hex");
      const expectedMd5 = crypto.createHash("md5").update(bytes).digest("hex");
      expect(sha256Bytes(bytes)).toBe(expectedSha);
      expect(md5Bytes(bytes)).toBe(expectedMd5);
    }
  });

  it("hashes stdin and files with standard output format", async () => {
    const expectedSha = crypto.createHash("sha256").update("salom\n").digest("hex");
    const expectedMd5 = crypto.createHash("md5").update("salom\n").digest("hex");

    expect((await run(shell, "echo salom | sha256sum")).out).toBe(`${expectedSha}  -\n`);
    expect((await run(shell, "echo salom | md5sum")).out).toBe(`${expectedMd5}  -\n`);

    await run(shell, "echo salom > msg.txt");
    expect((await run(shell, "sha256sum msg.txt")).out).toBe(`${expectedSha}  msg.txt\n`);
    expect((await run(shell, "md5sum msg.txt")).out).toBe(`${expectedMd5}  msg.txt\n`);
  });

  it("reports missing files cleanly", async () => {
    const r = await run(shell, "sha256sum missing.bin");
    expect(r.code).toBe(1);
    expect(r.err).toContain("sha256sum: missing.bin");

    const r2 = await run(shell, "md5sum missing.bin");
    expect(r2.code).toBe(1);
    expect(r2.err).toContain("md5sum: missing.bin");
  });
});

describe("diff", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("returns exit 0 and empty output for identical files", async () => {
    await run(shell, 'echo -e "a\\nb\\nc" > a.txt');
    await run(shell, 'echo -e "a\\nb\\nc" > b.txt');
    const r = await run(shell, "diff a.txt b.txt");
    expect(r.code).toBe(0);
    expect(r.out).toBe("");
  });

  it("returns exit 1 and shows differences for changed, added, and deleted lines", async () => {
    await run(shell, 'echo -e "one\\ntwo\\nthree" > a.txt');
    await run(shell, 'echo -e "one\\nTWO\\nthree\\nfour" > b.txt');
    const r = await run(shell, "diff a.txt b.txt");
    expect(r.code).toBe(1);
    expect(r.out).toContain("< two");
    expect(r.out).toContain("> TWO");
    expect(r.out).toContain("> four");
  });

  it("returns exit 2 on missing operand or missing file", async () => {
    expect((await run(shell, "diff a.txt")).code).toBe(2);
    expect((await run(shell, "diff a.txt nope.txt")).code).toBe(2);
    expect((await run(shell, "diff -z a.txt b.txt")).code).toBe(2);
  });
});

describe("sed", () => {
  let shell: ShellSession;
  beforeEach(async () => {
    shell = await createShell();
  });

  it("supports s/old/new/ and s/old/new/g", async () => {
    expect((await run(shell, "echo foo bar foo | sed 's/foo/baz/'")).out).toBe("baz bar foo\n");
    expect((await run(shell, "echo foo bar foo | sed 's/foo/baz/g'")).out).toBe("baz bar baz\n");
  });

  it("supports -n 'Np', -n 'A,Bp', and 'Nd'", async () => {
    await run(shell, 'echo -e "l1\\nl2\\nl3\\nl4\\nl5" > lines.txt');
    expect((await run(shell, "sed -n '3p' lines.txt")).out).toBe("l3\n");
    expect((await run(shell, "sed -n '2,4p' lines.txt")).out).toBe("l2\nl3\nl4\n");
    expect((await run(shell, "sed '2d' lines.txt")).out).toBe("l1\nl3\nl4\nl5\n");
    expect((await run(shell, "sed '2,4d' lines.txt")).out).toBe("l1\nl5\n");
  });

  it("supports alternate delimiters and -e multiple expressions", async () => {
    expect((await run(shell, "echo a/b/c | sed 's|/|_|g'")).out).toBe("a_b_c\n");
    expect((await run(shell, "echo hello | sed -e 's/h/H/' -e 's/o/!/'")).out).toBe("Hell!\n");
  });

  it("reports bad scripts and missing files cleanly", async () => {
    expect((await run(shell, "sed")).code).not.toBe(0);
    expect((await run(shell, "echo a | sed 's/unterminated'")).code).not.toBe(0);
    expect((await run(shell, "echo a | sed 'q'")).code).not.toBe(0);
    expect((await run(shell, "sed '1d' nope.txt")).err).toContain("sed: nope.txt");
  });
});

describe("sed regular expressions behave like GNU sed", () => {
  it("basic: ( ) + ? | { } are plain characters unless escaped", async () => {
    const shell = await createShell();
    expect((await run(shell, "echo 'f(x)+1' | sed 's/(x)/[y]/'")).out).toBe("f[y]+1\n");
    expect((await run(shell, "echo aaab | sed 's/a\\+/X/'")).out).toBe("Xb\n");
    expect((await run(shell, "echo a+b | sed 's/a+/X/'")).out).toBe("Xb\n");
    expect((await run(shell, "echo aaab | sed 's/a\\{2\\}/X/'")).out).toBe("Xab\n");
  });

  it("extended with -E, groups and &", async () => {
    const shell = await createShell();
    expect((await run(shell, "echo aaab | sed -E 's/a+/X/'")).out).toBe("Xb\n");
    expect((await run(shell, "echo ali=15 | sed 's/\\(.*\\)=\\(.*\\)/\\2:\\1/'")).out).toBe("15:ali\n");
    expect((await run(shell, "echo ali=15 | sed -E 's/(.*)=(.*)/\\2:\\1/'")).out).toBe("15:ali\n");
    expect((await run(shell, "echo port 80 | sed 's/[0-9][0-9]*/<&>/'")).out).toBe("port <80>\n");
    expect((await run(shell, "echo port 80 | sed 's/80/\\&/'")).out).toBe("port &\n");
  });

  it("character classes", async () => {
    const shell = await createShell();
    expect((await run(shell, "echo a1b22 | sed 's/[[:digit:]]/#/g'")).out).toBe("a#b##\n");
    expect((await run(shell, "echo 'a]b' | sed 's/[]]/-/'")).out).toBe("a-b\n");
    expect((await run(shell, "echo a.b | sed 's/[^.]/x/g'")).out).toBe("x.x\n");
  });

  it("a range that ends before it starts matches one line", async () => {
    const shell = await createShell();
    await run(shell, 'echo -e "l1\\nl2\\nl3" > r.txt');
    expect((await run(shell, "sed -n '3,1p' r.txt")).out).toBe("l3\n");
  });
});

describe("diff and nl details", () => {
  it("diff refuses huge inputs instead of freezing the page", async () => {
    const fs = new MemoryFileSystem("ali");
    await fs.init();
    const shell = new ShellSession({ fs, username: "ali", allowedOrigin: "http://localhost:3000" });
    const lines = (letter: string) =>
      encodeText(Array.from({ length: 2500 }, (_, i) => letter + i).join("\n"));
    await fs.writeFile("/home/ali/a.txt", lines("a"));
    await fs.writeFile("/home/ali/b.txt", lines("b"));
    const result = await run(shell, "diff a.txt b.txt");
    expect(result.code).toBe(2);
    expect(result.err).toContain("memory exhausted");
  });

  it("nl leaves empty lines without a number", async () => {
    const shell = await createShell();
    await run(shell, 'echo -e "a\\n\\nb" > n.txt');
    expect((await run(shell, "nl n.txt")).out).toBe("     1\ta\n       \n     2\tb\n");
  });
});
