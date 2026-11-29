from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "jadval.txt").read_text(encoding="utf-8").splitlines()
    chars = [line[4] for line in reversed(lines)]
    print("".join(chars))


if __name__ == "__main__":
    main()
