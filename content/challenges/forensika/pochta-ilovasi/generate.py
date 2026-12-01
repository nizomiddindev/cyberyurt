import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["pochta-ilovasi"].strip()

    b64 = base64.b64encode(flag.encode("ascii")).decode("ascii")
    mid = len(b64) // 2
    b64_line1 = b64[:mid]
    b64_line2 = b64[mid:]

    eml = "\n".join([
        "From: buyurtma@kitob-dokon.example",
        "To: ombor@kitob-dokon.example",
        "Date: Tue, 13 Oct 2026 10:15:00 +0500",
        "Subject: Yangi darsliklar buyurtmasi #408",
        "Message-ID: <408.20261013@kitob-dokon.example>",
        "MIME-Version: 1.0",
        'Content-Type: multipart/mixed; boundary="----=_Part_2026_09"',
        "",
        "------=_Part_2026_09",
        'Content-Type: text/plain; charset="utf-8"',
        "",
        "Assalomu alaykum,",
        "408-buyurtma uchun qabul kodi kalit.txt ilovasida biriktirildi.",
        "Iltimos, qutilarni bugun soat 17:00 gacha tekshirib oling.",
        "",
        "------=_Part_2026_09",
        'Content-Type: text/plain; name="kalit.txt"',
        "Content-Transfer-Encoding: base64",
        'Content-Disposition: attachment; filename="kalit.txt"',
        "",
        b64_line1,
        b64_line2,
        "",
        "------=_Part_2026_09--",
        "",
    ])

    pochta_log = "\n".join([
        "2026-10-13 10:15:01 postfix[2104]: connect from mail.kitob-dokon.example[192.0.2.15]",
        "2026-10-13 10:15:02 postfix[2104]: queue_id=A91C42 from=<buyurtma@kitob-dokon.example>",
        "2026-10-13 10:15:02 postfix[2104]: to=<ombor@kitob-dokon.example> status=sent (250 OK)",
        "",
    ])

    mijozlar = "\n".join([
        "kod,filial,holat",
        "B-406,Markaziy ombor,topshirildi",
        "B-407,Shimoliy dokon,yolda",
        "B-408,Markaziy ombor,kutilmoqda",
        "",
    ])

    eslatma = "\n".join([
        "MIME pochta ilovalari haqida",
        "----------------------------",
        "Ko‘p qismli (multipart) .eml fayllari bo‘limlarni boundary chizig‘i bilan ajratadi.",
        "Content-Transfer-Encoding: base64 sarlavhasidan keyingi bo‘sh satrdan so‘ng",
        "ilova faylining Base64 ko‘rinishi boshlanadi.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "buyurtma.eml").write_text(eml, encoding="utf-8", newline="\n")
    (FILES_DIR / "pochta_jurnal.log").write_text(pochta_log, encoding="utf-8", newline="\n")
    (FILES_DIR / "mijozlar.csv").write_text(mijozlar, encoding="utf-8", newline="\n")
    (FILES_DIR / "eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
