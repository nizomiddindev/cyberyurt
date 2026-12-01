import codecs
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["sochilgan-jurnal"].strip()
    assert len(flag) == 24, "sochilgan-jurnal flag must be 24 chars"

    rot_hex = codecs.encode(flag, "rot_13").encode("ascii").hex()
    step = len(rot_hex) // 6
    chunks = [rot_hex[i : i + step] for i in range(0, len(rot_hex), step)]

    # Map shuffled filenames bolak_a..h.tmp to 6 valid + 2 corrupted fragments
    fragments = [
        ("bolak_a.tmp", "04", "OK", chunks[3], "2026-10-20 03:41:12 [INFO] Sessiya yangilandi"),
        ("bolak_b.tmp", "02", "BUZIQ", "7861746f", "2026-10-20 03:39:01 [ERR] Sektor nazorat summasi mos kelmadi"),
        ("bolak_c.tmp", "01", "OK", chunks[0], "2026-10-20 03:38:05 [INFO] Audit yozuvi boshlandi"),
        ("bolak_d.tmp", "06", "OK", chunks[5], "2026-10-20 03:43:50 [INFO] Audit yozuvi yakunlandi"),
        ("bolak_e.tmp", "05", "BUZIQ", "deadbeef", "2026-10-20 03:42:02 [ERR] Buzilgan blok aniqlandi"),
        ("bolak_f.tmp", "03", "OK", chunks[2], "2026-10-20 03:40:27 [INFO] Kirish tekshirildi"),
        ("bolak_g.tmp", "05", "OK", chunks[4], "2026-10-20 03:42:19 [INFO] Kalit qismi yozildi"),
        ("bolak_h.tmp", "02", "OK", chunks[1], "2026-10-20 03:39:44 [INFO] Foydalanuvchi tasdiqlandi"),
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    for fname, seq, status, hex_part, log_line in fragments:
        body = "\n".join([
            f"# Diskdan tiklangan jurnal bo‘lagi: {fname}",
            log_line,
            f"PARC:TARTIB={seq};HOLAT={status};DATA={hex_part}",
            "2026-10-20 03:44:00 [DEBUG] host=audit.maktab.example ip=198.51.100.44",
            "",
        ])
        (FILES_DIR / fname).write_text(body, encoding="utf-8", newline="\n")

    tiklash = "\n".join([
        "Tiklash dasturi hisoboti (2026-10-20 04:15)",
        "-------------------------------------------",
        "Jami topilgan bo‘laklar: 8 ta (bolak_a.tmp - bolak_h.tmp).",
        "Sog‘lom bo‘laklar (HOLAT=OK): 6 ta (TARTIB=01..06).",
        "Buzilgan bo‘laklar (HOLAT=BUZIQ): 2 ta — ularni chiqarib tashlang.",
        "Eslatma: DATA maydonlari hex ko‘rinishida bo‘lib, asl matn ROT13 bilan siljitilgan.",
        "",
    ])
    (FILES_DIR / "tiklash.txt").write_text(tiklash, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
