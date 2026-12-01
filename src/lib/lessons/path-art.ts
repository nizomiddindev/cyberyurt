import type { BannerArtVariant } from "@/components/ui/art/BannerArt";

export const PATH_BANNER_ART_MAP: Readonly<Record<string, BannerArtVariant>> = {
  "0-daraja": "0-daraja",
  "kiberxavfsizlik-asoslari": "kiberxavfsizlik-asoslari",
  "veb-xavfsizlik": "veb-xavfsizlik",
  "tarmoq-asoslari": "tarmoq-asoslari",
  "raqamli-hayot": "raqamli-hayot",
  "kiber-izquvar": "kiber-izquvar",
};

export const DEFAULT_PATH_BANNER_ART: BannerArtVariant =
  "kiberxavfsizlik-asoslari";

/** Map a learning path id to its dedicated BannerArt variant, with safe fallback. */
export function getPathBannerArt(pathId: string): BannerArtVariant {
  return PATH_BANNER_ART_MAP[pathId] ?? DEFAULT_PATH_BANNER_ART;
}
