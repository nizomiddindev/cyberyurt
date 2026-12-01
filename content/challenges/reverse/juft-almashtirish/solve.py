from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "sozlama.dat").read_text(encoding="utf-8").splitlines():
        if line.startswith("TARGET="):
            val = line.split("=", 1)[1].strip()
            unswapped = "".join(val[i + 1] + val[i] for i in range(0, len(val), 2))
            print(unswapped[::-1])
            return


if __name__ == "__main__":
    main()
