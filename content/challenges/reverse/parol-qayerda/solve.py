import base64
import re
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
TARGET_FILE = CHALLENGE_DIR / "files" / "kirish"


def main() -> None:
    raw = TARGET_FILE.read_bytes()
    if not raw.startswith(b"\x7fELF"):
        raise SystemExit("Expected ELF magic bytes")
    match = re.search(rb"SECRET_B64=([A-Za-z0-9+/=]+)", raw)
    if not match:
        raise SystemExit("SECRET_B64 not found")
    print(base64.b64decode(match.group(1)).decode("utf-8"))


if __name__ == "__main__":
    main()
