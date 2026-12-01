import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "oqim.txt").read_text(encoding="utf-8").splitlines()
    tenth = [line for idx, line in enumerate(lines, start=1) if idx % 10 == 0]
    tenth.reverse()
    hex_str = "".join(line.split("|")[3] for line in tenth)
    b64_text = bytes.fromhex(hex_str).decode("ascii")
    print(base64.b64decode(b64_text).decode("utf-8"))


if __name__ == "__main__":
    main()
