import codecs
import hashlib
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["parol-xesh"].strip()

    candidates = [
        ("soz_1.txt", "bahor2026"),
        ("soz_2.txt", "qwerty123"),
        ("soz_3.txt", "toshkent2026"),
        ("soz_4.txt", "maktab77"),
        ("soz_5.txt", "yulduz2025"),
        ("soz_6.txt", "parol0000"),
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    target_md5 = ""
    session_lines = ["# Parol -> sessiya tokeni (rot13 + teskari)"]
    for fname, word in candidates:
        # No trailing newline so Git autocrlf never alters file bytes/hashes.
        raw = word.encode("utf-8")
        (FILES_DIR / fname).write_bytes(raw)
        if word == "toshkent2026":
            target_md5 = hashlib.md5(raw).hexdigest()
            token = codecs.encode(flag, "rot_13")[::-1]
        else:
            decoy = f"DECOY_SESSIYA_{word.upper()}"
            token = codecs.encode(decoy, "rot_13")[::-1]
        session_lines.append(f"{word}:{token}")

    dump = (
        "# Eski kirish jurnali: auth.maktab.example\n"
        "USER=admin\n"
        f"TARGET_MD5={target_md5}\n"
        "NOTE=MD5 xesh nomzod fayllardan birining aynan o‘ziga mos keladi.\n"
    )
    (FILES_DIR / "auth_dump.txt").write_text(dump, encoding="utf-8", newline="\n")
    (FILES_DIR / "sessiyalar.tsv").write_text("\n".join(session_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
