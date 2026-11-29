from collections import Counter
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "kirish.log").read_text(encoding="utf-8").splitlines()
    counts = Counter(line.split()[1] for line in lines)
    rare_ip = min(counts, key=counts.get)
    for line in lines:
        if line.split()[1] == rare_ip:
            token = line.split("token=", 1)[1].strip()
            print(bytes.fromhex(token).decode("utf-8"))
            return


if __name__ == "__main__":
    main()
