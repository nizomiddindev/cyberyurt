import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["har-oninchi-qator"].strip()

    b64_bytes = base64.b64encode(flag.encode("utf-8"))
    # Split b64_bytes into 2-byte chunks -> each chunk is 4 hex chars
    chunks = [b64_bytes[i : i + 2].hex() for i in range(0, len(b64_bytes), 2)]
    # Store newest-first so student must reverse with tac
    reversed_chunks = list(reversed(chunks))

    rng = random.Random(202605)
    total_blocks = len(reversed_chunks)
    lines = []
    # Build newest-first timestamps
    base_sec = total_blocks * 10 * 5

    for blk_idx, real_hex in enumerate(reversed_chunks):
        for offset in range(1, 11):
            line_no = blk_idx * 10 + offset
            t = base_sec - line_no * 5
            hh = 8 + (t // 3600)
            mm = (t % 3600) // 60
            ss = t % 60
            temp = f"{18 + (line_no % 7)}.{(line_no * 3) % 10}C"
            tags = ["DATA", "READ", "MEAS", "TEMP"]
            tag = tags[(line_no * 3) % len(tags)]
            if offset == 10:
                hex_field = real_hex
            else:
                # Decoy 4-char hex that looks like sensor ADC data
                hex_field = f"{rng.randrange(0, 65536):04x}"
            crc = f"{(line_no * 37 + 19) % 256:02x}"
            lines.append(f"PKT-{line_no:03d}|2026-11-20T{hh:02d}:{mm:02d}:{ss:02d}Z|{temp}|{hex_field}|{tag}-{crc}")

    meta = (
        "Maktab ob-havo stansiyasi telemetriya qo‘llanmasi\n"
        "=================================================\n"
        "Fayl: oqim.txt\n"
        "Ustunlar (| bilan ajratilgan): ID | VAQT | HARORAT | HEX_BAYT | HOLAT\n\n"
        "Muhim qoidalar:\n"
        "1. Jurnal yangisidan eskisiga qarab (teskari) yozilgan.\n"
        "2. Datchik har 10 ta paketlik blok yuboradi: 1..9-qatorlar oddiy o‘lchov,\n"
        "   faqat har o‘ninchi qator (10, 20, 30, ...) xizmat ma'lumotini tashiydi.\n"
        "3. Har o‘ninchi qatordagi 4-ustun hex baytlari birlashtirilganda Base64 matn hosil bo‘ladi.\n"
    )
    namuna = "\n".join(lines[:10]) + "\n"

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "oqim.txt").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "sensor_meta.txt").write_text(meta, encoding="utf-8", newline="\n")
    (FILES_DIR / "namuna.txt").write_text(namuna, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
