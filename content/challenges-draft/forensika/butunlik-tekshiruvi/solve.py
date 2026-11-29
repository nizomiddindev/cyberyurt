import hashlib
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    expected = {}
    for line in (FILES_DIR / "manifest.sha256").read_text(encoding="utf-8").splitlines():
        h, name = line.split("  ", 1)
        expected[name] = h

    for name, exp_hash in expected.items():
        raw = (FILES_DIR / name).read_bytes()
        if hashlib.sha256(raw).hexdigest() != exp_hash:
            for line in raw.decode("utf-8").splitlines():
                if line.startswith("PAYLOAD="):
                    print(bytes.fromhex(line.split("=", 1)[1]).decode("utf-8"))
                    return


if __name__ == "__main__":
    main()
