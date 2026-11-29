import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["robots-yoli"].strip()
    b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")

    robots = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /maxfiy-panel/zaxira.txt\n"
        "Sitemap: https://portal.cyberyurt.example/sitemap.xml\n"
    )
    index_http = (
        "HTTP/1.1 200 OK\n"
        "Host: portal.cyberyurt.example\n"
        "X-Request-Path: /\n"
        "Content-Type: text/html; charset=utf-8\n\n"
        "<h1>Portal bosh sahifasi</h1>\n"
    )
    panel_http = (
        "HTTP/1.1 403 Forbidden\n"
        "Host: portal.cyberyurt.example\n"
        "X-Request-Path: /maxfiy-panel/\n"
        "Content-Type: text/plain\n\n"
        "Kirish taqiqlangan\n"
    )
    zaxira_http = (
        "HTTP/1.1 200 OK\n"
        "Host: portal.cyberyurt.example\n"
        "X-Request-Path: /maxfiy-panel/zaxira.txt\n"
        f"X-Backup-Token: {b64}\n"
        "Content-Type: text/plain; charset=utf-8\n\n"
        "Zaxira nusxa sarlavhada saqlangan.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "robots.txt").write_text(robots, encoding="utf-8", newline="\n")
    (FILES_DIR / "index.http").write_text(index_http, encoding="utf-8", newline="\n")
    (FILES_DIR / "panel_javob.http").write_text(panel_http, encoding="utf-8", newline="\n")
    (FILES_DIR / "zaxira_javob.http").write_text(zaxira_http, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
