import { describe, expect, it } from "vitest";
import { shouldShowProfileSetupBanner } from "@/components/ui/ProfileBanner";

describe("shouldShowProfileSetupBanner", () => {
  it("hides only on /profil-sozlash and /maxfiylik, and shows everywhere else", () => {
    expect(shouldShowProfileSetupBanner("/profil-sozlash")).toBe(false);
    expect(shouldShowProfileSetupBanner("/profil-sozlash/step")).toBe(false);
    expect(shouldShowProfileSetupBanner("/maxfiylik")).toBe(false);
    expect(shouldShowProfileSetupBanner("/maxfiylik/details")).toBe(false);

    expect(shouldShowProfileSetupBanner("/")).toBe(true);
    expect(shouldShowProfileSetupBanner("/darslar")).toBe(true);
    expect(shouldShowProfileSetupBanner("/darslar/fayl-nima")).toBe(true);
    expect(shouldShowProfileSetupBanner("/mashq")).toBe(true);
    expect(shouldShowProfileSetupBanner("/reyting")).toBe(true);
    expect(shouldShowProfileSetupBanner("/boshlash")).toBe(true);
    expect(shouldShowProfileSetupBanner(null)).toBe(true);
  });
});
