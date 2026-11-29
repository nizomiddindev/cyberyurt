import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["yashirin-nuqta"].strip()

    note = (
        "Administrator eslatmasi (node.maktab.example):\n"
        "Yashirin sozlama faylining yangi nusxasida bitta qator o‘zgartirildi.\n"
        "Barcha fayllarni ko‘rish va ikki nusxani taqqoslash uchun Linux buyruqlaridan foydalaning.\n"
    )
    base_lines = [
        "HOST=node.maktab.example",
        "PORT=2222",
        "LOG_LEVEL=info",
        "RETRY_COUNT=3",
        "TIMEOUT=30",
        "BACKUP_REV=NONE",
        "REGION=uz-center",
        "MODE=safe",
    ]
    new_lines = [
        f"BACKUP_REV={flag[::-1]}" if l.startswith("BACKUP_REV=") else l
        for l in base_lines
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "eslatma.txt").write_text(note, encoding="utf-8", newline="\n")
    (FILES_DIR / ".sozlama.old").write_text("\n".join(base_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / ".sozlama.new").write_text("\n".join(new_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
