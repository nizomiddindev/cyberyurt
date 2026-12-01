import base64
import hashlib
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    meta: dict[str, str] = {}
    for line in (FILES_DIR / "hash.txt").read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.startswith("#"):
            k, v = line.split("=", 1)
            meta[k.strip()] = v.strip()

    salt = meta["SALT"]
    target = meta["SHA256"]
    matched = None
    for word in (FILES_DIR / "lugat.txt").read_text(encoding="utf-8").splitlines():
        w = word.strip()
        if w and hashlib.sha256(f"{salt}:{w}".encode("utf-8")).hexdigest() == target:
            matched = w
            break
    assert matched is not None

    for line in (FILES_DIR / "kalitlar.tsv").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"{matched}:"):
            hex_val = line.split(":", 1)[1].strip()
            b64_bytes = bytes.fromhex(hex_val)
            print(base64.b64decode(b64_bytes).decode("ascii"))
            return


if __name__ == "__main__":
    main()
