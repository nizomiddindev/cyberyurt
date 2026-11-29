import { describe, expect, it } from "vitest";
import {
  atbash,
  base64Decode,
  base64Encode,
  binaryDecode,
  binaryEncode,
  caesar,
  checkPassword,
  hexDecode,
  hexEncode,
  letterFrequency,
  morseDecode,
  morseEncode,
  reverseText,
  sha256,
  ToolError,
  urlDecode,
  urlEncode,
  vigenere,
  xorDecode,
  xorEncode,
} from "@/lib/tools/codecs";

const UZBEK = "Salom, o‘quvchi! G‘alaba 100%";

function errorCode(fn: () => unknown): string {
  try {
    fn();
  } catch (err) {
    if (err instanceof ToolError) return err.code;
    throw err;
  }
  return "no error";
}

describe("encodings", () => {
  it("match known values", () => {
    expect(base64Encode("salom")).toBe("c2Fsb20=");
    expect(hexEncode("KIBER")).toBe("4b 49 42 45 52");
    expect(binaryEncode("A")).toBe("01000001");
    expect(urlEncode("a b&c")).toBe("a%20b%26c");
    expect(morseEncode("SOS")).toBe("... --- ...");
  });

  it("come back to the same text, also in Uzbek", () => {
    expect(base64Decode(base64Encode(UZBEK))).toBe(UZBEK);
    expect(hexDecode(hexEncode(UZBEK))).toBe(UZBEK);
    expect(binaryDecode(binaryEncode(UZBEK))).toBe(UZBEK);
    expect(urlDecode(urlEncode(UZBEK))).toBe(UZBEK);
    expect(morseDecode(morseEncode("yurt 2026 salom"))).toBe("yurt 2026 salom");
  });

  it("accept the usual variants", () => {
    expect(base64Decode("c2Fs\nb20")).toBe("salom");
    expect(base64Decode("c2Fsb20_")).toBe("salom?");
    expect(hexDecode("0x4B:49,42 4552")).toBe("KIBER");
    expect(hexDecode("4b494245 52")).toBe("KIBER");
  });

  it("report a clear error for wrong input", () => {
    expect(errorCode(() => base64Decode("a*b"))).toBe("base64");
    expect(errorCode(() => base64Decode("abcde"))).toBe("base64");
    expect(errorCode(() => base64Decode("/////w=="))).toBe("utf8");
    expect(errorCode(() => hexDecode("4b4"))).toBe("hex");
    expect(errorCode(() => hexDecode("zz"))).toBe("hex");
    expect(errorCode(() => binaryDecode("0101"))).toBe("binary");
    expect(errorCode(() => urlDecode("%E0%A4%A"))).toBe("url");
    expect(errorCode(() => morseDecode("......."))).toBe("morse");
  });

  it("handle empty input", () => {
    for (const fn of [base64Encode, base64Decode, hexEncode, hexDecode, binaryEncode, binaryDecode, urlEncode, urlDecode, morseEncode, morseDecode, reverseText]) {
      expect(fn("")).toBe("");
    }
  });
});

describe("ciphers", () => {
  it("caesar moves letters only and can be undone", () => {
    expect(caesar("Xyz 1!", 3)).toBe("Abc 1!");
    expect(caesar("KIBER", 13)).toBe("XVORE");
    expect(caesar(caesar(UZBEK, 7), -7)).toBe(UZBEK);
    expect(caesar("abc", 26)).toBe("abc");
    expect(caesar("abc", -27)).toBe("zab");
  });

  it("atbash is its own inverse", () => {
    expect(atbash("AZ az")).toBe("ZA za");
    expect(atbash(atbash(UZBEK))).toBe(UZBEK);
  });

  it("vigenere matches the textbook example", () => {
    expect(vigenere("ATTACKATDAWN", "LEMON", false)).toBe("LXFOPVEFRNHR");
    expect(vigenere("LXFOPVEFRNHR", "lemon", true)).toBe("ATTACKATDAWN");
    expect(errorCode(() => vigenere("a", "", false))).toBe("key");
    expect(errorCode(() => vigenere("a", "k1", false))).toBe("keyLetters");
  });

  it("xor goes there and back", () => {
    expect(xorEncode("A", "B")).toBe("03");
    expect(xorDecode(xorEncode(UZBEK, "kalit"), "kalit")).toBe(UZBEK);
    expect(errorCode(() => xorEncode("a", ""))).toBe("key");
  });
});

describe("hash and frequency", () => {
  it("sha256 matches the standard test value", async () => {
    expect(await sha256("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("counts letters, most common first", () => {
    const result = letterFrequency("Banana!");
    expect(result.map((r) => [r.letter, r.count])).toEqual([
      ["a", 3],
      ["n", 2],
      ["b", 1],
    ]);
    expect(result[0].share).toBeCloseTo(0.5);
    expect(letterFrequency("123")).toEqual([]);
  });
});

describe("password check", () => {
  it("is strict with common and predictable passwords", () => {
    expect(checkPassword("").score).toBe(0);
    expect(checkPassword("qwerty123").score).toBe(0);
    expect(checkPassword("Parol123!").issues).toContain("common");
    expect(checkPassword("aaaaaaaaaaaa").issues).toContain("repeat");
    expect(checkPassword("Madina2010").issues).toContain("year");
    expect(checkPassword("abcd9871x").issues).toContain("sequence");
  });

  it("rewards length more than odd symbols", () => {
    const short = checkPassword("K!9z");
    const phrase = checkPassword("qizil-velosiped-tog‘da-uxlaydi");
    expect(short.score).toBeLessThan(phrase.score);
    expect(phrase.score).toBe(4);
    expect(phrase.issues).toEqual([]);
  });
});
