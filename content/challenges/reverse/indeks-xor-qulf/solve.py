from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"
MASKS = [0x22, 0x33, 0x55]


def main() -> None:
    expected_hex = ""
    for line in (FILES_DIR / "qulf.py").read_text(encoding="utf-8").splitlines():
        if line.startswith("KUTILGAN="):
            expected_hex = line.split('"', 2)[1]
            break
    raw = bytes.fromhex(expected_hex)
    plain = bytes(b ^ MASKS[i // 8] for i, b in enumerate(raw))
    print(plain.decode("ascii"))


if __name__ == "__main__":
    main()
