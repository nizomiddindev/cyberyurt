import base64
import json
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def caesar_shift(text: str, shift: int) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr((ord(ch) - 65 + shift) % 26 + 65))
        elif "a" <= ch <= "z":
            out.append(chr((ord(ch) - 97 + shift) % 26 + 97))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    resp_id = None
    for line in (FILES_DIR / "api_audit.log").read_text(encoding="utf-8").splitlines():
        fields = dict(part.split("=", 1) for part in line.split()[1:])
        if fields["ACTOR"] != fields["TARGET"] and fields["STATUS"] == "200":
            resp_id = fields["RESP"]
            break
    if not resp_id:
        raise RuntimeError("No successful IDOR record found")

    for line in (FILES_DIR / "javoblar.json").read_text(encoding="utf-8").splitlines():
        obj = json.loads(line)
        if obj["resp"] == resp_id:
            decoded = base64.b64decode(obj["export_blob"]).decode("utf-8")
            print(caesar_shift(decoded, -9))
            return
    raise RuntimeError("Matching JSON response not found")


if __name__ == "__main__":
    main()
