import base64
import hashlib
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    changed = None
    for idx in range(1, 6):
        old_b = (FILES_DIR / f"eski_{idx:02d}.conf").read_bytes()
        new_b = (FILES_DIR / f"yangi_{idx:02d}.conf").read_bytes()
        if hashlib.sha256(old_b).hexdigest() != hashlib.sha256(new_b).hexdigest():
            changed = idx
            break
    assert changed is not None

    old_lines = (FILES_DIR / f"eski_{changed:02d}.conf").read_text(encoding="utf-8").splitlines()
    new_lines = (FILES_DIR / f"yangi_{changed:02d}.conf").read_text(encoding="utf-8").splitlines()
    parts = [
        n.split("=", 1)[1].strip()
        for o, n in zip(old_lines, new_lines)
        if o != n
    ]
    b64 = "".join(parts)[::-1]
    print(base64.b64decode(b64).decode("ascii"))


if __name__ == "__main__":
    main()
