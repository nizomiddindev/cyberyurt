from collections import Counter
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "http_paketlar.txt").read_text(encoding="utf-8").splitlines()
    uas = Counter(line.split("|")[2].strip() for line in lines)
    rare_ua = min(uas, key=uas.get)

    hex_parts = []
    for line in lines:
        cols = [c.strip() for c in line.split("|")]
        if cols[2] == rare_ua:
            hex_parts.append(cols[3].split("=", 1)[1])
    print(bytes.fromhex("".join(hex_parts)).decode("utf-8")[::-1])


if __name__ == "__main__":
    main()
