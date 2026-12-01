import { describe, expect, it } from "vitest";
import { getLessonHierarchy } from "@/lib/lessons/loader";
import {
  DEFAULT_PATH_BANNER_ART,
  getPathBannerArt,
  PATH_BANNER_ART_MAP,
} from "@/lib/lessons/path-art";

describe("getPathBannerArt", () => {
  it("maps every known learning path id to its own BannerArt variant", () => {
    expect(getPathBannerArt("0-daraja")).toBe("0-daraja");
    expect(getPathBannerArt("kiberxavfsizlik-asoslari")).toBe(
      "kiberxavfsizlik-asoslari",
    );
    expect(getPathBannerArt("veb-xavfsizlik")).toBe("veb-xavfsizlik");
    expect(getPathBannerArt("tarmoq-asoslari")).toBe("tarmoq-asoslari");
    expect(getPathBannerArt("raqamli-hayot")).toBe("raqamli-hayot");
    expect(getPathBannerArt("kiber-izquvar")).toBe("kiber-izquvar");
  });

  it("covers every learning path currently loaded in content/lessons", () => {
    const hierarchy = getLessonHierarchy();
    for (const pathGroup of hierarchy) {
      expect(PATH_BANNER_ART_MAP[pathGroup.id]).toBeDefined();
      expect(getPathBannerArt(pathGroup.id)).toBe(
        PATH_BANNER_ART_MAP[pathGroup.id],
      );
    }
  });

  it("falls back to kiberxavfsizlik-asoslari for unknown path ids", () => {
    expect(getPathBannerArt("")).toBe(DEFAULT_PATH_BANNER_ART);
    expect(getPathBannerArt("noma-lum-yol")).toBe("kiberxavfsizlik-asoslari");
  });
});
