"""Elektron qulf arifmetik tekshiruvchisi (ustaxona.maktab.example)."""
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
