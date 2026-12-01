import base64
import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    old_lines = set((FILES_DIR / "sahifa_2026_10.html").read_text(encoding="utf-8").splitlines())
    new_lines = set((FILES_DIR / "sahifa_2026_11.html").read_text(encoding="utf-8").splitlines())
    for line in old_lines - new_lines:
        m = re.search(r'name="draft-backup"\s+content="([^"]+)"', line)
        if m:
            print(base64.b64decode(m.group(1)).decode("utf-8"))
            return
    raise RuntimeError("Removed draft-backup meta tag not found")


if __name__ == "__main__":
    main()
