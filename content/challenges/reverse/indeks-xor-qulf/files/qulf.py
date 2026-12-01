"""Indeksga bog‘liq XOR qulfi (lab-nazorat.maktab.example)."""

MASKS = [0x22, 0x33, 0x55]
KUTILGAN="696b606770594b4c575658406c4b5c410a37393a3e676328"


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
