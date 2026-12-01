import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def split_even(text: str, parts: int) -> list[str]:
    base, rem = divmod(len(text), parts)
    out = []
    pos = 0
    for i in range(parts):
        step = base + (1 if i < rem else 0)
        out.append(text[pos : pos + step])
        pos += step
    return out


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["mayoq-signali"].strip()
    rev_flag = flag[::-1]
    chunks = [p.encode("utf-8").hex() for p in split_even(rev_flag, 10)]

    rng = random.Random(202613)
    normal_uas = [
        "Mozilla/5.0-Chrome/130",
        "Mozilla/5.0-Firefox/132",
        "Mozilla/5.0-Edge/130",
        "Mozilla/5.0-Safari/18",
    ]
    normal_dsts = ["192.0.2.15", "192.0.2.28", "192.0.2.41", "203.0.113.80"]

    records = []
    # 120 normal irregular HTTP requests across 10:00:01 .. 10:10:59
    for i in range(120):
        mm = rng.randint(0, 10)
        ss = rng.randint(1, 59)
        src = f"10.14.2.{10 + (i % 35)}"
        dst = normal_dsts[i % len(normal_dsts)]
        ua = normal_uas[i % len(normal_uas)]
        decoy_hex = f"{rng.randrange(0, 0xFFFFFF):06x}"
        records.append(
            f"2026-11-23T10:{mm:02d}:{ss:02d}Z | {src} -> {dst} | UA={ua} | X-Beat={decoy_hex}"
        )

    # 10 periodic C2 beacons every exact 60 seconds (:00)
    for idx, hex_chunk in enumerate(chunks, start=1):
        records.append(
            f"2026-11-23T10:{idx:02d}:00Z | 10.14.2.88 -> 198.51.100.90 | UA=UpdaterBot/0.1-dev | X-Beat={hex_chunk}"
        )

    records.sort()

    eslatma = (
        "SOC tarmoq kuzatuvi eslatmasi\n"
        "=============================\n"
        "Oddiy foydalanuvchi brauzerlari tasodifiy vaqtlarda so‘rov yuboradi.\n"
        "Mayoq (beacon) dasturlari esa aniq vaqt oralig‘ida (masalan, har 60 soniyada)\n"
        "va odatda noodatiy User-Agent bilan ulanadi.\n"
        "X-Beat maydonidagi hex bo‘laklari teskari matnni tashiydi.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "http_paketlar.txt").write_text("\n".join(records) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "soc_eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
