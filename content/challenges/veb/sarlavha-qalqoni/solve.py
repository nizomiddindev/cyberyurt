import codecs
import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def extract_csp_domains(text: str) -> set[str]:
    for line in text.splitlines():
        if line.startswith("Content-Security-Policy:"):
            return set(re.findall(r"https://([a-z0-9.-]+)", line))
    return set()


def main() -> None:
    old_doms = extract_csp_domains((FILES_DIR / "eski_javob.http").read_text(encoding="utf-8"))
    new_doms = extract_csp_domains((FILES_DIR / "yangi_javob.http").read_text(encoding="utf-8"))
    added = new_doms - old_doms
    if len(added) != 1:
        raise RuntimeError(f"Expected 1 added CSP domain, found {added}")
    rogue = next(iter(added))

    parts = []
    for line in (FILES_DIR / "csp_hisobot.log").read_text(encoding="utf-8").splitlines():
        cols = [c.strip() for c in line.split("|")]
        if len(cols) == 3 and cols[1] == rogue:
            num, chunk = cols[2].split(":", 1)
            parts.append((int(num), chunk))
    parts.sort()
    joined = "".join(chunk for _, chunk in parts)
    print(codecs.decode(joined, "rot_13"))


if __name__ == "__main__":
    main()
