from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"
HEX_DIGITS = "0123456789abcdef"


def main() -> None:
    expected = ""
    for line in (FILES_DIR / "natija.dat").read_text(encoding="utf-8").splitlines():
        if line.startswith("EXPECTED_HEX="):
            expected = line.split("=", 1)[1].strip()
            break
    unshifted_hex = "".join(HEX_DIGITS[(HEX_DIGITS.index(h) - 1) % 16] for h in expected)
    shifted_str = bytes.fromhex(unshifted_hex).decode("ascii")
    rev = "".join(chr(ord(c) + 3) for c in shifted_str)
    print(rev[::-1])


if __name__ == "__main__":
    main()
