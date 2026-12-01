import base64
import codecs
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    tag_b32 = (FILES_DIR / "kalit.b32").read_text(encoding="utf-8").strip()
    tag = base64.b32decode(tag_b32).decode("ascii")

    for line in (FILES_DIR / "paketlar.log").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"TAG={tag};"):
            b64_val = line.split("QATLAM=", 1)[1].strip()
            hex_str = base64.b64decode(b64_val).decode("ascii")
            rev_rot = bytes.fromhex(hex_str).decode("ascii")
            print(codecs.encode(rev_rot[::-1], "rot_13"))
            return


if __name__ == "__main__":
    main()
