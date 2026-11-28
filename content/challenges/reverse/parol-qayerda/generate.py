import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def fake_elf(strings: list[bytes], seed: int) -> bytes:
    """A small file that looks like a 64-bit Linux program: ELF header,
    some machine-code-like noise, then a .rodata area with the program's texts."""
    rng = random.Random(seed)
    header = (
        b"\x7fELF"  # magic
        + b"\x02\x01\x01\x00"  # 64-bit, little endian, version 1, System V
        + b"\x00" * 8
        + b"\x02\x00\x3e\x00"  # executable, x86-64
        + bytes(rng.randrange(256) for _ in range(44))
    )
    # "code": short random bytes, kept below 4 printable chars in a row so
    # `strings` only shows the real texts.
    code = bytearray()
    for _ in range(220):
        code.append(rng.choice([0x48, 0x89, 0xE5, 0x8B, 0x05, 0x00, 0xC3, 0x0F, 0x1F, 0xFF, 0xE8]))
    rodata = b"\x00".join(strings) + b"\x00"
    return header + bytes(code) + b"\x00" * 16 + rodata + b"\x00" * 8


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["parol-qayerda"].strip()
    encoded = base64.b64encode(flag.encode("utf-8")).decode("ascii")

    texts = [
        b"GCC: (Ubuntu 13.2.0) 13.2.0",
        b"Parolni kiriting: ",
        b"Xato parol!",
        b"Xush kelibsiz, admin.",
        f"SECRET_B64={encoded}".encode("ascii"),
        b"libc.so.6",
        b"strcmp",
        b"puts",
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "kirish").write_bytes(fake_elf(texts, seed=2026))


if __name__ == "__main__":
    main()
