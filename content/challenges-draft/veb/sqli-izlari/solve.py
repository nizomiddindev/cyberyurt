import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    hits = []
    for line in (FILES_DIR / "access.log").read_text(encoding="utf-8").splitlines():
        if " 200 " in line and "hex=" in line:
            m = re.search(r"p=(\d+)&hex=([0-9a-f]{2})", line)
            if m:
                hits.append((int(m.group(1)), m.group(2)))
    hits.sort()
    print(bytes.fromhex("".join(h for _, h in hits)).decode("utf-8"))


if __name__ == "__main__":
    main()
