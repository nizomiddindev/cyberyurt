import codecs
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["git-izlari"].strip()

    encoded = codecs.encode(flag, "rot_13")[::-1]
    n = len(encoded)
    q = n // 4
    parts = [
        ("1", encoded[0:q]),
        ("2", encoded[q : 2 * q]),
        ("3", encoded[2 * q : 3 * q]),
        ("4", encoded[3 * q :]),
    ]

    # Put commits in non-sequential order so sorting by OLD_PART_N matters.
    order = [parts[2], parts[0], parts[3], parts[1]]
    commits = [
        ("9f2a11c", "dev@portal.example", "Tizim nomini yangilash", [
            ("-APP_HOST=old.portal.example", "+APP_HOST=new.portal.example"),
            (f"-OLD_PART_{order[0][0]}={order[0][1]}", "+OLD_PART_3=REMOVED"),
        ]),
        ("7c4e80a", "dev@portal.example", "Vaqtinchalik kalitni tozalash", [
            ("-DEBUG_MODE=true", "+DEBUG_MODE=false"),
            (f"-OLD_PART_{order[1][0]}={order[1][1]}", "+OLD_PART_1=REMOVED"),
        ]),
        ("5a1b33d", "ops@portal.example", "Zaxira portni almashtirish", [
            ("-PORT=8080", "+PORT=8443"),
            (f"-OLD_PART_{order[2][0]}={order[2][1]}", "+OLD_PART_4=REMOVED"),
        ]),
        ("2d8f09e", "ops@portal.example", "Oxirgi eski o‘zgaruvchini o‘chirish", [
            ("-TRANSFORM_NOTE=rot13_then_rev", "+TRANSFORM_NOTE=clean"),
            (f"-OLD_PART_{order[3][0]}={order[3][1]}", "+OLD_PART_2=REMOVED"),
        ]),
    ]

    lines = ["# Git commit patch arxivi (app.conf.example)"]
    for sha, author, msg, hunks in commits:
        lines.append(f"commit {sha}")
        lines.append(f"Author: {author}")
        lines.append(f"    {msg}")
        lines.append("diff --git a/app.conf b/app.conf")
        lines.append("@@ -1,4 +1,4 @@")
        for old_l, new_l in hunks:
            lines.append(old_l)
            lines.append(new_l)
        lines.append("")

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "tarix.log").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
