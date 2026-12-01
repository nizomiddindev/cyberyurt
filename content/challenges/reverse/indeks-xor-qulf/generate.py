import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

MASKS = [0x22, 0x33, 0x55]


def xor_by_block(text: str) -> str:
    raw = text.encode("ascii")
    assert len(raw) == 24, "indeks-xor-qulf flag must be 24 chars"
    out = bytes(b ^ MASKS[i // 8] for i, b in enumerate(raw))
    return out.hex()


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["indeks-xor-qulf"].strip()

    expected_hex = xor_by_block(flag)

    qulf_py = f'''"""Indeksga bog‘liq XOR qulfi (lab-nazorat.maktab.example)."""

MASKS = [0x22, 0x33, 0x55]
KUTILGAN="{expected_hex}"


def shifrlash(kod: str) -> str:
    if len(kod) != 24:
        return ""
    baytlar = []
    for i, belgi in enumerate(kod):
        # Har 8 baytli blok uchun indeksga qarab niqob tanlanadi:
        #   0..7   -> 0x22 (hex raqam ^ 2)
        #   8..15  -> 0x33 (hex raqam ^ 3)
        #   16..23 -> 0x55 (hex raqam ^ 5)
        niqob = MASKS[i // 8]
        baytlar.append(ord(belgi) ^ niqob)
    return bytes(baytlar).hex()


def tekshir(kod: str) -> bool:
    return shifrlash(kod) == KUTILGAN
'''

    xor_jadval = "\n".join([
        "4-bit XOR niqob jadvallari (0123456789abcdef uchun)",
        "---------------------------------------------------",
        "0x22 (nibble ^ 2): 23016745ab89efcd",
        "0x33 (nibble ^ 3): 32107654ba98fedc",
        "0x55 (nibble ^ 5): 54761032dcfe98ba",
        "",
        "Har 8 bayt = 16 ta hex belgi (cut -c 1-16, 17-32, 33-48).",
        "",
    ])

    jurnal = "\n".join([
        "2026-10-17 11:02:14 [INFO] qulf.py yuklandi (192.0.2.88)",
        "2026-10-17 11:04:01 [WARN] Noto‘g‘ri uzunlikdagi kalit rad etildi",
        "2026-10-17 11:05:33 [WARN] 2-blok XOR tekshiruvi muvaffaqiyatsiz",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "qulf.py").write_text(qulf_py, encoding="utf-8", newline="\n")
    (FILES_DIR / "xor_jadval.txt").write_text(xor_jadval, encoding="utf-8", newline="\n")
    (FILES_DIR / "jurnal.log").write_text(jurnal, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
