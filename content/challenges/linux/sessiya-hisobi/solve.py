import codecs
from collections import Counter
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    counts: Counter[str] = Counter()
    for line in (FILES_DIR / "sessiyalar.log").read_text(encoding="utf-8").splitlines():
        parts = line.split()
        if len(parts) >= 4 and parts[3] == "STATUS=OK":
            counts[parts[2]] += 1

    ordered_users = [user for user, _ in counts.most_common()]
    pieces = []
    for user in ordered_users:
        for line in (FILES_DIR / f"kod_{user}.txt").read_text(encoding="utf-8").splitlines():
            if line.startswith("KOD="):
                pieces.append(line.split("=", 1)[1].strip())
                break
    print(codecs.decode("".join(pieces), "rot_13"))


if __name__ == "__main__":
    main()
