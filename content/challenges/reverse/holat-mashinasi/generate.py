import base64
import codecs
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(ord("Z") - (ord(ch) - ord("A"))))
        elif "a" <= ch <= "z":
            out.append(chr(ord("z") - (ord(ch) - ord("a"))))
        else:
            out.append(ch)
    return "".join(out)


MASHINA_JS = """// Laboratoriya eshigi holat mashinasi (lab-eshik.maktab.example)
// Kalit uzunligi: 24 belgi (4 ta 6 belgili bo‘lak)

export function tekshirHolatMashinasi(kirish, DATA) {
  if (kirish.length !== 24) return "XATO";

  // Dastlabki qadam: barcha '_' belgilari '-' ga almashtiriladi
  const kod = kirish.replace(/_/g, "-");

  let holat = "S0";
  while (holat !== "OK" && holat !== "XATO") {
    switch (holat) {
      case "S0": {
        // 1-bo‘lak (0..6): Base64 tekshiruvi
        const q = kod.slice(0, 6);
        holat = toBase64(q) === DATA.s0 ? "S2" : "S3";
        break;
      }
      case "S1": {
        // 4-bo‘lak (18..24): Atbash (A<->Z, a<->z) tekshiruvi
        const q = kod.slice(18, 24);
        holat = atbash(q) === DATA.s1 ? "OK" : "XATO";
        break;
      }
      case "S2": {
        // 2-bo‘lak (6..12): avval ROT13, so‘ng teskari (rev)
        const q = kod.slice(6, 12);
        holat = reverseStr(rot13(q)) === DATA.s2 ? "S4" : "S5";
        break;
      }
      case "S3": {
        // Tuzoq tarmog‘i: bu holat hech qachon OK ga o‘tmaydi
        const q = kod.slice(6, 12);
        holat = toBase64(q) === DATA.s3 ? "XATO" : "XATO";
        break;
      }
      case "S4": {
        // 3-bo‘lak (12..18): 16-lik (hex) tekshiruvi
        const q = kod.slice(12, 18);
        holat = toHex(q) === DATA.s4 ? "S1" : "XATO";
        break;
      }
      case "S5": {
        // Tuzoq tarmog‘i: bu holat ham doim XATO ga qaytadi
        const q = kod.slice(12, 18);
        holat = toHex(q) === DATA.s5 ? "XATO" : "XATO";
        break;
      }
      default:
        holat = "XATO";
    }
  }
  return holat;
}
"""


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["holat-mashinasi"].strip()
    assert len(flag) == 24, "holat-mashinasi flag must be 24 chars"

    norm = flag.replace("_", "-")
    p0, p1, p2, p3 = norm[0:6], norm[6:12], norm[12:18], norm[18:24]

    s0 = base64.b64encode(p0.encode("ascii")).decode("ascii")
    s2 = codecs.encode(p1, "rot_13")[::-1]
    s4 = p2.encode("ascii").hex()
    s1 = atbash(p3)
    s3 = base64.b64encode(b"tuzoq!").decode("ascii")
    s5 = b"xato05".hex()

    holatlar = "\n".join([
        "# Holat mashinasi nazorat qiymatlari (holatlar.dat)",
        f"s0={s0}",
        f"s1={s1}",
        f"s2={s2}",
        f"s3={s3}",
        f"s4={s4}",
        f"s5={s5}",
        "",
    ])

    sxema = "\n".join([
        "Eski chizma (toliq emas — mashina.js kodiga tayaning):",
        "  Boshlanish: S0",
        "  Yakun: OK (yoki XATO)",
        "  Diqqat: ba'zi holatlar chalg‘ituvchi tuzoq bo‘lib, faqat XATO ga olib boradi.",
        "",
    ])

    jurnal = "\n".join([
        "2026-10-19 08:21:05 [INFO] Eshik nazoratchisi ishga tushdi (192.0.2.99)",
        "2026-10-19 08:22:11 [WARN] O‘tish: S0 -> S3 -> XATO",
        "2026-10-19 08:23:44 [WARN] O‘tish: S0 -> S2 -> S5 -> XATO",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "mashina.js").write_text(MASHINA_JS, encoding="utf-8", newline="\n")
    (FILES_DIR / "holatlar.dat").write_text(holatlar, encoding="utf-8", newline="\n")
    (FILES_DIR / "sxema.txt").write_text(sxema, encoding="utf-8", newline="\n")
    (FILES_DIR / "jurnal.log").write_text(jurnal, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
