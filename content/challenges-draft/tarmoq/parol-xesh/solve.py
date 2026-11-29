import codecs
import hashlib
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    target = ""
    for line in (FILES_DIR / "auth_dump.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("TARGET_MD5="):
            target = line.split("=", 1)[1].strip()

    matched_word = ""
    for i in range(1, 7):
        p = FILES_DIR / f"soz_{i}.txt"
        raw = p.read_bytes()
        if hashlib.md5(raw).hexdigest() == target:
            matched_word = raw.decode("utf-8").strip()
            break

    for line in (FILES_DIR / "sessiyalar.tsv").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"{matched_word}:"):
            tok = line.split(":", 1)[1].strip()
            print(codecs.encode(tok[::-1], "rot_13"))
            return


if __name__ == "__main__":
    main()
