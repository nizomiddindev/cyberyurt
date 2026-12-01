import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "hikoya.txt").read_text(encoding="utf-8").splitlines()
    coord_b64 = ""
    for line in (FILES_DIR / "xat.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("KOORD="):
            coord_b64 = line.split("=", 1)[1].strip()
            break
    coords = base64.b64decode(coord_b64).decode("ascii").split()
    words = []
    for pair in coords:
        r_s, c_s = pair.split(":")
        words.append(lines[int(r_s) - 1].split(" ")[int(c_s) - 1])
    prefix = base64.b64decode((FILES_DIR / "boshi.b64").read_text(encoding="utf-8").strip()).decode("ascii")
    suffix = base64.b64decode((FILES_DIR / "oxiri.b64").read_text(encoding="utf-8").strip()).decode("ascii")
    print(f"{prefix}{'_'.join(words)}{suffix}")


if __name__ == "__main__":
    main()
