from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "hisobot.log").read_text(encoding="utf-8").splitlines():
        if line.startswith("XOR_HEX="):
            raw = bytes.fromhex(line.split("=", 1)[1].strip())
            key = raw[0] ^ ord("K")
            print(bytes(b ^ key for b in raw).decode("ascii"))
            return


if __name__ == "__main__":
    main()
