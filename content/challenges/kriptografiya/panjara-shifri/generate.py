import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["panjara-shifri"].strip()
    assert len(flag) == 24, "panjara-shifri flag must be 24 chars"

    reversed_flag = flag[::-1]
    rail1 = reversed_flag[0::2]
    rail2 = reversed_flag[1::2]

    panjara = "\n".join([
        "# Sport to‘garagi musobaqa qaydnoma fayli",
        "# Sana: 2026-10-16 | Portal: sport.maktab.example",
        "IZOH: Parol avval teskari o‘girilgan, keyin 2 qatorli panjaraga ajratilgan.",
        "SINOV_R1=slm2",
        "SINOV_R2=ao13",
        f"RAIL1={rail1}",
        f"RAIL2={rail2}",
        "HOLAT: Musobaqa jadvali tayyor.",
        "",
    ])

    tushuntirish = "\n".join([
        "Ikki qatorli panjara (Rail Fence) misoli",
        "----------------------------------------",
        "Matn: 'salom123' (8 belgi)",
        "  1-qator (0, 2, 4, 6): s . l . m . 2 .  -> slm2",
        "  2-qator (1, 3, 5, 7): . a . o . 1 . 3  -> ao13",
        "Qayta tiklashda 1-qatordan 1 belgi, 2-qatordan 1 belgi ketma-ket olinadi.",
        "Ushbu mashqda panjaradan oldin matn teskari ham o‘girilgan (yakunda rev qiling).",
        "",
    ])

    musobaqa = "\n".join([
        "bosqich;jamoa_a;jamoa_b;vaqt",
        "1-tur;Lochin;Burgut;10:00",
        "1-tur;Tulpor;Qoplon;10:30",
        "Final;G‘olib-1;G‘olib-2;12:00",
        "",
    ])

    jurnal = "\n".join([
        "2026-10-16 09:05:11 [INFO] Jadval yuklandi (198.51.100.12)",
        "2026-10-16 09:12:44 [INFO] Hakamlar ro‘yxati tasdiqlandi",
        "2026-10-16 09:20:03 [INFO] Natija paroli panjara.txt ga yozildi",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "panjara.txt").write_text(panjara, encoding="utf-8", newline="\n")
    (FILES_DIR / "tushuntirish.txt").write_text(tushuntirish, encoding="utf-8", newline="\n")
    (FILES_DIR / "musobaqa.csv").write_text(musobaqa, encoding="utf-8", newline="\n")
    (FILES_DIR / "jurnal.log").write_text(jurnal, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
