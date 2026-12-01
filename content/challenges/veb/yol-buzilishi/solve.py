import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    hit_reqs = []
    for line in (FILES_DIR / "veb_kirish.log").read_text(encoding="utf-8").splitlines():
        if "%2e%2e%2f" in line and " 200 " in line:
            m = re.search(r"REQ=(req-\d+)", line)
            if m:
                hit_reqs.append(m.group(1))
    hit_reqs.sort()

    bodies = {}
    for line in (FILES_DIR / "javob_tanasi.log").read_text(encoding="utf-8").splitlines():
        parts = [p.strip() for p in line.split("|")]
        if len(parts) == 3 and parts[0].startswith("REQ="):
            bodies[parts[0].split("=", 1)[1]] = parts[2]

    hex_all = "".join(bodies[r] for r in hit_reqs)
    print(bytes.fromhex(hex_all).decode("utf-8")[::-1])


if __name__ == "__main__":
    main()
