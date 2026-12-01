import json
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"

SRC_ALPHA = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
DST_ALPHA = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM9876543210"


def main() -> None:
    data = json.loads((FILES_DIR / "malumot.json").read_text(encoding="utf-8"))
    table = str.maketrans(DST_ALPHA, SRC_ALPHA)
    print(data["expected"].translate(table))


if __name__ == "__main__":
    main()
