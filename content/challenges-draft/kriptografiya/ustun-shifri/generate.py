import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ustun-shifri"].strip()

    rows = []
    rev_flag = flag[::-1]
    for idx, ch in enumerate(rev_flag, start=1):
        host_last = 10 + (idx % 20)
        rows.append(f"R{idx:02d}:{ch}:OK:192.0.2.{host_last}")

    note = (
        "Sensor hisobotlari (stansiya.example)\n"
        "Har bir yozuv RXX:<belgi>:OK:<ip> ko‘rinishida saqlanadi.\n"
        "Muhim: arxiv oxirgi yozuvdan birinchisiga qarab (pastdan yuqoriga) o‘qiladi.\n"
    )
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "eslatma.txt").write_text(note, encoding="utf-8", newline="\n")
    (FILES_DIR / "jadval.txt").write_text("\n".join(rows) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
