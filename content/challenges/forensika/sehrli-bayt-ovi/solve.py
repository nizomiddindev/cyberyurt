import base64
import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"


def main() -> None:
    for path in sorted(FILES_DIR.glob("ikon_*.png")):
        raw = path.read_bytes()
        if not raw.startswith(PNG_MAGIC):
            match = re.search(rb"TAG=([A-Za-z0-9+/=]+)", raw)
            assert match is not None
            decoded = base64.b64decode(match.group(1)).decode("ascii")
            print(decoded[::-1])
            return


if __name__ == "__main__":
    main()
