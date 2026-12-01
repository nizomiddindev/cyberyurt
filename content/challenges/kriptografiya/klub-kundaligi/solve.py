import codecs
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "kundalik.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("MAXFIY: "):
            encoded = line.split(" ", 1)[1].strip()
            print(codecs.encode(encoded, "rot_13")[::-1])
            return


if __name__ == "__main__":
    main()
