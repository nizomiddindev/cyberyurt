from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    chunks = []
    for line in (FILES_DIR / "api_trace.http").read_text(encoding="utf-8").splitlines():
        if line.startswith("X-Trace-Chunk: "):
            chunks.append(line.split(" ", 1)[1].strip())
    chunks.sort()
    hx = "".join(c.split(":", 1)[1] for c in chunks)
    print(bytes.fromhex(hx).decode("utf-8"))


if __name__ == "__main__":
    main()
