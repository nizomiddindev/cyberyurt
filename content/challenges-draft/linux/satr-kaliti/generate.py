import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["satr-kaliti"].strip()
    rev_flag = flag[::-1]

    # Split into 5 chunks placed at lines 14, 37, 52, 79, 93 (1-based)
    target_lines = [14, 37, 52, 79, 93]
    size = len(rev_flag)
    cuts = [0, size // 5, (2 * size) // 5, (3 * size) // 5, (4 * size) // 5, size]
    chunks = {}
    for idx, line_no in enumerate(target_lines):
        part = rev_flag[cuts[idx] : cuts[idx + 1]]
        mid = len(part) // 2
        noisy = f"#NOISE#{part[:mid]}#NOISE#{part[mid:]}#NOISE#"
        chunks[line_no] = noisy

    rng = random.Random(5150)
    journal = []
    for line_no in range(1, 101):
        if line_no in chunks:
            journal.append(f"LOG_{line_no:03d} SRC=srv.example DATA={chunks[line_no]}")
        else:
            junk = "".join(rng.choice("abcdef0123456789") for _ in range(10))
            journal.append(f"LOG_{line_no:03d} SRC=srv.example DATA=#NOISE#{junk}#NOISE#")

    guide = (
        "Jurnal tahlili ko‘rsatmasi (srv.example)\n"
        "Kerakli satr raqamlari: 14, 37, 52, 79, 93\n"
        "Har bir satrdagi DATA= qiymatidan #NOISE# yozuvini olib tashlang,\n"
        "bo‘laklarni ketma-ket ulang va oxirida teskari (rev) o‘qing.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "korsatma.txt").write_text(guide, encoding="utf-8", newline="\n")
    (FILES_DIR / "jurnal.txt").write_text("\n".join(journal) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
