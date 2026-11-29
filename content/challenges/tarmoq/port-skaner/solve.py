from collections import Counter
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "firewall.log").read_text(encoding="utf-8").splitlines()
    syn_counts = Counter()
    for line in lines:
        if "FLAG=SYN" in line:
            src = line.split()[2]
            syn_counts[src] += 1
    scanner = syn_counts.most_common(1)[0][0]
    for line in lines:
        if scanner in line and "DPT=8443" in line:
            note = line.split("NOTE=", 1)[1].strip()
            print(note[::-1])
            return


if __name__ == "__main__":
    main()
