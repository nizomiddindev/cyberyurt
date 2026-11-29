from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    old = set((FILES_DIR / ".sozlama.old").read_text(encoding="utf-8").splitlines())
    for line in (FILES_DIR / ".sozlama.new").read_text(encoding="utf-8").splitlines():
        if line not in old and line.startswith("BACKUP_REV="):
            print(line.split("=", 1)[1][::-1])
            return


if __name__ == "__main__":
    main()
