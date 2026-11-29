from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "jurnal.txt").read_text(encoding="utf-8").splitlines()
    picked = []
    for idx in (14, 37, 52, 79, 93):
        val = lines[idx - 1].split("DATA=", 1)[1].replace("#NOISE#", "")
        picked.append(val)
    print("".join(picked)[::-1])


if __name__ == "__main__":
    main()
