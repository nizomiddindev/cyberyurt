import base64
import json
import struct
import zlib
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

ODD_INDEX = 9


def png_chunk(chunk_type: bytes, data: bytes) -> bytes:
    crc = zlib.crc32(chunk_type + data) & 0xFFFFFFFF
    return struct.pack(">I", len(data)) + chunk_type + data + struct.pack(">I", crc)


def make_png(tag_value: str, color_byte: int) -> bytes:
    sig = b"\x89PNG\r\n\x1a\n"
    ihdr = png_chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 2, 0, 0, 0))
    text = png_chunk(b"tEXt", f"Meta\x00TAG={tag_value}\x00".encode("ascii"))
    idat = png_chunk(b"IDAT", zlib.compress(bytes([0, color_byte, 0x40, 0x80])))
    iend = png_chunk(b"IEND", b"")
    return sig + ihdr + text + idat + iend


def make_gif(tag_value: str) -> bytes:
    header = (
        b"GIF89a\x01\x00\x01\x00\x80\x00\x00\xff\xff\xff\x00\x00\x00"
        b"\x21\xfe"
    )
    comment = f"\x00TAG={tag_value}".encode("ascii")
    comment_block = bytes([len(comment)]) + comment + b"\x00"
    image = b",\x00\x00\x00\x00\x01\x00\x01\x00\x00\x02\x02D\x01\x00;"
    return header + comment_block + image


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["sehrli-bayt-ovi"].strip()

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    log_lines = ["# Dizayn to‘garagi ikonka yuklash jurnali (dizayn.maktab.example)"]

    for idx in range(1, 13):
        fname = f"ikon_{idx:02d}.png"
        if idx == ODD_INDEX:
            payload = base64.b64encode(flag[::-1].encode("ascii")).decode("ascii")
            (FILES_DIR / fname).write_bytes(make_gif(payload))
        else:
            decoy_plain = f"oddiy_ikon_{idx:02d}_png_rasm"
            payload = base64.b64encode(decoy_plain[::-1].encode("ascii")).decode("ascii")
            (FILES_DIR / fname).write_bytes(make_png(payload, color_byte=(idx * 17) % 256))
        log_lines.append(f"2026-10-15 14:{idx:02d}:10 yuklandi={fname} manba=192.168.5.{10 + idx}")

    (FILES_DIR / "ruyxat.txt").write_text("\n".join(log_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
