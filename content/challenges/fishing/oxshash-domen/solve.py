import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "havolalar.txt").read_text(encoding="utf-8").splitlines():
        if "https://kundalik-maktab.example/" not in line:
            ref = line.split("ref=", 1)[1].strip()
            print(base64.b64decode(ref).decode("utf-8"))
            return
    raise RuntimeError("Look-alike domain not found")


if __name__ == "__main__":
    main()
