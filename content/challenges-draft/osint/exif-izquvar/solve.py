import base64
import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    raw = (FILES_DIR / "sayohat.jpg").read_bytes()
    m = re.search(rb"UserComment: ([A-Za-z0-9+/=]+)", raw)
    assert m is not None
    print(base64.b64decode(m.group(1)).decode("utf-8"))


if __name__ == "__main__":
    main()
