import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    data = (FILES_DIR / "bayram.pdf.jpg").read_bytes()
    eoi = data.index(b"\xff\xd9") + 2
    tail = data[eoi:].decode("ascii", errors="ignore")
    for line in tail.splitlines():
        if line.startswith("APPEND_B64="):
            b64 = line.split("=", 1)[1].strip()
            print(base64.b64decode(b64).decode("ascii"))
            return


if __name__ == "__main__":
    main()
