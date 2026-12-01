import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def make_config(idx: int, refs: list[str]) -> str:
    return "\n".join([
        f"# Maktab serveri konfiguratsiya moduli #{idx:02d}",
        f"server_name = modul-{idx:02d}.maktab.example",
        f"bind_ip = 10.0.{idx}.10",
        f"port = {8080 + idx}",
        "workers = 2",
        "timeout_sec = 30",
        f"# cache_ref={refs[0]}",
        "log_level = info",
        f"log_path = /var/log/modul_{idx:02d}.log",
        "max_upload_mb = 5",
        "tls_min = 1.3",
        f"health_url = /status/{idx:02d}",
        "rate_limit = 60",
        f"# cache_ref={refs[1]}",
        "session_cookie = secure",
        "gzip = on",
        "keepalive = 15",
        "static_dir = /srv/www/static",
        f"# cache_ref={refs[2]}",
        "backup_enabled = true",
        "",
    ])


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["zaxira-farqi"].strip()
    assert len(flag) == 24, "zaxira-farqi flag must be 24 chars"

    rev_b64 = base64.b64encode(flag.encode("ascii")).decode("ascii")[::-1]
    assert len(rev_b64) == 32
    injected_refs = [rev_b64[0:11], rev_b64[11:22], rev_b64[22:32]]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    for idx in range(1, 6):
        base_refs = [f"norm_{idx:02d}_a", f"norm_{idx:02d}_b", f"norm_{idx:02d}_c"]
        old_text = make_config(idx, base_refs)
        new_text = make_config(idx, injected_refs) if idx == 3 else old_text
        (FILES_DIR / f"eski_{idx:02d}.conf").write_text(old_text, encoding="utf-8", newline="\n")
        (FILES_DIR / f"yangi_{idx:02d}.conf").write_text(new_text, encoding="utf-8", newline="\n")

    izoh = "\n".join([
        "Zaxira nusxalar solishtiruv eslatmasi",
        "-------------------------------------",
        "eski_01..05.conf — 2026-10-18 23:00 zaxirasi",
        "yangi_01..05.conf — 2026-10-19 23:00 zaxirasi",
        "Bir xil fayllarning SHA-256 xeshi bir xil bo‘ladi.",
        "O‘zgargan juftlikni topib, diff buyrug‘i bilan qo‘shilgan satrlarni ko‘ring.",
        "Yashirin yozuv avval Base64 qilingan, so‘ng teskari o‘girilib 3 bo‘lakka bo‘lingan.",
        "",
    ])
    (FILES_DIR / "zaxira_izoh.txt").write_text(izoh, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
