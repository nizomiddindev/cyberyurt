import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    a_hex = ""
    for line in (FILES_DIR / "qism_a.conf").read_text(encoding="utf-8").splitlines():
        if line.startswith("A_HEX="):
            a_hex = line.split("=", 1)[1].strip()
            break
    b_b64 = ""
    for line in (FILES_DIR / "qism_b.conf").read_text(encoding="utf-8").splitlines():
        if line.startswith("B_B64="):
            b_b64 = line.split("=", 1)[1].strip()
            break
    part1 = bytes.fromhex(a_hex).decode("ascii")
    part2 = base64.b64decode(b_b64).decode("ascii")[::-1]
    print(part1 + part2)


if __name__ == "__main__":
    main()
