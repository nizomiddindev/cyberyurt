from collections import Counter
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    macs = [
        line.split()[1]
        for line in (FILES_DIR / "arp_jadval.txt").read_text(encoding="utf-8").splitlines()
    ]
    dup = [m for m, c in Counter(macs).items() if c > 1][0]
    for line in (FILES_DIR / "net_alerts.log").read_text(encoding="utf-8").splitlines():
        if dup in line:
            ev = line.split("EVIDENCE=", 1)[1].strip()
            print(bytes.fromhex(ev).decode("utf-8"))
            return


if __name__ == "__main__":
    main()
