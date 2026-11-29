import { describe, expect, it } from "vitest";
import { termLabel } from "@/lib/lessons/term-label";

describe("glossary term inside a sentence", () => {
  it("is small in the middle and big at the start", () => {
    expect(termLabel("Fayl", "Har bir rasm bitta ")).toBe("fayl");
    expect(termLabel("Fayl", "")).toBe("Fayl");
    expect(termLabel("Parol", "To‘xtang. ")).toBe("Parol");
  });

  it("leaves out the part in brackets", () => {
    expect(termLabel("Quvur (Pipe)", "buning uchun ")).toBe("quvur");
    expect(termLabel("URL (Havola)", "aniq manzili ")).toBe("URL");
  });

  it("keeps names and short forms as they are", () => {
    for (const name of ["DNS", "HTTPS", "IP manzil", "SHA-256", "Base64", "Wi-Fi", "SOC", "TOR"]) {
      expect(termLabel(name, "bu yerda ")).toBe(name);
    }
  });
});
