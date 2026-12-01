from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"

GRID_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789"
DEC_EXTRA = {
    "71": "K",
    "72": "I",
    "73": "B",
    "74": "E",
    "75": "R",
    "01": "{",
    "02": "}",
    "00": "_",
}


def build_decode_map() -> dict[str, str]:
    mapping: dict[str, str] = {}
    for idx, ch in enumerate(GRID_CHARS):
        r = idx // 6 + 1
        c = idx % 6 + 1
        mapping[f"{r}{c}"] = ch
    mapping.update(DEC_EXTRA)
    return mapping


def main() -> None:
    dec = build_decode_map()
    for line in (FILES_DIR / "xabar.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("KOORD: "):
            codes = line.split(" ", 1)[1].strip().split()
            print("".join(dec[code] for code in codes))
            return


if __name__ == "__main__":
    main()
