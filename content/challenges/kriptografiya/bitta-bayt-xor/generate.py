import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

KEY_BYTE = 0x55  # ASCII 'U', both hex nibbles are 5


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["bitta-bayt-xor"].strip()

    xored_hex = bytes(b ^ KEY_BYTE for b in flag.encode("ascii")).hex()
    decoy_hex = bytes(b ^ 0x22 for b in b"KASSA_TEST_OK").hex()

    hisobot_log = "\n".join([
        "2026-10-15 09:00:12 [INFO] Kassa terminali #04 ishga tushdi (192.0.2.40)",
        "2026-10-15 11:24:05 [INFO] Savdo #101 yakunlandi: 45000 som",
        "2026-10-15 13:10:44 [INFO] Savdo #102 yakunlandi: 18000 som",
        f"TEST_HEX={decoy_hex}",
        "2026-10-15 18:00:01 [INFO] Kunlik smena yopilmoqda",
        f"XOR_HEX={xored_hex}",
        "2026-10-15 18:00:03 [INFO] Zaxira nusxa kassa.dokon.example ga yuborildi",
        "",
    ])

    kalit_qoida = "\n".join([
        "Kassa hisobot kaliti eslatmasi",
        "------------------------------",
        "Har bir bayt bitta bir xil ASCII belgi bilan XOR qilinadi.",
        "XOR xossasi: agar A ^ K = B bo‘lsa, u holda B ^ A = K.",
        "Matn boshi 'K' (0x4b) ekanini bilsangiz, birinchi hex baytdan K ni topasiz.",
        "Agar K ning ikkala 4-bit qismi bir xil bo‘lsa (masalan 0x55),",
        "har bir hex raqamini tr bilan almashtirib xxd -r -p ga berish mumkin,",
        "yoki /asboblar sahifasidagi XOR vositasidan foydalaning.",
        "",
    ])

    ascii_jadval = "\n".join([
        "Foydali ASCII kodlari (16-lik):",
        "  K = 0x4b   I = 0x49   B = 0x42   E = 0x45   R = 0x52   { = 0x7b",
        "",
        "4-bit XOR (nibble ^ 5) jadvali:",
        "  0^5=5  1^5=4  2^5=7  3^5=6  4^5=1  5^5=0  6^5=3  7^5=2",
        "  8^5=d  9^5=c  a^5=f  b^5=e  c^5=9  d^5=8  e^5=b  f^5=a",
        "",
    ])

    kassa_csv = "\n".join([
        "id,vaqt,mahsulot,summa",
        "101,09:15,Daftar toplami,45000",
        "102,10:40,Ruchka qora,18000",
        "103,14:05,Chizgich 30sm,12000",
        "104,16:30,Qalamlar 12 dona,24000",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "hisobot.log").write_text(hisobot_log, encoding="utf-8", newline="\n")
    (FILES_DIR / "kalit_qoida.txt").write_text(kalit_qoida, encoding="utf-8", newline="\n")
    (FILES_DIR / "ascii_jadval.txt").write_text(ascii_jadval, encoding="utf-8", newline="\n")
    (FILES_DIR / "kassa_01.csv").write_text(kassa_csv, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
