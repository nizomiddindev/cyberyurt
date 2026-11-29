import json
import struct
import zlib
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def png_chunk(chunk_type: bytes, data: bytes) -> bytes:
    crc = zlib.crc32(chunk_type + data) & 0xFFFFFFFF
    return struct.pack(">I", len(data)) + chunk_type + data + struct.pack(">I", crc)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["buzuq-sarlavha"].strip()

    # Corrupted PNG signature: first 4 bytes zeroed out instead of 89 50 4E 47
    broken_sig = b"\x00\x00\x00\x00\r\n\x1a\n"
    ihdr = png_chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 2, 0, 0, 0))
    text_payload = f"Note\x00COMMENT={flag[::-1]}\x00".encode("ascii")
    text_chunk = png_chunk(b"tEXt", text_payload)
    raw_scanline = b"\x00\x10\x80\x40"
    idat = png_chunk(b"IDAT", zlib.compress(raw_scanline))
    iend = png_chunk(b"IEND", b"")

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "rasm.png").write_bytes(broken_sig + ihdr + text_chunk + idat + iend)


if __name__ == "__main__":
    main()
