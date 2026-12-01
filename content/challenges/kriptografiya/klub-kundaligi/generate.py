import codecs
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["klub-kundaligi"].strip()

    encoded = codecs.encode(flag[::-1], "rot_13")

    kundalik = "\n".join([
        "# Robototexnika klubi kundaligi (2026-yil oktabr)",
        "2026-10-02 15:10 | Datchiklarni tekshirish: ultratovush moduli ishladi.",
        "2026-10-04 15:30 | G‘ildirak motorlari uchun yangi batareya o‘rnatildi.",
        "2026-10-06 16:00 | Chiziq bo‘ylab yuruvchi robot sinovi muvaffaqiyatli o‘tdi.",
        "2026-10-08 15:45 | ESKI_SINOV: ubol_404_sinov_matni",
        "2026-10-10 16:15 | Musobaqa maydoni o‘lchamlari qayd etildi: 240x120 sm.",
        "2026-10-12 15:20 | Yangi a'zolar uchun payvandlash xavfsizligi darsi o‘tildi.",
        f"MAXFIY: {encoded}",
        "2026-10-15 16:05 | Zaxira shnur va vintlarni shkafning 3-javoniga qo‘ydik.",
        "2026-10-17 15:50 | Klub sayti robot.maktab.example manzilida sinovdan o‘tdi.",
        "2026-10-19 16:25 | Keyingi uchrashuv shanba kuni soat 14:00 da boshlanadi.",
        "",
    ])

    qoida = "\n".join([
        "Robototexnika klubi eslatma qoidasi",
        "-----------------------------------",
        "1. Kundalik har mashg‘ulotdan keyin yangilanadi.",
        "2. Klub shkafi kodini ochiq yozmaymiz: avval teskari (rev),",
        "   so‘ng harflarni 13 o‘ringa (ROT13) siljitib MAXFIY: satriga yozamiz.",
        "3. Aloqa: klub@robot.maktab.example",
        "",
    ])

    azolik = "\n".join([
        "taxallus,sinf,vazifa,qoshilgan",
        "dasturchi01,9-A,sardor,2025-09-10",
        "mexanik04,8-B,yiguvchi,2025-09-12",
        "sensor_uz,9-B,datchiklar,2025-10-01",
        "kodchi07,10-A,algoritm,2026-01-15",
        "elektron9,8-A,quvvat,2026-09-05",
        "",
    ])

    jihozlar = "\n".join([
        "kod;nomi;soni;holat",
        "J-01;Ultratovush datchigi;6;soz",
        "J-02;Servo motor SG90;12;soz",
        "J-03;Batareya bloki 9V;4;zaryadlash_kerak",
        "J-04;Ulagich simlar toplami;8;soz",
        "J-05;Mikrokontroller platasi;5;soz",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "kundalik.txt").write_text(kundalik, encoding="utf-8", newline="\n")
    (FILES_DIR / "qoida.txt").write_text(qoida, encoding="utf-8", newline="\n")
    (FILES_DIR / "azolik.csv").write_text(azolik, encoding="utf-8", newline="\n")
    (FILES_DIR / "jihozlar.csv").write_text(jihozlar, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
