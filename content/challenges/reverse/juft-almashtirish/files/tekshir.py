"""Informatika to‘garagi kirish tekshiruvchisi (sinov versiyasi)."""
from pathlib import Path


def ozgartir(kod: str) -> str:
    # 1-qadam: matnni teskari o‘girish
    s = kod[::-1]
    # 2-qadam: har ikkita qo‘shni belgini o‘rin almashtirish (0<->1, 2<->3, ...)
    natija = []
    for i in range(0, len(s), 2):
        natija.append(s[i + 1])
        natija.append(s[i])
    return "".join(natija)


def tekshir(kod: str) -> bool:
    if len(kod) % 2 != 0:
        return False
    for qator in Path("sozlama.dat").read_text(encoding="utf-8").splitlines():
        if qator.startswith("TARGET="):
            kutilgan = qator.split("=", 1)[1].strip()
            return ozgartir(kod) == kutilgan
    return False
