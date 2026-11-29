import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["sqli-izlari"].strip()

    rng = random.Random(3030)
    entries = []

    # Normal traffic noise
    for i in range(1, 16):
        entries.append(
            f'192.0.2.{10 + (i % 5)} - - [10/Nov/2026:12:00:{i:02d} +0000] "GET /products?id={i} HTTP/1.1" 200 1024'
        )

    # Blind SQLi probes: 3 wrong (404) + 1 right (200) per character
    for pos, ch in enumerate(flag, start=1):
        real_hex = f"{ord(ch):02x}"
        for _ in range(3):
            wrong_byte = rng.randint(0x30, 0x7A)
            if wrong_byte == ord(ch):
                wrong_byte = 0x30
            entries.append(
                f'198.51.100.44 - - [10/Nov/2026:12:05:{pos:02d} +0000] "GET /item?p={pos:02d}&hex={wrong_byte:02x} HTTP/1.1" 404 128'
            )
        entries.append(
            f'198.51.100.44 - - [10/Nov/2026:12:05:{pos:02d} +0000] "GET /item?p={pos:02d}&hex={real_hex} HTTP/1.1" 200 512'
        )

    rng.shuffle(entries)
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "access.log").write_text("\n".join(entries) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
