import { describe, expect, it } from "vitest";
import { isCommandHint } from "@/lib/ctf/hint-command";

describe("hints that are one command", () => {
  it("recognises a full command", () => {
    expect(isCommandHint("grep '^A:' x.txt | cut -d ' ' -f 2 | tr A-Za-z ZYXzyx")).toBe(true);
    expect(isCommandHint("strings a.jpg | grep X | base64 -d")).toBe(true);
  });

  it("leaves sentences as text", () => {
    expect(isCommandHint("grep ALERT tizim.log buyrug‘i kerakli qatorni topib beradi.")).toBe(false);
    expect(isCommandHint("strings h.pdf | grep F bilan topib base64 -d")).toBe(false);
  });
});
