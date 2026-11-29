import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for line in (FILES_DIR / "zaxira_javob.http").read_text(encoding="utf-8").splitlines():
        if line.startswith("X-Backup-Token: "):
            token = line.split(" ", 1)[1].strip()
            print(base64.b64decode(token).decode("utf-8"))
            return


if __name__ == "__main__":
    main()
