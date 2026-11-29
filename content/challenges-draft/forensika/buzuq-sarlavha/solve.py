import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    raw = (FILES_DIR / "rasm.png").read_bytes()
    fixed = b"\x89PNG" + raw[4:]
    assert fixed.startswith(b"\x89PNG\r\n\x1a\n")
    m = re.search(rb"COMMENT=([\x20-\x7e]+)", fixed)
    assert m is not None
    print(m.group(1).decode("ascii")[::-1])


if __name__ == "__main__":
    main()
