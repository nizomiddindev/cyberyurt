import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "paketlar.txt").read_text(encoding="utf-8").splitlines()
    ok_stream = None
    for line in lines:
        if "230 Login successful" in line:
            ok_stream = line.split("|")[1].strip()
            break
    if not ok_stream:
        raise RuntimeError("Successful FTP login not found")

    for line in lines:
        cols = [c.strip() for c in line.split("|")]
        if len(cols) == 5 and cols[1] == ok_stream and cols[3] == "FTP-DATA":
            print(base64.b64decode(cols[4]).decode("utf-8"))
            return
    raise RuntimeError("FTP-DATA packet not found")


if __name__ == "__main__":
    main()
