import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["port-skaner"].strip()

    rng = random.Random(6060)
    lines = []
    normal_ips = ["192.0.2.21", "192.0.2.22", "192.0.2.23", "198.51.100.12"]

    for i in range(50):
        src = normal_ips[i % len(normal_ips)]
        dpt = 443 if i % 2 == 0 else 80
        lines.append(
            f"2026-11-15T14:00:{i:02d}Z FW SRC={src} DST=192.0.2.100 DPT={dpt} FLAG=ACK NOTE=ok_traffic"
        )

    scan_ports = [
        21, 22, 23, 25, 53, 80, 110, 143, 443, 445,
        993, 1433, 3306, 3389, 5432, 6379, 8000, 8080, 8443, 9000,
    ]
    for idx, port in enumerate(scan_ports):
        note = (flag if port == 8443 else "KIBER" + "{yopiq_port_%d}" % port)[::-1]
        lines.append(
            f"2026-11-15T14:01:{idx:02d}Z FW SRC=203.0.113.77 DST=192.0.2.100 DPT={port} FLAG=SYN NOTE={note}"
        )

    # A couple normal SYN packets so uniq -c is meaningful
    for src in normal_ips:
        lines.append(
            f"2026-11-15T14:00:55Z FW SRC={src} DST=192.0.2.100 DPT=443 FLAG=SYN NOTE=handshake"
        )

    rng.shuffle(lines)
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "firewall.log").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
