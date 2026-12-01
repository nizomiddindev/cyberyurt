from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    rails: dict[str, str] = {}
    for line in (FILES_DIR / "panjara.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("RAIL1="):
            rails["1"] = line.split("=", 1)[1].strip()
        elif line.startswith("RAIL2="):
            rails["2"] = line.split("=", 1)[1].strip()
    merged = "".join(a + b for a, b in zip(rails["1"], rails["2"]))
    print(merged[::-1])


if __name__ == "__main__":
    main()
