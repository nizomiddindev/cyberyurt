import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    target = None
    for line in (FILES_DIR / "ruxsatlar.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("-rwxrwxrwx"):
            target = line.rsplit("/", 1)[-1].strip()
            break
    if not target:
        raise RuntimeError("No world-writable script found")

    for line in (FILES_DIR / "audit_kodlar.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"FILE={target} "):
            note = line.split("NOTE=", 1)[1].strip()
            print(base64.b64decode(note).decode("utf-8"))
            return
    raise RuntimeError("Audit record not found")


if __name__ == "__main__":
    main()
