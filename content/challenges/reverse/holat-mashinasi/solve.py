import base64
import codecs
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(ord("Z") - (ord(ch) - ord("A"))))
        elif "a" <= ch <= "z":
            out.append(chr(ord("z") - (ord(ch) - ord("a"))))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    data: dict[str, str] = {}
    for line in (FILES_DIR / "holatlar.dat").read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.startswith("#"):
            k, v = line.split("=", 1)
            data[k.strip()] = v.strip()

    p0 = base64.b64decode(data["s0"]).decode("ascii")
    p1 = codecs.encode(data["s2"][::-1], "rot_13")
    p2 = bytes.fromhex(data["s4"]).decode("ascii")
    p3 = atbash(data["s1"])
    print((p0 + p1 + p2 + p3).replace("-", "_"))


if __name__ == "__main__":
    main()
