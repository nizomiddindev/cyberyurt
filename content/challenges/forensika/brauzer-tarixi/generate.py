import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["brauzer-tarixi"].strip()
    assert len(flag) == 24, "brauzer-tarixi flag must be 24 chars"

    hex_full = flag.encode("ascii").hex()
    step = len(hex_full) // 4
    chunks = [hex_full[i : i + step] for i in range(0, len(hex_full), step)]

    normal_sites = [
        ("2026-10-14T15:01:12Z", "https://darslik.maktab.example/informatika/7", "Informatika darsligi", "200"),
        ("2026-10-14T15:04:33Z", "https://kutubxona.maktab.example/katalog?page=2", "Elektron kutubxona", "200"),
        ("2026-10-14T15:09:40Z", "https://lugat.talim.example/soz?q=algoritm", "Izohli lugat", "200"),
        ("2026-10-14T15:14:05Z", "https://fizika.maktab.example/tajriba/3", "Fizika laboratoriya", "200"),
        ("2026-10-14T15:21:18Z", "https://jadval.maktab.example/sinf/9b", "Dars jadvali", "200"),
        ("2026-10-14T15:28:50Z", "https://matematika.talim.example/masala/18", "Geometriya mashqi", "200"),
        ("2026-10-14T15:35:22Z", "https://portal.maktab.example/yangiliklar", "Maktab yangiliklari", "200"),
        ("2026-10-14T15:44:11Z", "https://darslik.maktab.example/tarix/4", "Tarix darsligi", "200"),
        ("2026-10-14T15:52:09Z", "https://klub.maktab.example/robototexnika", "Klub sahifasi", "200"),
        ("2026-10-14T16:02:47Z", "https://test.talim.example/natija?id=55", "Sinov natijasi", "200"),
        ("2026-10-14T16:08:15Z", "https://kutubxona.maktab.example/qidiruv?s=python", "Kitob qidiruv", "200"),
        ("2026-10-14T16:15:30Z", "https://portal.maktab.example/chiqish", "Tizimdan chiqish", "200"),
    ]

    # Suspicious exfil entries placed out of chronological order in the export
    suspicious = [
        ("2026-10-14T16:12:40Z", f"https://iz-uzat.example/log?p=3&q={chunks[2]}", "Redirect", "302"),
        ("2026-10-14T16:11:05Z", f"https://iz-uzat.example/log?p=1&q={chunks[0]}", "Redirect", "302"),
        ("2026-10-14T16:13:18Z", f"https://iz-uzat.example/log?p=4&q={chunks[3]}", "Redirect", "302"),
        ("2026-10-14T16:11:52Z", f"https://iz-uzat.example/log?p=2&q={chunks[1]}", "Redirect", "302"),
    ]

    rows = ["vaqt|manzil|sarlavha|holat"]
    merged = (
        normal_sites[:3]
        + [suspicious[0]]
        + normal_sites[3:6]
        + [suspicious[1]]
        + normal_sites[6:9]
        + [suspicious[2]]
        + normal_sites[9:]
        + [suspicious[3]]
    )
    for ts, url, title, code in merged:
        rows.append(f"{ts}|{url}|{title}|{code}")

    xatchoplar = "\n".join([
        "Maktab portali | https://portal.maktab.example/",
        "Elektron kutubxona | https://kutubxona.maktab.example/",
        "Darsliklar | https://darslik.maktab.example/",
        "",
    ])

    yuklamalar = "\n".join([
        "sana|fayl|manba",
        "2026-10-14T15:05:10Z|informatika_7.pdf|https://darslik.maktab.example/files/informatika_7.pdf",
        "2026-10-14T15:30:04Z|mashq_18.pdf|https://matematika.talim.example/files/mashq_18.pdf",
        "",
    ])

    tekshiruv = "\n".join([
        "Sinf kompyuteri tekshiruv eslatmasi (#PC-07, 192.168.10.27)",
        "Brauzer tarixi eksportida qatorlar vaqt bo‘yicha tartiblanmagan bo‘lishi mumkin.",
        "Noma'lum domenlarga yuborilgan GET parametrlarini alohida tekshiring.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "tarix.log").write_text("\n".join(rows) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "xatchoplar.txt").write_text(xatchoplar, encoding="utf-8", newline="\n")
    (FILES_DIR / "yuklamalar.log").write_text(yuklamalar, encoding="utf-8", newline="\n")
    (FILES_DIR / "tekshiruv.txt").write_text(tekshiruv, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
