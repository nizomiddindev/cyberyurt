import codecs
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    found = []
    for line in (FILES_DIR / "tarix.log").read_text(encoding="utf-8").splitlines():
        if line.startswith("-OLD_PART_"):
            found.append(line)
    found.sort()
    joined = "".join(line.split("=", 1)[1] for line in found)
    print(codecs.encode(joined[::-1], "rot_13"))


if __name__ == "__main__":
    main()
