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
    for line in (FILES_DIR / "xat.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("SHIFR: "):
            print(atbash(line.split(" ", 1)[1].strip()))
            return


if __name__ == "__main__":
    main()
