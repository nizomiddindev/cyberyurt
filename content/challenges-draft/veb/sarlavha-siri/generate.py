import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["sarlavha-siri"].strip()
    hx = flag.encode("utf-8").hex()
    step = len(hx) // 4
    chunks = [
        ("01", hx[0:step]),
        ("02", hx[step : 2 * step]),
        ("03", hx[2 * step : 3 * step]),
        ("04", hx[3 * step :]),
    ]

    responses = [
        (
            "HTTP/1.1 200 OK",
            "Server: nginx/1.24",
            "X-Request-Id: req-1001",
            f"X-Trace-Chunk: {chunks[2][0]}:{chunks[2][1]}",
            '{"status":"ok","page":1}',
        ),
        (
            "HTTP/1.1 304 Not Modified",
            "Server: nginx/1.24",
            "X-Request-Id: req-1002",
            "Cache-Control: max-age=60",
            "",
        ),
        (
            "HTTP/1.1 200 OK",
            "Server: nginx/1.24",
            "X-Request-Id: req-1003",
            f"X-Trace-Chunk: {chunks[0][0]}:{chunks[0][1]}",
            '{"status":"ok","page":2}',
        ),
        (
            "HTTP/1.1 200 OK",
            "Server: nginx/1.24",
            "X-Request-Id: req-1004",
            f"X-Trace-Chunk: {chunks[3][0]}:{chunks[3][1]}",
            '{"status":"ok","page":3}',
        ),
        (
            "HTTP/1.1 403 Forbidden",
            "Server: nginx/1.24",
            "X-Request-Id: req-1005",
            "X-Debug-Hint: only-valid-chunks",
            '{"error":"forbidden"}',
        ),
        (
            "HTTP/1.1 200 OK",
            "Server: nginx/1.24",
            "X-Request-Id: req-1006",
            f"X-Trace-Chunk: {chunks[1][0]}:{chunks[1][1]}",
            '{"status":"ok","page":4}',
        ),
    ]

    blocks = []
    for status, srv, req_id, extra, body in responses:
        blocks.append(
            f"{status}\nHost: api.maktab.example\n{srv}\n{req_id}\n{extra}\n\n{body}\n"
        )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "api_trace.http").write_text("\n".join(blocks), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
