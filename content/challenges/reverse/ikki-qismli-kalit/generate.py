import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

KIRISH_SH = """#!/bin/sh
# O‘quv markazi kutubxona terminali tekshiruv skripti
# Kiritilgan 24 belgili kalit ikki 12 belgili qismga bo‘linadi:
#   qism_1 = kalit[1..12]
#   qism_2 = kalit[13..24]

# 1-tekshiruv: qism_1 ni 16-lik (hex) ga o‘tkazib qism_a.conf dagi A_HEX bilan solishtirish
#   echo -n "$qism_1" | xxd -p  ==  A_HEX (qism_a.conf)

# 2-tekshiruv: qism_2 ni teskari o‘girib (rev) Base64 ga o‘tkazish va qism_b.conf dagi B_B64 bilan solishtirish
#   echo -n "$qism_2" | rev | base64  ==  B_B64 (qism_b.conf)

# Agar ikkala qism ham mos kelsa, kirish ruxsat etiladi:
#   natija = qism_1 + qism_2
"""


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ikki-qismli-kalit"].strip()
    assert len(flag) == 24, "ikki-qismli-kalit flag must be 24 chars"

    part1 = flag[:12]
    part2 = flag[12:]

    a_hex = part1.encode("ascii").hex()
    b_b64 = base64.b64encode(part2[::-1].encode("ascii")).decode("ascii")

    qism_a = "\n".join([
        "# Kutubxona moduli A konfiguratsiyasi",
        "SERVICE=kutubxona-a.markaz.example",
        "MODE=readonly",
        f"A_HEX={a_hex}",
        "TIMEOUT=15",
        "",
    ])

    qism_b = "\n".join([
        "# Kutubxona moduli B konfiguratsiyasi",
        "SERVICE=kutubxona-b.markaz.example",
        "ENCODING=base64-rev",
        f"B_B64={b_b64}",
        "RETRY=3",
        "",
    ])

    users = "\n".join([
        "id;rol;holat",
        "U-01;kutubxonachi;faol",
        "U-02;yordamchi;faol",
        "U-03;mehmon;cheklangan",
        "",
    ])

    audit = "\n".join([
        "2026-10-13 09:10:02 [INFO] kirish.sh tekshiruvi ishga tushdi (192.168.2.10)",
        "2026-10-13 09:11:15 [WARN] 1-qism mos keldi, 2-qism xato",
        "2026-10-13 09:12:40 [INFO] Audit yozuvi saqlandi",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "kirish.sh").write_text(KIRISH_SH, encoding="utf-8", newline="\n")
    (FILES_DIR / "qism_a.conf").write_text(qism_a, encoding="utf-8", newline="\n")
    (FILES_DIR / "qism_b.conf").write_text(qism_b, encoding="utf-8", newline="\n")
    (FILES_DIR / "foydalanuvchilar.csv").write_text(users, encoding="utf-8", newline="\n")
    (FILES_DIR / "audit.log").write_text(audit, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
