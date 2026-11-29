/**
 * Text tools for /asboblar. Everything runs in the student's own browser:
 * nothing typed here is sent anywhere. Every function either returns the
 * result or throws ToolError with a code the page turns into Uzbek text.
 */
export type ToolErrorCode =
  | "base64"
  | "hex"
  | "binary"
  | "url"
  | "utf8"
  | "morse"
  | "key"
  | "keyLetters";

export class ToolError extends Error {
  constructor(readonly code: ToolErrorCode) {
    super(code);
    this.name = "ToolError";
  }
}

// --- text <-> bytes -------------------------------------------------------

export function toBytes(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

export function fromBytes(bytes: Uint8Array): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new ToolError("utf8");
  }
}

// --- encodings ------------------------------------------------------------

export function base64Encode(text: string): string {
  let binary = "";
  for (const byte of toBytes(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function base64Decode(text: string): string {
  // Also accepts the URL-safe alphabet and line breaks.
  const clean = text.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
  if (!/^[A-Za-z0-9+/]*$/.test(clean) || clean.length % 4 === 1) throw new ToolError("base64");
  const binary = atob(clean.padEnd(Math.ceil(clean.length / 4) * 4, "="));
  return fromBytes(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(" ");
}

export function hexToBytes(text: string): Uint8Array {
  const clean = text.replace(/0x/gi, "").replace(/[\s:,]+/g, "");
  if (clean.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(clean)) throw new ToolError("hex");
  return Uint8Array.from({ length: clean.length / 2 }, (_, i) =>
    Number.parseInt(clean.slice(i * 2, i * 2 + 2), 16),
  );
}

export function hexEncode(text: string): string {
  return bytesToHex(toBytes(text));
}

export function hexDecode(text: string): string {
  return fromBytes(hexToBytes(text));
}

export function binaryEncode(text: string): string {
  return Array.from(toBytes(text), (b) => b.toString(2).padStart(8, "0")).join(" ");
}

export function binaryDecode(text: string): string {
  const clean = text.replace(/[\s,]+/g, "");
  if (clean.length % 8 !== 0 || !/^[01]*$/.test(clean)) throw new ToolError("binary");
  const bytes = Uint8Array.from({ length: clean.length / 8 }, (_, i) =>
    Number.parseInt(clean.slice(i * 8, i * 8 + 8), 2),
  );
  return fromBytes(bytes);
}

export function urlEncode(text: string): string {
  return encodeURIComponent(text);
}

export function urlDecode(text: string): string {
  try {
    return decodeURIComponent(text.replace(/\+/g, " "));
  } catch {
    throw new ToolError("url");
  }
}

const MORSE: Record<string, string> = {
  a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.", g: "--.", h: "....", i: "..",
  j: ".---", k: "-.-", l: ".-..", m: "--", n: "-.", o: "---", p: ".--.", q: "--.-", r: ".-.",
  s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-", y: "-.--", z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....",
  "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "-": "-....-", "/": "-..-.",
  "@": ".--.-.", "(": "-.--.", ")": "-.--.-", ":": "---...", "=": "-...-", "+": ".-.-.",
  "_": "..--.-",
};
const MORSE_REVERSE = new Map(Object.entries(MORSE).map(([letter, code]) => [code, letter]));

export function morseEncode(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’ʻʼ'`]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      [...word]
        .map((ch) => {
          const code = MORSE[ch];
          if (!code) throw new ToolError("morse");
          return code;
        })
        .join(" "),
    )
    .join(" / ");
}

export function morseDecode(text: string): string {
  return text
    .trim()
    .replace(/[•·]/g, ".")
    .replace(/[–—_]/g, "-")
    .split(/\s*[/|\n]\s*/)
    .map((word) =>
      word
        .split(/\s+/)
        .filter(Boolean)
        .map((code) => {
          const letter = MORSE_REVERSE.get(code);
          if (!letter) throw new ToolError("morse");
          return letter;
        })
        .join(""),
    )
    .join(" ")
    .trim();
}

// --- classical ciphers ------------------------------------------------------

/** Shifts Latin letters by n places; everything else stays as it is. */
export function caesar(text: string, shift: number): string {
  const n = ((Math.trunc(shift) % 26) + 26) % 26;
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + n) % 26) + base);
  });
}

export function atbash(text: string): string {
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(25 - (ch.charCodeAt(0) - base) + base);
  });
}

export function vigenere(text: string, key: string, decode: boolean): string {
  if (!key) throw new ToolError("key");
  if (!/^[a-z]+$/i.test(key)) throw new ToolError("keyLetters");
  const shifts = [...key.toLowerCase()].map((ch) => ch.charCodeAt(0) - 97);
  let i = 0;
  return text.replace(/[a-z]/gi, (ch) => {
    const shift = shifts[i % shifts.length];
    i++;
    return caesar(ch, decode ? -shift : shift);
  });
}

function xorBytes(data: Uint8Array, key: string): Uint8Array {
  if (!key) throw new ToolError("key");
  const keyBytes = toBytes(key);
  return data.map((byte, i) => byte ^ keyBytes[i % keyBytes.length]);
}

/** Text -> XOR with key -> hex. */
export function xorEncode(text: string, key: string): string {
  return bytesToHex(xorBytes(toBytes(text), key));
}

/** Hex -> XOR with key -> text. */
export function xorDecode(text: string, key: string): string {
  return fromBytes(xorBytes(hexToBytes(text), key));
}

export function reverseText(text: string): string {
  return [...text].reverse().join("");
}

// --- hash -------------------------------------------------------------------

export async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", toBytes(text) as BufferSource);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// --- analysis -----------------------------------------------------------------

export interface LetterCount {
  letter: string;
  count: number;
  /** 0..1, share of all letters. */
  share: number;
}

/** How often each Latin letter appears, most common first (zero counts left out). */
export function letterFrequency(text: string): LetterCount[] {
  const counts = new Map<string, number>();
  let total = 0;
  for (const ch of text.toLowerCase()) {
    if (ch >= "a" && ch <= "z") {
      counts.set(ch, (counts.get(ch) ?? 0) + 1);
      total++;
    }
  }
  return [...counts]
    .map(([letter, count]) => ({ letter, count, share: count / total }))
    .sort((a, b) => b.count - a.count || a.letter.localeCompare(b.letter));
}

// --- passwords ----------------------------------------------------------------

/** Very common passwords and patterns (a short list, only for teaching). */
const COMMON = new Set([
  "password", "parol", "parol123", "qwerty", "qwerty123", "123456", "12345678", "123456789",
  "1234567890", "111111", "000000", "abc123", "iloveyou", "admin", "admin123", "salom",
  "salom123", "uzbekistan", "toshkent", "samarqand", "dragon", "monkey", "football", "qazwsx",
]);

export type PasswordIssue = "short" | "common" | "oneKind" | "repeat" | "sequence" | "year";
export type PasswordScore = 0 | 1 | 2 | 3 | 4;

export interface PasswordReport {
  length: number;
  /** Size of the alphabet an attacker would have to try. */
  alphabet: number;
  /** log2 of the number of combinations, lowered for predictable patterns. */
  bits: number;
  score: PasswordScore;
  issues: PasswordIssue[];
}

function hasSequence(text: string): boolean {
  const rows = ["abcdefghijklmnopqrstuvwxyz", "0123456789", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
  const lower = text.toLowerCase();
  for (const row of rows) {
    const back = [...row].reverse().join("");
    for (let i = 0; i + 4 <= row.length; i++) {
      if (lower.includes(row.slice(i, i + 4)) || lower.includes(back.slice(i, i + 4))) return true;
    }
  }
  return false;
}

/** Rough strength estimate for teaching. Nothing leaves the browser. */
export function checkPassword(password: string): PasswordReport {
  const length = [...password].length;
  let alphabet = 0;
  let kinds = 0;
  if (/[a-z]/.test(password)) { alphabet += 26; kinds++; }
  if (/[A-Z]/.test(password)) { alphabet += 26; kinds++; }
  if (/[0-9]/.test(password)) { alphabet += 10; kinds++; }
  if (/[^a-zA-Z0-9]/.test(password)) { alphabet += 33; kinds++; }

  const issues: PasswordIssue[] = [];
  let bits = length > 0 && alphabet > 0 ? length * Math.log2(alphabet) : 0;

  const lower = password.toLowerCase();
  if (COMMON.has(lower) || COMMON.has(lower.replace(/[0-9!?.@#_-]+$/, ""))) {
    issues.push("common");
    bits = Math.min(bits, 10);
  }
  if (length < 12) issues.push("short");
  if (kinds === 1 && length < 20) issues.push("oneKind");
  if (/(.)\1{2,}/.test(password)) {
    issues.push("repeat");
    bits *= 0.7;
  }
  if (hasSequence(password)) {
    issues.push("sequence");
    bits *= 0.7;
  }
  if (/(19[5-9]\d|20[0-4]\d)/.test(password)) {
    issues.push("year");
    bits = Math.max(0, bits - 10);
  }

  const score: PasswordScore =
    bits < 28 ? 0 : bits < 45 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
  return { length, alphabet, bits: Math.round(bits), score: length === 0 ? 0 : score, issues };
}
