from collections import Counter
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(90 - (ord(ch) - 65)))
        elif "a" <= ch <= "z":
            out.append(chr(122 - (ord(ch) - 97)))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    lines = (FILES_DIR / "icmp_capture.txt").read_text(encoding="utf-8").splitlines()
    ttls = Counter(line.split("|")[2].strip() for line in lines)
    odd_ttl = next(t for t in ttls if t not in ("ttl=64", "ttl=128", "ttl=255"))

    unique_payloads = sorted({line.split("|")[3].strip() for line in lines if line.split("|")[2].strip() == odd_ttl})
    hex_all = "".join(p.split("data=", 1)[1] for p in unique_payloads)
    decoded = bytes.fromhex(hex_all).decode("utf-8")
    print(atbash(decoded))


if __name__ == "__main__":
    main()
