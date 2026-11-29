import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["noyob-tashrif"].strip()

    rng = random.Random(4242)
    normal_ips = ["192.0.2.10", "192.0.2.11", "192.0.2.12", "192.0.2.13", "192.0.2.14"]
    users = ["ali", "dilnoza", "jasur", "malika", "sardor"]

    lines = []
    for i in range(120):
        ip = normal_ips[i % len(normal_ips)]
        user = users[i % len(users)]
        decoy = ("KIBER" + "{oddiy_kirish_%03d}" % i).encode("ascii").hex()
        mm = i // 60
        ss = i % 60
        lines.append(f"2026-11-12T09:{mm:02d}:{ss:02d}Z {ip} user={user} token={decoy}")

    anomaly = f"2026-11-12T09:01:17Z 192.0.2.99 user=mehmon token={flag.encode('utf-8').hex()}"
    lines.insert(73, anomaly)
    rng.shuffle(lines)

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "kirish.log").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
