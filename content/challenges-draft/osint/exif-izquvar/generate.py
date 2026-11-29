import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["exif-izquvar"].strip()
    b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")

    exif_block = (
        "Exif\x00\x00"
        "Make: YurtCam\n"
        "Model: Explorer-2026\n"
        "Author: sayohatchi.example\n"
        "GPSPosition: 41.3111 N, 69.2797 E\n"
        f"UserComment: {b64}\n"
    ).encode("ascii")

    # Minimal JPEG structure: SOI + APP1(EXIF text) + tiny payload + EOI
    app1_len = (len(exif_block) + 2).to_bytes(2, "big")
    jpg = (
        b"\xff\xd8"
        + b"\xff\xe1"
        + app1_len
        + exif_block
        + b"\xff\xda\x00\x08\x01\x01\x00\x00\x3f\x00\x00"
        + b"\xff\xd9"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "sayohat.jpg").write_bytes(jpg)


if __name__ == "__main__":
    main()
