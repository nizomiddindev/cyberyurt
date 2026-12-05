import { describe, expect, it } from "vitest";
import { validateTranslations } from "../../../scripts/validate-translations.mjs";

describe("English content translations", () => {
  it("keep the same structure and data as the Uzbek originals", () => {
    const { errors } = validateTranslations();
    expect(errors).toEqual([]);
  });
});
