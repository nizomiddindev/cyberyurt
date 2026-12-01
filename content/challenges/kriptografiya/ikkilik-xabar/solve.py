from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "signal.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("KOD: "):
            bits = line.split(" ", 1)[1].strip().split()
            print(bytes(int(b, 2) for b in bits).decode("ascii"))
            return


if __name__ == "__main__":
    main()
