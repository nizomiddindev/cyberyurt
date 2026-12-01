import codecs
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def split_even(text: str, parts: int) -> list[str]:
    base, rem = divmod(len(text), parts)
    out = []
    pos = 0
    for i in range(parts):
        step = base + (1 if i < rem else 0)
        out.append(text[pos : pos + step])
        pos += step
    return out


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["sessiya-hisobi"].strip()
    rot13_flag = codecs.encode(flag, "rot_13")
    chunks = split_even(rot13_flag, 6)

    # Active users in descending order of OK logins, with FAIL counts designed
    # so counting without STATUS=OK gives a completely wrong order.
    ranked = [
        ("kamola", 29, 2, "kutubxonachi"),
        ("zafar", 23, 4, "navbatchi"),
        ("anvar", 18, 3, "muharrir"),
        ("gulnora", 14, 5, "katalogchi"),
        ("rustam", 9, 22, "amaliyotchi"),
        ("bobur", 5, 28, "yordamchi"),
    ]
    decoys = [
        ("dilshod", 0, 31, "bloklangan", codecs.encode("xato_foydalanuvchi", "rot_13")),
        ("temur", 0, 24, "nofaol", codecs.encode("kirish_ruxsatsiz", "rot_13")),
    ]

    rng = random.Random(202604)
    ips = ["192.168.10.14", "192.168.10.21", "192.168.10.35", "192.168.10.48"]
    log_lines = []
    seq = 0
    for user, ok_cnt, fail_cnt, _ in ranked:
        for _ in range(ok_cnt):
            seq += 1
            day = 10 + (seq % 7)
            hh = 8 + (seq % 11)
            mm = (seq * 7) % 60
            ss = (seq * 11) % 60
            ip = ips[seq % len(ips)]
            log_lines.append(
                f"2026-11-{day:02d}T{hh:02d}:{mm:02d}:{ss:02d}Z {ip} {user} STATUS=OK"
            )
        for _ in range(fail_cnt):
            seq += 1
            day = 10 + (seq % 7)
            hh = 8 + (seq % 11)
            mm = (seq * 5) % 60
            ss = (seq * 13) % 60
            ip = ips[seq % len(ips)]
            log_lines.append(
                f"2026-11-{day:02d}T{hh:02d}:{mm:02d}:{ss:02d}Z {ip} {user} STATUS=FAIL"
            )

    for user, _, fail_cnt, _, _ in decoys:
        for _ in range(fail_cnt):
            seq += 1
            day = 10 + (seq % 7)
            hh = 1 + (seq % 6)
            mm = (seq * 9) % 60
            ss = (seq * 17) % 60
            ip = "198.51.100.77"
            log_lines.append(
                f"2026-11-{day:02d}T{hh:02d}:{mm:02d}:{ss:02d}Z {ip} {user} STATUS=FAIL"
            )

    rng.shuffle(log_lines)
    log_lines.sort()

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "sessiyalar.log").write_text("\n".join(log_lines) + "\n", encoding="utf-8", newline="\n")

    for (user, _, _, role), chunk in zip(ranked, chunks):
        content = (
            f"# Kutubxona bo‘lak fayli\n"
            f"USER={user}\n"
            f"LAVOZIM={role}\n"
            f"KOD={chunk}\n"
        )
        (FILES_DIR / f"kod_{user}.txt").write_text(content, encoding="utf-8", newline="\n")

    for user, _, _, role, chunk in decoys:
        content = (
            f"# Kutubxona bo‘lak fayli\n"
            f"USER={user}\n"
            f"LAVOZIM={role}\n"
            f"KOD={chunk}\n"
        )
        (FILES_DIR / f"kod_{user}.txt").write_text(content, encoding="utf-8", newline="\n")

    qoida = (
        "Haftalik sessiya hisoboti qoidasi\n"
        "=================================\n"
        "1. Faqat STATUS=OK bo‘lgan kirishlar hisobga olinadi (STATUS=FAIL xato urinishdir).\n"
        "2. Foydalanuvchilarni muvaffaqiyatli kirishlar soni bo‘yicha eng ko‘pidan eng kamigacha tartiblang.\n"
        "3. Kamida 1 ta OK kirishi bor 6 nafar foydalanuvchining kod_<ism>.txt faylidagi KOD bo‘laklarini\n"
        "   shu tartibda birlashtiring va ROT13 shifrini oching.\n"
    )
    (FILES_DIR / "hisobot_qoida.txt").write_text(qoida, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
