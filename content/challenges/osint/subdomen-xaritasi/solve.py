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
    tech_id = ""
    for line in (FILES_DIR / "whois.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("Tech-ID: "):
            tech_id = line.split(" ", 1)[1].strip()

    sub = ""
    for line in (FILES_DIR / "cert_log.txt").read_text(encoding="utf-8").splitlines():
        if f"OWNER={tech_id}" in line:
            for part in line.split():
                if part.startswith("CN="):
                    sub = part.split("=", 1)[1]

    for line in (FILES_DIR / "subdomenlar.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"{sub}|"):
            print(atbash(line.split("|")[2]))
            return


if __name__ == "__main__":
    main()
