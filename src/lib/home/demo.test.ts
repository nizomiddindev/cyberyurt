import { describe, expect, it } from "vitest";
import { DEMO_ENCODED, DEMO_PLAIN, getDemoScene } from "@/lib/home/demo";
import { base64Decode, caesar, hexDecode } from "@/lib/tools/codecs";

describe("home page examples are real", () => {
  it("the terminal story shows what the command really prints", () => {
    expect(Buffer.from(DEMO_ENCODED, "base64").toString("utf8")).toBe(DEMO_PLAIN);
    const last = getDemoScene().lines.at(-1);
    expect(last?.cmd).toBe("base64 -d xabar.txt");
    expect(last?.out).toBe(DEMO_PLAIN);
  });

  it("the three tool examples all mean salom", () => {
    expect(base64Decode("c2Fsb20=")).toBe("salom");
    expect(hexDecode("73 61 6c 6f 6d")).toBe("salom");
    expect(caesar("fnybz", 13)).toBe("salom");
  });
});
