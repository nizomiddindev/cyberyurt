import codecs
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
    flag = flags["sarlavha-qalqoni"].strip()
    rot13_flag = codecs.encode(flag, "rot_13")
    chunks = split_even(rot13_flag, 4)

    old_http = (
        "HTTP/1.1 200 OK\n"
        "Date: Mon, 16 Nov 2026 09:00:00 GMT\n"
        "Server: nginx/1.26\n"
        "Content-Type: text/html; charset=utf-8\n"
        "Strict-Transport-Security: max-age=31536000; includeSubDomains\n"
        "X-Content-Type-Options: nosniff\n"
        "X-Frame-Options: DENY\n"
        "Referrer-Policy: strict-origin-when-cross-origin\n"
        "Content-Security-Policy: default-src 'self'; script-src 'self' https://static.sport.example; style-src 'self' https://fonts.sport.example; object-src 'none'\n"
        "\n"
        "<!doctype html>\n"
        "<html lang=\"uz\"><body><h1>Sport maktabi portali</h1></body></html>\n"
    )

    new_http = (
        "HTTP/1.1 200 OK\n"
        "Date: Thu, 19 Nov 2026 09:00:00 GMT\n"
        "Server: nginx/1.26\n"
        "Content-Type: text/html; charset=utf-8\n"
        "Strict-Transport-Security: max-age=31536000; includeSubDomains\n"
        "X-Content-Type-Options: nosniff\n"
        "X-Frame-Options: SAMEORIGIN\n"
        "Referrer-Policy: strict-origin-when-cross-origin\n"
        "Content-Security-Policy: default-src 'self'; script-src 'self' https://static.sport.example https://cdn-stat77.example; style-src 'self' https://fonts.sport.example; object-src 'none'\n"
        "\n"
        "<!doctype html>\n"
        "<html lang=\"uz\"><body><h1>Sport maktabi portali</h1></body></html>\n"
    )

    rng = random.Random(202608)
    decoy_domains = [
        "static.sport.example",
        "fonts.sport.example",
        "img.sport.example",
        "media.sport.example",
        "metrics.sport.example",
    ]
    log_lines = []
    for i in range(56):
        dom = decoy_domains[i % len(decoy_domains)]
        mm = i // 2
        ss = (i * 19) % 60
        part_no = (i % 4) + 1
        decoy_rot = codecs.encode(f"normal_{i:02d}", "rot_13")
        log_lines.append(
            f"2026-11-19T11:{mm:02d}:{ss:02d}Z | {dom} | {part_no:02d}:{decoy_rot}"
        )

    times = ["11:04:12Z", "11:09:45Z", "11:16:28Z", "11:22:51Z"]
    for idx, (ts, chunk) in enumerate(zip(times, chunks), start=1):
        log_lines.append(f"2026-11-19T{ts} | cdn-stat77.example | {idx:02d}:{chunk}")

    rng.shuffle(log_lines)

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "eski_javob.http").write_text(old_http, encoding="utf-8", newline="\n")
    (FILES_DIR / "yangi_javob.http").write_text(new_http, encoding="utf-8", newline="\n")
    (FILES_DIR / "csp_hisobot.log").write_text("\n".join(log_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
