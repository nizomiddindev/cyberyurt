import codecs
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    parts = []
    for path in sorted(FILES_DIR.glob("bolak_*.tmp")):
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.startswith("PARC:") and "HOLAT=OK;" in line:
                body = line.split("PARC:", 1)[1]
                fields = dict(item.split("=", 1) for item in body.split(";"))
                parts.append((fields["TARTIB"], fields["DATA"]))
    parts.sort(key=lambda item: item[0])
    full_hex = "".join(data for _, data in parts)
    rot_text = bytes.fromhex(full_hex).decode("ascii")
    print(codecs.encode(rot_text, "rot_13"))


if __name__ == "__main__":
    main()
