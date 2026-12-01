import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

GRID_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789"
EXTRA_MAP = {
    "K": "71",
    "I": "72",
    "B": "73",
    "E": "74",
    "R": "75",
    "{": "01",
    "}": "02",
    "-": "00",
}


def build_encode_map() -> dict[str, str]:
    mapping: dict[str, str] = {}
    for idx, ch in enumerate(GRID_CHARS):
        r = idx // 6 + 1
        c = idx % 6 + 1
        mapping[ch] = f"{r}{c}"
    mapping.update(EXTRA_MAP)
    return mapping


def encode_polybius(text: str) -> str:
    enc = build_encode_map()
    normalized = text.replace("_", "-")
    return " ".join(enc[ch] for ch in normalized)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["polibiy-jadvali"].strip()

    encoded = encode_polybius(flag)
    decoy = encode_polybius("sinov-matni-2026")

    jadval = "\n".join([
        "Polibiy 6x6 koordinata jadvali (satr + ustun)",
        "---------------------------------------------",
        "    1   2   3   4   5   6",
        "1 | a   b   c   d   e   f",
        "2 | g   h   i   j   k   l",
        "3 | m   n   o   p   q   r",
        "4 | s   t   u   v   w   x",
        "5 | y   z   0   1   2   3",
        "6 | 4   5   6   7   8   9",
        "",
        "Qo‘shimcha belgilar:",
        "  71 = K, 72 = I, 73 = B, 74 = E, 75 = R",
        "  01 = {, 02 = }, 00 = - (yakunda '_' ga almashtiring)",
        "",
    ])

    xabar = "\n".join([
        "# Tarix to‘garagi ko‘rgazma varaqasi",
        "# Sana: 2026-10-14 | Stend: stend-03.tarix.example",
        "IZOH: Har bir juftlik jadvaldagi bitta belgini bildiradi.",
        f"NAMUNA: {decoy}",
        "HOLAT: Arxiv nusxasi tasdiqlandi.",
        f"KOORD: {encoded}",
        "MUALLIF: 8-sinf tarix to‘garagi",
        "",
    ])

    namuna = "\n".join([
        "Polibiy misoli:",
        "  s = 4-satr 1-ustun -> 41",
        "  a = 1-satr 1-ustun -> 11",
        "  l = 2-satr 6-ustun -> 26",
        "  o = 3-satr 3-ustun -> 33",
        "  m = 3-satr 1-ustun -> 31",
        "  Demak 'salom' -> 41 11 26 33 31",
        "",
    ])

    korgazma = "\n".join([
        "vaqt;stend;mavzu",
        "10:00;stend-01;Qadimgi yozuvlar",
        "10:45;stend-02;Sopol muhrlar",
        "11:30;stend-03;Polibiy jadvali bilan shifrlash",
        "12:15;stend-04;Savol-javob bosqichi",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "jadval.txt").write_text(jadval, encoding="utf-8", newline="\n")
    (FILES_DIR / "xabar.txt").write_text(xabar, encoding="utf-8", newline="\n")
    (FILES_DIR / "namuna.txt").write_text(namuna, encoding="utf-8", newline="\n")
    (FILES_DIR / "korgazma.csv").write_text(korgazma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
