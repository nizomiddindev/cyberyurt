import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    raw = (FILES_DIR / "tekshiruvchi").read_bytes()
    matches = re.findall(rb"CHUNK_(\d)=([0-9a-f]+)", raw)
    matches.sort(key=lambda item: int(item[0]), reverse=True)
    hx = b"".join(val for _, val in matches).decode("ascii")
    print(bytes.fromhex(hx).decode("ascii").replace("-", "_"))


if __name__ == "__main__":
    main()
