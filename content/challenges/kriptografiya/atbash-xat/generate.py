import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(ord("Z") - (ord(ch) - ord("A"))))
        elif "a" <= ch <= "z":
            out.append(chr(ord("z") - (ord(ch) - ord("a"))))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["atbash-xat"].strip()
    cipher = atbash(flag)

    note = (
        "Yuboruvchi: stansiya-01.example\n"
        "Mavzu: Oyna alifbosi sinovi\n"
        "Eslatma: Har bir lotin harfi alifbodagi qarama-qarshi harfga almashtirildi (A<->Z, a<->z).\n"
        f"SHIFR: {cipher}\n"
    )
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "xat.txt").write_text(note, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
