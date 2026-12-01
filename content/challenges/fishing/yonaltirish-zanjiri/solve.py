import base64
import re
from pathlib import Path
from urllib.parse import unquote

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
    sms = (FILES_DIR / "boshlangich_sms.txt").read_text(encoding="utf-8")
    m = re.search(r"https://[^/\s]+(/r/[a-z0-9]+)", sms)
    if not m:
        raise RuntimeError("Short path not found in SMS")
    start_path = m.group(1)

    log_text = (FILES_DIR / "zanjir_log.http").read_text(encoding="utf-8")
    blocks = [b.strip() for b in log_text.strip().split("\n\n") if b.strip()]
    cid = None
    for blk in blocks:
        if f"GET {start_path} " in blk:
            cm = re.search(r"cid=([a-z0-9]+)", blk)
            if cm:
                cid = cm.group(1)
                break
    if not cid:
        raise RuntimeError("Chain cid not found")

    hops = []
    for line in log_text.splitlines():
        if line.startswith("Location:") and f"cid={cid}" in line:
            hm = re.search(r"hop=(\d+)&cid=[a-z0-9]+&d=([^\s]+)", line)
            if hm:
                hops.append((int(hm.group(1)), hm.group(2)))
    hops.sort()
    raw_b64 = unquote("".join(part for _, part in hops))
    decoded = base64.b64decode(raw_b64).decode("utf-8")
    print(atbash(decoded))


if __name__ == "__main__":
    main()
