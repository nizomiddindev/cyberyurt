import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

HEX_DIGITS = "0123456789abcdef"

SCRIPT_PY = '''"""Elektron qulf arifmetik tekshiruvchisi (ustaxona.maktab.example)."""
from pathlib import Path

HEX_ALIFBO = "0123456789abcdef"


def aylantir(kod: str) -> str:
    # 1-qadam: satrni teskari o‘girish
    s = kod[::-1]
    # 2-qadam: har bir belgining ASCII kodidan 3 ayirish
    siljitilgan = "".join(chr(ord(c) - 3) for c in s)
    # 3-qadam: 16-lik (hex) ko‘rinishga o‘tkazish
    hex_satr = siljitilgan.encode("ascii").hex()
    # 4-qadam: har bir hex raqamiga +1 (mod 16) qo‘shish
    natija = []
    for h in hex_satr:
        idx = HEX_ALIFBO.index(h)
        natija.append(HEX_ALIFBO[(idx + 1) % 16])
    return "".join(natija)


def tekshir(kod: str) -> bool:
    for line in Path("natija.dat").read_text(encoding="utf-8").splitlines():
        if line.startswith("EXPECTED_HEX="):
            return aylantir(kod) == line.split("=", 1)[1].strip()
    return False
'''


def transform(text: str) -> str:
    rev = text[::-1]
    shifted = "".join(chr(ord(c) - 3) for c in rev)
    hex_s = shifted.encode("ascii").hex()
    return "".join(HEX_DIGITS[(HEX_DIGITS.index(h) + 1) % 16] for h in hex_s)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["arifmetik-qulf"].strip()
    for ch in flag:
        assert 48 <= ord(ch) <= 125, f"char {ch!r} out of safe ASCII range"

    expected = transform(flag)

    natija_dat = "\n".join([
        "# Ustaxona qulfi nazorat ma'lumotlari (2026-10-18)",
        "DEVICE=qulf-03.ustaxona.example",
        "VERSION=2.1",
        f"EXPECTED_HEX={expected}",
        "LOCK_STATUS=armed",
        "",
    ])

    ascii_eslatma = "\n".join([
        "ASCII siljish eslatmasi:",
        "  '!' (33) .. 'z' (122) oralig‘iga +3 qo‘shilsa '$' (36) .. '}' (125) chiqadi.",
        "  tr buyrug‘i ASCII oraliqlarini bevosita almashtira oladi: tr '!-z' '$-}'",
        "",
    ])

    sinov_log = "\n".join([
        "2026-10-18 16:10:04 [INFO] Qulf nazoratchisi ishga tushdi (10.10.3.5)",
        "2026-10-18 16:14:22 [WARN] Kirish rad etildi: hex uzunligi mos emas",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "hisob_qulf.py").write_text(SCRIPT_PY, encoding="utf-8", newline="\n")
    (FILES_DIR / "natija.dat").write_text(natija_dat, encoding="utf-8", newline="\n")
    (FILES_DIR / "ascii_eslatma.txt").write_text(ascii_eslatma, encoding="utf-8", newline="\n")
    (FILES_DIR / "sinov.log").write_text(sinov_log, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
