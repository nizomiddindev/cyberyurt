import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def invert(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            ch = chr(ord("A") + (ord(ch) - ord("A") - 5) % 26)
        elif "a" <= ch <= "z":
            ch = chr(ord("a") + (ord(ch) - ord("a") - 5) % 26)
        if "A" <= ch <= "Z":
            ch = ch.lower()
        elif "a" <= ch <= "z":
            ch = ch.upper()
        out.append(ch)
    return "".join(out)


def main() -> None:
    raw = (FILES_DIR / "kalit_bin").read_bytes()
    m = re.search(rb"KUTILGAN=([\x20-\x7e]+)", raw)
    assert m is not None
    print(invert(m.group(1).decode("ascii")))


if __name__ == "__main__":
    main()
