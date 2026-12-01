import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "buyurtma.eml").read_text(encoding="utf-8").splitlines()
    start = None
    for idx, line in enumerate(lines):
        if line.strip() == "Content-Transfer-Encoding: base64":
            start = idx + 3  # skip Content-Disposition and blank line
            break
    assert start is not None
    b64_lines = []
    for line in lines[start:]:
        if not line.strip() or line.startswith("------"):
            break
        b64_lines.append(line.strip())
    print(base64.b64decode("".join(b64_lines)).decode("ascii"))


if __name__ == "__main__":
    main()
