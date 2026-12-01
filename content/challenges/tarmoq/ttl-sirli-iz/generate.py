import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(90 - (ord(ch) - 65)))
        elif "a" <= ch <= "z":
            out.append(chr(122 - (ord(ch) - 97)))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ttl-sirli-iz"].strip()
    atb = atbash(flag)

    # Split into 2-byte chunks -> 4 hex chars per packet
    chunks = [atb[i : i + 2].encode("utf-8").hex() for i in range(0, len(atb), 2)]

    rng = random.Random(202614)
    raw_entries = []

    # Normal Linux (ttl=64) and Windows (ttl=128) ICMP traffic
    for i in range(95):
        ttl = 64 if i % 2 == 0 else 128
        src = f"10.20.5.{10 + (i % 25)}"
        seq = (i % 30) + 1
        decoy_hex = f"{rng.randrange(0, 65536):04x}"
        raw_entries.append((f"{src} -> 10.20.5.1", f"ttl={ttl}", f"ICMP seq={seq:02d} data={decoy_hex}"))

    # Covert channel packets with anomalous ttl=199 (out of order + 4 retransmissions)
    covert = []
    for idx, hex_val in enumerate(chunks, start=1):
        entry = ("10.20.5.44 -> 10.20.5.1", "ttl=199", f"ICMP seq={idx:02d} data={hex_val}")
        covert.append(entry)
        if idx in (2, 5, 9, 12):
            covert.append(entry)  # duplicate retransmission

    all_entries = raw_entries + covert
    rng.shuffle(all_entries)

    lines = [
        f"Frame {idx:03d} | {flow} | {ttl} | {payload}"
        for idx, (flow, ttl, payload) in enumerate(all_entries, start=1)
    ]

    mezon = (
        "IP TTL (Time-To-Live) standart qiymatlari\n"
        "=========================================\n"
        "- Linux / macOS qurilmalari : 64\n"
        "- Windows qurilmalari       : 128\n"
        "- Tarmoq marshrutizatorlari : 255\n\n"
        "Eslatma: yashirin kanal paketlari tartibsiz kelgan va ayrimlari ikki marta takrorlangan.\n"
        "Data qismi hex bilan kodlangan Atbash (oyna alifbo) matnini saqlaydi.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "icmp_capture.txt").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "ttl_mezon.txt").write_text(mezon, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
