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
    flag = flags["yol-buzilishi"].strip()
    rev_flag = flag[::-1]
    chunks = [part.encode("utf-8").hex() for part in split_even(rev_flag, 6)]

    rng = random.Random(202609)
    access_lines = []
    body_lines = []

    target_reqs = [
        ("req-412", "01", chunks[0]),
        ("req-419", "02", chunks[1]),
        ("req-425", "03", chunks[2]),
        ("req-431", "04", chunks[3]),
        ("req-444", "05", chunks[4]),
        ("req-458", "06", chunks[5]),
    ]
    used_ids = {r[0] for r in target_reqs}

    normal_paths = [
        "/kitob?file=matematika_8.pdf",
        "/kitob?file=fizika_9.pdf",
        "/kitob?file=informatika_10.pdf",
        "/kitob?file=tarix_7.pdf",
        "/kitob?file=adabiyot_11.pdf",
    ]
    blocked_paths = [
        "/kitob?file=../../etc/passwd",
        "/kitob?file=../../../etc/hosts",
        "/kitob?file=../../config/db.ini",
        "/kitob?file=../.env",
    ]

    for i in range(1, 135):
        req_id = f"req-{300 + i:03d}"
        if req_id in used_ids:
            continue
        mm = (i * 2) % 60
        ss = (i * 11) % 60
        if i % 5 == 0:
            ip = "203.0.113.45"
            path = blocked_paths[i % len(blocked_paths)]
            status = 403
            decoy_hex = f"blocked_{req_id}".encode("utf-8").hex()
        elif i % 11 == 0:
            ip = "203.0.113.45"
            path = f"/kitob?file=%2e%2e%2fyoq_{i}.txt"
            status = 404
            decoy_hex = f"not_found_{req_id}".encode("utf-8").hex()
        else:
            ip = f"192.0.2.{10 + (i % 40)}"
            path = normal_paths[i % len(normal_paths)]
            status = 200
            decoy_hex = f"book_ok_{req_id}".encode("utf-8").hex()
        access_lines.append(
            f'2026-11-21T14:{mm:02d}:{ss:02d}Z {ip} "GET {path} HTTP/1.1" {status} REQ={req_id}'
        )
        body_lines.append(f"REQ={req_id} | STATUS={status} | {decoy_hex}")

    for idx, (req_id, part_no, hex_chunk) in enumerate(target_reqs):
        mm = 12 + idx * 4
        ss = 17 + idx * 5
        path = f"/kitob?file=%2e%2e%2f%2e%2e%2fzaxira%2fkalit_{part_no}.dat"
        access_lines.append(
            f'2026-11-21T14:{mm:02d}:{ss:02d}Z 203.0.113.45 "GET {path} HTTP/1.1" 200 REQ={req_id}'
        )
        body_lines.append(f"REQ={req_id} | STATUS=200 | {hex_chunk}")

    access_lines.sort()
    rng.shuffle(body_lines)

    waf_note = (
        "WAF tekshiruv eslatmasi (kutubxona.example)\n"
        "===========================================\n"
        "Eski filtr faqat ochiq '../' matnini 403 bilan to‘sgan.\n"
        "URL-kodlangan '%2e%2e%2f' esa filtrdan o‘tib ketib, zaxira faylini 6 bo‘lakda\n"
        "teskari tartibda hex ko‘rinishida qaytarib yuborgan.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "veb_kirish.log").write_text("\n".join(access_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "javob_tanasi.log").write_text("\n".join(body_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "waf_qoida.txt").write_text(waf_note, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
