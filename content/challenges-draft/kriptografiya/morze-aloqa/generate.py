import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

MORSE = {
    "0": "-----",
    "1": ".----",
    "2": "..---",
    "3": "...--",
    "4": "....-",
    "5": ".....",
    "6": "-....",
    "7": "--...",
    "8": "---..",
    "9": "----.",
    "a": ".-",
    "b": "-...",
    "c": "-.-.",
    "d": "-..",
    "e": ".",
    "f": "..-.",
}


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["morze-aloqa"].strip()
    hex_str = flag.encode("utf-8").hex()

    rng = random.Random(202611)
    log_lines = [
        "# Radio qabul qilgich jurnali: relay.maktab.example",
        "INFO 10:00:00 SINXRONIZATSIYA BOSHLANDI",
    ]
    for i, nibble in enumerate(hex_str):
        if i % 3 == 0:
            db = rng.randint(-88, -62)
            log_lines.append(f"NOISE 10:00:{i:02d} SIGNAL={db}dBm")
        log_lines.append(f"RX_{i:03d} MORZE {MORSE[nibble]}")
    log_lines.append("INFO 10:01:00 UZATISH YAKUNLANDI")

    table_lines = ["# Xalqaro Morze jadvali (o‘n oltilik belgilar)"]
    for k, v in MORSE.items():
        table_lines.append(f"{k} = {v}")

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "radio.log").write_text("\n".join(log_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "jadval.txt").write_text("\n".join(table_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
