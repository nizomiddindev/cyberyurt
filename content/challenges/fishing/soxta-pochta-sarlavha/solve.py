from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "mukofot.eml").read_text(encoding="utf-8").splitlines():
        if line.startswith("X-Mailer-ID: "):
            hx = line.split(" ", 1)[1].strip()
            print(bytes.fromhex(hx).decode("utf-8"))
            return


if __name__ == "__main__":
    main()
