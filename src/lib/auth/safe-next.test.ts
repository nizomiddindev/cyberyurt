import { describe, expect, it } from "vitest";
import { getSafeNextPath } from "@/lib/auth/safe-next";

const ORIGIN = "https://cyberyurt.com";

describe("getSafeNextPath (open redirect protection)", () => {
  it("keeps normal paths with query and hash", () => {
    expect(getSafeNextPath("/darslar/fayl-nima", ORIGIN)).toBe("/darslar/fayl-nima");
    expect(getSafeNextPath("/mashq?kategoriya=Linux#a", ORIGIN)).toBe("/mashq?kategoriya=Linux#a");
  });

  it("never leaves the site", () => {
    const tricks = [
      "//evil.com",
      "/\\evil.com",
      "/\t/evil.com",
      "/\n/evil.com",
      "\\\\evil.com",
      "https://evil.com",
      "javascript:alert(1)",
      "evil.com",
      "",
      null,
    ];
    for (const trick of tricks) {
      const result = getSafeNextPath(trick, ORIGIN);
      expect(new URL(result, ORIGIN).origin, String(trick)).toBe(ORIGIN);
      expect(result.startsWith("/"), String(trick)).toBe(true);
    }
  });

  it("stays safe when its own result is resolved again", () => {
    const once = getSafeNextPath("/.//evil.com", ORIGIN);
    expect(new URL(once, ORIGIN).origin).toBe(ORIGIN);
  });
});
