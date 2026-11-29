import { resolvePath } from "@/lib/terminal/path";
import {
  decodeText,
  encodeText,
  errResult,
  okText,
  type CommandContext,
  type CommandHandler,
} from "@/lib/terminal/types";

function splitLinesPreserve(text: string): { lines: string[]; trailingNewline: boolean } {
  if (text.length === 0) return { lines: [], trailingNewline: false };
  const trailingNewline = text.endsWith("\n");
  const body = trailingNewline ? text.slice(0, -1) : text;
  return { lines: body.split("\n"), trailingNewline };
}

async function readTextInputs(
  files: string[],
  ctx: CommandContext,
  cmdName: string,
): Promise<{ text: string } | { error: string }> {
  if (files.length === 0) return { text: decodeText(ctx.stdin) };
  let text = "";
  for (const file of files) {
    if (file === "-") {
      text += decodeText(ctx.stdin);
      continue;
    }
    try {
      const bytes = await ctx.fs.readFile(resolvePath(file, ctx.cwd, ctx.fs.homeDir));
      text += decodeText(bytes);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Read error";
      return { error: `${cmdName}: ${file}: ${msg}` };
    }
  }
  return { text };
}

// ---------------------------------------------------------------------------
// Pure TypeScript SHA-256 & MD5 (browser + Node safe, zero node:crypto import)
// ---------------------------------------------------------------------------

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function sha256Bytes(data: Uint8Array): string {
  const bitLen = data.byteLength * 8;
  const paddedLen = Math.ceil((data.byteLength + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(data);
  buf[data.byteLength] = 0x80;

  const view = new DataView(buf.buffer);
  const hi = Math.floor(bitLen / 0x100000000);
  const lo = bitLen >>> 0;
  view.setUint32(paddedLen - 8, hi, false);
  view.setUint32(paddedLen - 4, lo, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((n) => n.toString(16).padStart(8, "0"))
    .join("");
}

const MD5_S = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
];

const MD5_K = new Uint32Array(
  Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0),
);

export function md5Bytes(data: Uint8Array): string {
  const bitLen = data.byteLength * 8;
  const paddedLen = Math.ceil((data.byteLength + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(data);
  buf[data.byteLength] = 0x80;

  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, bitLen >>> 0, true);
  view.setUint32(paddedLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const m = new Uint32Array(16);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      m[i] = view.getUint32(offset + i * 4, true);
    }

    let A = a0;
    let B = b0;
    let C = c0;
    let D = d0;

    for (let i = 0; i < 64; i++) {
      let f = 0;
      let g = 0;
      if (i < 16) {
        f = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        f = (D & B) | (~D & C);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        f = C ^ (B | ~D);
        g = (7 * i) % 16;
      }
      const sum = (A + f + MD5_K[i] + m[g]) >>> 0;
      A = D;
      D = C;
      C = B;
      const rot = MD5_S[i];
      B = (B + (((sum << rot) | (sum >>> (32 - rot))) >>> 0)) >>> 0;
    }

    a0 = (a0 + A) >>> 0;
    b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0;
    d0 = (d0 + D) >>> 0;
  }

  const out = new Uint8Array(16);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, a0, true);
  outView.setUint32(4, b0, true);
  outView.setUint32(8, c0, true);
  outView.setUint32(12, d0, true);

  let hex = "";
  for (let i = 0; i < 16; i++) {
    hex += out[i].toString(16).padStart(2, "0");
  }
  return hex;
}

function makeHashCommand(
  cmdName: "sha256sum" | "md5sum",
  hashFn: (data: Uint8Array) => string,
): CommandHandler {
  return async (args, ctx) => {
    const files: string[] = [];
    for (const arg of args) {
      if (arg.startsWith("-") && arg.length > 1) {
        return errResult(`${cmdName}: invalid option -- '${arg.slice(1)}'`);
      }
      files.push(arg);
    }

    if (files.length === 0) {
      return okText(`${hashFn(ctx.stdin)}  -\n`);
    }

    const outLines: string[] = [];
    const errLines: string[] = [];
    let exitCode = 0;

    for (const file of files) {
      if (file === "-") {
        outLines.push(`${hashFn(ctx.stdin)}  -`);
        continue;
      }
      const resolved = resolvePath(file, ctx.cwd, ctx.fs.homeDir);
      try {
        const bytes = await ctx.fs.readFile(resolved);
        outLines.push(`${hashFn(bytes)}  ${file}`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Read error";
        errLines.push(`${cmdName}: ${file}: ${msg}`);
        exitCode = 1;
      }
    }

    return {
      stdout: encodeText(outLines.length > 0 ? `${outLines.join("\n")}\n` : ""),
      stderr: errLines.length > 0 ? `${errLines.join("\n")}\n` : "",
      exitCode,
    };
  };
}

export const sha256sumCommand: CommandHandler = makeHashCommand("sha256sum", sha256Bytes);
export const md5sumCommand: CommandHandler = makeHashCommand("md5sum", md5Bytes);

// ---------------------------------------------------------------------------
// cut: -d <delim>, -f <list>, -c <list>, optional -s
// ---------------------------------------------------------------------------

interface RangeSpec {
  start: number; // 1-based inclusive
  end: number; // 1-based inclusive, Infinity for open-ended
}

function parseCutList(spec: string): RangeSpec[] | { error: string } {
  if (!spec || spec.length === 0) {
    return { error: "cut: invalid list: empty" };
  }
  const ranges: RangeSpec[] = [];
  for (const part of spec.split(",")) {
    if (part.length === 0) {
      return { error: `cut: invalid field or character range '${spec}'` };
    }
    const dash = part.indexOf("-");
    if (dash === -1) {
      if (!/^\d+$/.test(part)) {
        return { error: `cut: invalid byte, character or field list '${spec}'` };
      }
      const n = Number.parseInt(part, 10);
      if (n < 1) return { error: "cut: fields and positions are numbered from 1" };
      ranges.push({ start: n, end: n });
    } else {
      const left = part.slice(0, dash);
      const right = part.slice(dash + 1);
      if (right.includes("-")) {
        return { error: `cut: invalid range '${part}'` };
      }
      if (left.length === 0 && right.length === 0) {
        return { error: "cut: invalid range with no endpoint: -" };
      }
      if (left.length > 0 && !/^\d+$/.test(left)) {
        return { error: `cut: invalid byte, character or field list '${spec}'` };
      }
      if (right.length > 0 && !/^\d+$/.test(right)) {
        return { error: `cut: invalid byte, character or field list '${spec}'` };
      }
      const start = left.length > 0 ? Number.parseInt(left, 10) : 1;
      const end = right.length > 0 ? Number.parseInt(right, 10) : Number.POSITIVE_INFINITY;
      if (start < 1 || end < 1) {
        return { error: "cut: fields and positions are numbered from 1" };
      }
      if (end < start) {
        return { error: `cut: invalid decreasing range '${part}'` };
      }
      ranges.push({ start, end });
    }
  }
  return ranges;
}

function selectByRanges<T>(items: T[], ranges: RangeSpec[]): T[] {
  const out: T[] = [];
  for (let i = 0; i < items.length; i++) {
    const pos = i + 1;
    if (ranges.some((r) => pos >= r.start && pos <= r.end)) {
      out.push(items[i]);
    }
  }
  return out;
}

export const cutCommand: CommandHandler = async (args, ctx) => {
  let delim = "\t";
  let delimSpecified = false;
  let fieldSpec: string | null = null;
  let charSpec: string | null = null;
  let onlyDelimited = false;
  const files: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "-d") {
      const next = args[i + 1];
      if (next === undefined) return errResult("cut: option requires an argument -- 'd'");
      if (Array.from(next).length !== 1) {
        return errResult("cut: the delimiter must be a single character");
      }
      delim = next;
      delimSpecified = true;
      i++;
    } else if (arg.startsWith("-d") && arg.length > 2) {
      const val = arg.slice(2);
      if (Array.from(val).length !== 1) {
        return errResult("cut: the delimiter must be a single character");
      }
      delim = val;
      delimSpecified = true;
    } else if (arg === "-f") {
      const next = args[i + 1];
      if (next === undefined) return errResult("cut: option requires an argument -- 'f'");
      fieldSpec = next;
      i++;
    } else if (arg.startsWith("-f") && arg.length > 2) {
      fieldSpec = arg.slice(2);
    } else if (arg === "-c") {
      const next = args[i + 1];
      if (next === undefined) return errResult("cut: option requires an argument -- 'c'");
      charSpec = next;
      i++;
    } else if (arg.startsWith("-c") && arg.length > 2) {
      charSpec = arg.slice(2);
    } else if (arg === "-s") {
      onlyDelimited = true;
    } else if (arg.startsWith("-") && arg.length > 1) {
      return errResult(`cut: invalid option -- '${arg.slice(1)}'`);
    } else {
      files.push(arg);
    }
  }

  if (fieldSpec !== null && charSpec !== null) {
    return errResult("cut: only one type of list may be specified");
  }
  if (fieldSpec === null && charSpec === null) {
    return errResult("cut: you must specify a list of characters or fields");
  }
  if (charSpec !== null && delimSpecified) {
    return errResult("cut: an input delimiter may be specified only when operating on fields");
  }

  const parsed = parseCutList((fieldSpec ?? charSpec)!);
  if ("error" in parsed) return errResult(parsed.error);

  const src = await readTextInputs(files, ctx, "cut");
  if ("error" in src) return errResult(src.error);
  if (src.text.length === 0) return okText("");

  const { lines } = splitLinesPreserve(src.text);
  const outLines: string[] = [];

  for (const line of lines) {
    if (charSpec !== null) {
      const chars = Array.from(line);
      outLines.push(selectByRanges(chars, parsed).join(""));
    } else {
      if (!line.includes(delim)) {
        if (!onlyDelimited) outLines.push(line);
      } else {
        const fields = line.split(delim);
        outLines.push(selectByRanges(fields, parsed).join(delim));
      }
    }
  }

  return okText(outLines.length > 0 ? `${outLines.join("\n")}\n` : "");
};

// ---------------------------------------------------------------------------
// tac: reverse line order
// ---------------------------------------------------------------------------

export const tacCommand: CommandHandler = async (args, ctx) => {
  const files: string[] = [];
  for (const arg of args) {
    if (arg.startsWith("-") && arg.length > 1) {
      return errResult(`tac: invalid option -- '${arg.slice(1)}'`);
    }
    files.push(arg);
  }

  const reverseText = (text: string): string => {
    if (text.length === 0) return "";
    const { lines, trailingNewline } = splitLinesPreserve(text);
    const reversed = [...lines].reverse().join("\n");
    return trailingNewline ? `${reversed}\n` : reversed;
  };

  if (files.length === 0) {
    return okText(reverseText(decodeText(ctx.stdin)));
  }

  let out = "";
  for (const file of files) {
    if (file === "-") {
      out += reverseText(decodeText(ctx.stdin));
      continue;
    }
    try {
      const bytes = await ctx.fs.readFile(resolvePath(file, ctx.cwd, ctx.fs.homeDir));
      out += reverseText(decodeText(bytes));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Read error";
      return errResult(`tac: ${file}: ${msg}`);
    }
  }

  return okText(out);
};

// ---------------------------------------------------------------------------
// nl: number lines
// ---------------------------------------------------------------------------

export const nlCommand: CommandHandler = async (args, ctx) => {
  let bodyStyle: "t" | "a" | "n" = "t";
  let width = 6;
  let sep = "\t";
  let startNum = 1;
  const files: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "-b") {
      const next = args[i + 1];
      if (next !== "a" && next !== "t" && next !== "n") {
        return errResult(`nl: invalid body numbering style: '${next ?? ""}'`);
      }
      bodyStyle = next;
      i++;
    } else if (arg.startsWith("-b") && arg.length === 3) {
      const style = arg.slice(2);
      if (style !== "a" && style !== "t" && style !== "n") {
        return errResult(`nl: invalid body numbering style: '${style}'`);
      }
      bodyStyle = style;
    } else if (arg === "-w") {
      const next = args[i + 1];
      if (!next || !/^\d+$/.test(next) || Number.parseInt(next, 10) < 1) {
        return errResult(`nl: invalid line number field width: '${next ?? ""}'`);
      }
      width = Number.parseInt(next, 10);
      i++;
    } else if (arg === "-s") {
      const next = args[i + 1];
      if (next === undefined) return errResult("nl: option requires an argument -- 's'");
      sep = next;
      i++;
    } else if (arg === "-v") {
      const next = args[i + 1];
      if (!next || !/^-?\d+$/.test(next)) {
        return errResult(`nl: invalid starting line number: '${next ?? ""}'`);
      }
      startNum = Number.parseInt(next, 10);
      i++;
    } else if (arg.startsWith("-") && arg.length > 1) {
      return errResult(`nl: invalid option -- '${arg.slice(1)}'`);
    } else {
      files.push(arg);
    }
  }

  const src = await readTextInputs(files, ctx, "nl");
  if ("error" in src) return errResult(src.error);
  if (src.text.length === 0) return okText("");

  const { lines } = splitLinesPreserve(src.text);
  let num = startNum;
  const blankPrefix = " ".repeat(width + sep.length);
  const outLines = lines.map((line) => {
    const shouldNumber =
      bodyStyle === "a" || (bodyStyle === "t" && line.length > 0);
    if (!shouldNumber) {
      return `${blankPrefix}${line}`;
    }
    const label = String(num).padStart(width, " ");
    num++;
    return `${label}${sep}${line}`;
  });

  return okText(`${outLines.join("\n")}\n`);
};

// ---------------------------------------------------------------------------
// tee: copy stdin to stdout and file(s), -a append
// ---------------------------------------------------------------------------

export const teeCommand: CommandHandler = async (args, ctx) => {
  let append = false;
  const files: string[] = [];

  for (const arg of args) {
    if (arg === "-a") {
      append = true;
    } else if (arg.startsWith("-") && arg.length > 1) {
      return errResult(`tee: invalid option -- '${arg.slice(1)}'`);
    } else {
      files.push(arg);
    }
  }

  const errors: string[] = [];
  for (const file of files) {
    if (file === "-") continue;
    const resolved = resolvePath(file, ctx.cwd, ctx.fs.homeDir);
    try {
      if (append) {
        await ctx.fs.appendFile(resolved, ctx.stdin);
      } else {
        await ctx.fs.writeFile(resolved, ctx.stdin);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Write error";
      errors.push(`tee: ${file}: ${msg}`);
    }
  }

  return {
    stdout: new Uint8Array(ctx.stdin),
    stderr: errors.length > 0 ? `${errors.join("\n")}\n` : "",
    exitCode: errors.length > 0 ? 1 : 0,
  };
};

// ---------------------------------------------------------------------------
// diff: compare 2 files line by line (exit 0 equal, 1 different, 2 error)
// ---------------------------------------------------------------------------

/** Two files of 2000 lines each; more would make the page slow. */
const MAX_DIFF_CELLS = 4_000_000;

type DiffOp = { type: "equal" | "delete" | "insert"; line: string };

function computeLineDiff(a: string[], b: string[]): DiffOp[] {
  const n = a.length;
  const m = b.length;
  // DP table for Longest Common Subsequence
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const ops: DiffOp[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      ops.push({ type: "equal", line: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: "delete", line: a[i] });
      i++;
    } else {
      ops.push({ type: "insert", line: b[j] });
      j++;
    }
  }
  while (i < n) {
    ops.push({ type: "delete", line: a[i++] });
  }
  while (j < m) {
    ops.push({ type: "insert", line: b[j++] });
  }
  return ops;
}

function formatRange(start: number, end: number): string {
  return start === end ? String(start) : `${start},${end}`;
}

function formatNormalDiff(a: string[], b: string[]): string {
  const ops = computeLineDiff(a, b);
  const out: string[] = [];
  let aLine = 1;
  let bLine = 1;
  let idx = 0;

  while (idx < ops.length) {
    if (ops[idx].type === "equal") {
      aLine++;
      bLine++;
      idx++;
      continue;
    }

    const delStart = aLine;
    const insStart = bLine;
    const deleted: string[] = [];
    const inserted: string[] = [];

    while (idx < ops.length && ops[idx].type !== "equal") {
      if (ops[idx].type === "delete") {
        deleted.push(ops[idx].line);
        aLine++;
      } else {
        inserted.push(ops[idx].line);
        bLine++;
      }
      idx++;
    }

    const delEnd = aLine - 1;
    const insEnd = bLine - 1;

    if (deleted.length > 0 && inserted.length > 0) {
      out.push(`${formatRange(delStart, delEnd)}c${formatRange(insStart, insEnd)}`);
      for (const l of deleted) out.push(`< ${l}`);
      out.push("---");
      for (const l of inserted) out.push(`> ${l}`);
    } else if (deleted.length > 0) {
      out.push(`${formatRange(delStart, delEnd)}d${insStart - 1}`);
      for (const l of deleted) out.push(`< ${l}`);
    } else if (inserted.length > 0) {
      out.push(`${delStart - 1}a${formatRange(insStart, insEnd)}`);
      for (const l of inserted) out.push(`> ${l}`);
    }
  }

  return out.length > 0 ? `${out.join("\n")}\n` : "";
}

export const diffCommand: CommandHandler = async (args, ctx) => {
  const files: string[] = [];
  for (const arg of args) {
    if (arg.startsWith("-") && arg.length > 1) {
      return errResult(`diff: invalid option -- '${arg.slice(1)}'`, 2);
    }
    files.push(arg);
  }

  if (files.length < 2) {
    return errResult(
      files.length === 0 ? "diff: missing operand" : `diff: missing operand after '${files[0]}'`,
      2,
    );
  }
  if (files.length > 2) {
    return errResult(`diff: extra operand '${files[2]}'`, 2);
  }

  const texts: string[] = [];
  for (const file of files) {
    if (file === "-") {
      texts.push(decodeText(ctx.stdin));
      continue;
    }
    try {
      const bytes = await ctx.fs.readFile(resolvePath(file, ctx.cwd, ctx.fs.homeDir));
      texts.push(decodeText(bytes));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "No such file or directory";
      return errResult(`diff: ${file}: ${msg}`, 2);
    }
  }

  if (texts[0] === texts[1]) {
    return okText("");
  }

  const linesA = splitLinesPreserve(texts[0]).lines;
  const linesB = splitLinesPreserve(texts[1]).lines;
  if (linesA.length * linesB.length > MAX_DIFF_CELLS) {
    return errResult("diff: memory exhausted", 2);
  }
  const output = formatNormalDiff(linesA, linesB);

  return {
    stdout: encodeText(output),
    stderr: "",
    exitCode: output.length > 0 ? 1 : 0,
  };
};

// ---------------------------------------------------------------------------
// sed: s/old/new/[g][p], -n 'Np', -n 'A,Bp', 'Nd' (plus optional A,Bd, -e)
// ---------------------------------------------------------------------------

type SedAddress =
  | { kind: "all" }
  | { kind: "line"; line: number } // -1 means $
  | { kind: "range"; start: number; end: number };

type SedAction =
  | { kind: "print"; addr: SedAddress }
  | { kind: "delete"; addr: SedAddress }
  | {
      kind: "sub";
      addr: SedAddress;
      regex: RegExp;
      replacement: ReplacementPart[];
      printOnMatch: boolean;
    };

/** Text, or a group number (0 = the whole match, written as & in sed). */
type ReplacementPart = string | number;

const POSIX_CLASSES: Record<string, string> = {
  "[:digit:]": "0-9",
  "[:alpha:]": "A-Za-z",
  "[:alnum:]": "A-Za-z0-9",
  "[:upper:]": "A-Z",
  "[:lower:]": "a-z",
  "[:space:]": "\\s",
  "[:xdigit:]": "0-9A-Fa-f",
};

/**
 * sed's basic regular expressions -> JavaScript: in sed ( ) { } + ? | are plain
 * characters unless a backslash is put before them. With -E they are special.
 */
function sedRegexToJs(pattern: string, extended: boolean): string {
  let out = "";
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === "[") {
      // A ] right after [ or [^ is a plain character.
      let end = i + 1;
      if (pattern[end] === "^") end++;
      if (pattern[end] === "]") end++;
      while (end < pattern.length && pattern[end] !== "]") {
        if (pattern.startsWith("[:", end)) {
          const close = pattern.indexOf(":]", end);
          end = close === -1 ? end + 1 : close + 2;
        } else {
          end++;
        }
      }
      let inner = pattern.slice(i + 1, end);
      for (const [name, chars] of Object.entries(POSIX_CLASSES)) {
        inner = inner.split(name).join(chars);
      }
      // JavaScript needs the plain ] escaped.
      inner = inner.replace(/^(\^?)\]/, "$1\\]");
      out += `[${inner}]`;
      i = end;
    } else if (ch === "\\" && i + 1 < pattern.length) {
      const next = pattern[++i];
      out += !extended && "(){}+?|".includes(next) ? next : `\\${next}`;
    } else if (!extended && "(){}+?|".includes(ch)) {
      out += `\\${ch}`;
    } else {
      out += ch;
    }
  }
  return out;
}

/** Parses the right side of s/old/new/: & and \1..\9, \n, \t, escaped characters. */
function parseReplacement(raw: string): ReplacementPart[] {
  const parts: ReplacementPart[] = [];
  let text = "";
  const flush = () => {
    if (text) parts.push(text);
    text = "";
  };
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "&") {
      flush();
      parts.push(0);
    } else if (ch === "\\" && i + 1 < raw.length) {
      const next = raw[++i];
      if (/[1-9]/.test(next)) {
        flush();
        parts.push(Number(next));
      } else {
        text += next === "n" ? "\n" : next === "t" ? "\t" : next;
      }
    } else {
      text += ch;
    }
  }
  flush();
  return parts;
}

function parseAddressValue(raw: string): number | null {
  if (raw === "$") return -1;
  if (!/^\d+$/.test(raw)) return null;
  const n = Number.parseInt(raw, 10);
  return n >= 1 ? n : null;
}

function parseSedScript(
  script: string,
  extended: boolean,
): SedAction[] | { error: string } {
  const trimmed = script.trim();
  if (trimmed.length === 0) return [];

  // Parse a single sed command (s/old/new/flags, Np, A,Bp, Nd, A,Bd)
  const actions: SedAction[] = [];
  let pos = 0;

  while (pos < trimmed.length) {
    while (pos < trimmed.length && (trimmed[pos] === " " || trimmed[pos] === "\t" || trimmed[pos] === ";")) {
      pos++;
    }
    if (pos >= trimmed.length) break;

    let addr: SedAddress = { kind: "all" };
    const addrMatch = trimmed.slice(pos).match(/^(\d+|\$)(?:,(\d+|\$))?/);
    if (addrMatch) {
      const a1 = parseAddressValue(addrMatch[1]);
      if (a1 === null) return { error: `sed: invalid address '${addrMatch[1]}'` };
      if (addrMatch[2] !== undefined) {
        const a2 = parseAddressValue(addrMatch[2]);
        if (a2 === null) return { error: `sed: invalid address '${addrMatch[2]}'` };
        addr = { kind: "range", start: a1, end: a2 };
      } else {
        addr = { kind: "line", line: a1 };
      }
      pos += addrMatch[0].length;
    }

    while (pos < trimmed.length && (trimmed[pos] === " " || trimmed[pos] === "\t")) {
      pos++;
    }

    const cmd = trimmed[pos];
    if (cmd === "p") {
      actions.push({ kind: "print", addr });
      pos++;
    } else if (cmd === "d") {
      actions.push({ kind: "delete", addr });
      pos++;
    } else if (cmd === "s") {
      pos++;
      if (pos >= trimmed.length) {
        return { error: "sed: unterminated 's' command" };
      }
      const delim = trimmed[pos++];
      let pattern = "";
      let foundMid = false;
      while (pos < trimmed.length) {
        const ch = trimmed[pos++];
        if (ch === "\\" && pos < trimmed.length) {
          const next = trimmed[pos++];
          if (next === delim) {
            pattern += delim;
          } else {
            pattern += `\\${next}`;
          }
          continue;
        }
        if (ch === delim) {
          foundMid = true;
          break;
        }
        pattern += ch;
      }
      if (!foundMid) return { error: "sed: unterminated 's' command" };

      let replacement = "";
      let foundEnd = false;
      while (pos < trimmed.length) {
        const ch = trimmed[pos++];
        if (ch === "\\" && pos < trimmed.length) {
          const next = trimmed[pos++];
          // Escapes are read later by parseReplacement; only the delimiter is plain now.
          replacement += next === delim && next !== "&" ? delim : `\\${next}`;
          continue;
        }
        if (ch === delim) {
          foundEnd = true;
          break;
        }
        replacement += ch;
      }
      if (!foundEnd) return { error: "sed: unterminated 's' command" };

      let global = false;
      let ignoreCase = false;
      let printOnMatch = false;
      while (pos < trimmed.length && trimmed[pos] !== ";" && trimmed[pos] !== " " && trimmed[pos] !== "\t") {
        const flag = trimmed[pos++];
        if (flag === "g") global = true;
        else if (flag === "i" || flag === "I") ignoreCase = true;
        else if (flag === "p") printOnMatch = true;
        else return { error: `sed: unknown option to 's': '${flag}'` };
      }

      let regex: RegExp;
      try {
        regex = new RegExp(
          sedRegexToJs(pattern, extended),
          `${global ? "g" : ""}${ignoreCase ? "i" : ""}`,
        );
      } catch {
        return { error: `sed: invalid regular expression '${pattern}'` };
      }

      actions.push({
        kind: "sub",
        addr,
        regex,
        replacement: parseReplacement(replacement),
        printOnMatch,
      });
    } else {
      return { error: `sed: unknown command: '${cmd ?? ""}'` };
    }
  }

  return actions;
}

function matchesAddress(addr: SedAddress, lineNum: number, totalLines: number): boolean {
  if (addr.kind === "all") return true;
  const resolve = (v: number) => (v === -1 ? totalLines : v);
  if (addr.kind === "line") {
    return lineNum === resolve(addr.line);
  }
  const start = resolve(addr.start);
  // Like GNU sed: if the range ends before it starts, only its first line matches.
  const end = Math.max(start, resolve(addr.end));
  return lineNum >= start && lineNum <= end;
}

export const sedCommand: CommandHandler = async (args, ctx) => {
  let quiet = false;
  let extended = false;
  const scripts: string[] = [];
  const positional: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "-n") {
      quiet = true;
    } else if (arg === "-E" || arg === "-r") {
      extended = true;
    } else if (arg === "-e") {
      const next = args[i + 1];
      if (next === undefined) return errResult("sed: option requires an argument -- 'e'");
      scripts.push(next);
      i++;
    } else if (arg.startsWith("-") && arg.length > 1) {
      return errResult(`sed: invalid option -- '${arg.slice(1)}'`);
    } else {
      positional.push(arg);
    }
  }

  if (scripts.length === 0) {
    if (positional.length === 0) {
      return errResult("sed: no script provided");
    }
    scripts.push(positional.shift()!);
  }

  const actions: SedAction[] = [];
  for (const script of scripts) {
    const parsed = parseSedScript(script, extended);
    if ("error" in parsed) return errResult(parsed.error);
    actions.push(...parsed);
  }

  const src = await readTextInputs(positional, ctx, "sed");
  if ("error" in src) return errResult(src.error);
  if (src.text.length === 0) return okText("");

  const { lines, trailingNewline } = splitLinesPreserve(src.text);
  const totalLines = lines.length;
  const outLines: string[] = [];

  for (let i = 0; i < totalLines; i++) {
    const lineNum = i + 1;
    let current = lines[i];
    let deleted = false;

    for (const action of actions) {
      if (!matchesAddress(action.addr, lineNum, totalLines)) continue;

      if (action.kind === "delete") {
        deleted = true;
        break;
      } else if (action.kind === "print") {
        outLines.push(current);
      } else if (action.kind === "sub") {
        let matched = false;
        current = current.replace(action.regex, (...found: unknown[]) => {
          matched = true;
          return action.replacement
            .map((part) =>
              // found[0] is the whole match, found[1..9] the groups; then come
              // the position (a number) and the line itself.
              typeof part === "string"
                ? part
                : part <= found.length - 3
                  ? String(found[part] ?? "")
                  : "",
            )
            .join("");
        });
        if (matched && action.printOnMatch) {
          outLines.push(current);
        }
      }
    }

    if (!deleted && !quiet) {
      outLines.push(current);
    }
  }

  if (outLines.length === 0) return okText("");
  return okText(trailingNewline || quiet ? `${outLines.join("\n")}\n` : outLines.join("\n"));
};
