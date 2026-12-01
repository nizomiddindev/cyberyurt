from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    hits = []
    for line in (FILES_DIR / "tarix.log").read_text(encoding="utf-8").splitlines():
        if "iz-uzat.example" in line:
            ts, url, *_ = line.split("|")
            q_val = url.split("q=", 1)[1]
            hits.append((ts, q_val))
    hits.sort(key=lambda item: item[0])
    full_hex = "".join(val for _, val in hits)
    print(bytes.fromhex(full_hex).decode("ascii"))


if __name__ == "__main__":
    main()
