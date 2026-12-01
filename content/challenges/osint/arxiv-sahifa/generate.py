import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["arxiv-sahifa"].strip()
    flag_b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")

    common_head = """<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <title>Maktab Informatika Olimpiadasi — olimpiada-klub.example</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="O‘quvchilar uchun ochiq algoritm va dasturlash bellashuvi">
"""

    oct_only = f'  <meta name="draft-backup" content="{flag_b64}">\n'

    common_mid = """  <meta name="author" content="Olimpiada tashkiliy qo‘mitasi">
</head>
<body>
  <header>
    <h1>Kuzgi Informatika Olimpiadasi 2026</h1>
    <p>Manzil: olimpiada-klub.example</p>
  </header>
  <main>
    <section id="jadval">
      <h2>Bosqichlar jadvali</h2>
      <ul>
        <li>1-bosqich: 2026-10-25 — Saralash masalalari</li>
        <li>2-bosqich: 2026-11-15 — Yarim final</li>
        <li>3-bosqich: 2026-11-29 — Yakuniy bosqich</li>
      </ul>
    </section>
    <section id="qoidalar">
      <h2>Asosiy qoidalar</h2>
      <p>Har bir ishtirokchi faqat o‘z nomidan qatnashadi.</p>
      <p>Yechimlar avtomatik tekshiruv tizimida sinovdan o‘tkaziladi.</p>
    </section>
"""

    oct_footer = """    <section id="aloqa">
      <h2>Aloqa</h2>
      <p>Savollar uchun: tashkilotchi@olimpiada-klub.example</p>
      <p>Yangilangan sana: 2026-10-18</p>
    </section>
  </main>
</body>
</html>
"""

    nov_footer = """    <section id="aloqa">
      <h2>Aloqa</h2>
      <p>Savollar uchun: tashkilotchi@olimpiada-klub.example</p>
      <p>Yangilangan sana: 2026-11-04</p>
    </section>
  </main>
</body>
</html>
"""

    izoh = (
        "Veb-arxiv tekshiruvi eslatmasi\n"
        "==============================\n"
        "sahifa_2026_10.html — 2026-yil 18-oktyabrda saqlangan arxiv nusxasi.\n"
        "sahifa_2026_11.html — 2026-yil 4-noyabrda tahrirlangan yangi nusxa.\n"
        "Ikki fayl o‘rtasidagi farqni diff bilan ko‘rish mumkin.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "sahifa_2026_10.html").write_text(
        common_head + oct_only + common_mid + oct_footer, encoding="utf-8", newline="\n"
    )
    (FILES_DIR / "sahifa_2026_11.html").write_text(
        common_head + common_mid + nov_footer, encoding="utf-8", newline="\n"
    )
    (FILES_DIR / "arxiv_izoh.txt").write_text(izoh, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
