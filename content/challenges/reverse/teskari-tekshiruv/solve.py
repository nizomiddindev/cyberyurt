import codecs
import re
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
TARGET_FILE = CHALLENGE_DIR / "files" / "qulf"


def main() -> None:
    raw = TARGET_FILE.read_bytes()
    if not raw.startswith(b"\x7fELF"):
        raise SystemExit("Expected ELF magic bytes")
    match = re.search(rb"KUTILGAN=([^\x00]+)", raw)
    if not match:
        raise SystemExit("KUTILGAN not found")
    expected = match.group(1).decode("ascii")
    # Undo the program's steps in reverse order: reverse back, then rot13 back.
    print(codecs.decode(expected[::-1], "rot_13"))


if __name__ == "__main__":
    main()
