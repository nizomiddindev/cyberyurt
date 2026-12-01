import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def encode_padded_json_line(obj: dict[str, str]) -> str:
    raw = json.dumps(obj, separators=(",", ":"))
    # Pad inside the JSON object before '}' so len(bytes + '\n') % 3 == 0 (no '=' padding in Base64)
    while (len(raw.encode("utf-8")) + 1) % 3 != 0:
        raw = raw[:-1] + " }"
    return base64.b64encode((raw + "\n").encode("utf-8")).decode("ascii")


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["zaif-kuki"].strip()

    rng = random.Random(202607)
    users = [
        ("u104", "student", "9A"),
        ("u118", "student", "9B"),
        ("u129", "student", "10A"),
        ("u142", "student", "8A"),
        ("u155", "student", "10B"),
        ("u163", "student", "9A"),
        ("u178", "student", "11A"),
        ("u186", "student", "8B"),
        ("u205", "student", "9B"),
        ("u219", "student", "10A"),
        ("u234", "student", "11B"),
        ("u247", "student", "8A"),
        ("u261", "student", "9A"),
        ("u275", "student", "10B"),
        ("u719", "admin", "staff"),
    ]
    rng.shuffle(users)

    req_blocks = []
    panel_lines = []
    for idx, (uid, role, grp) in enumerate(users, start=1):
        cookie_val = encode_padded_json_line({"uid": uid, "role": role, "grp": grp})
        assert "=" not in cookie_val
        req_blocks.append(
            f"GET /klub/kabinet HTTP/1.1\n"
            f"Host: klub.yurt.example\n"
            f"User-Agent: Mozilla/5.0\n"
            f"Cookie: club_role={cookie_val}; theme=dark\n"
            f"X-Request-No: {idx:02d}\n"
        )
        if uid == "u719":
            note_b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")[::-1]
            status = "200"
        else:
            decoy = f"student_session_{uid}_ok_2026"
            note_b64 = base64.b64encode(decoy.encode("utf-8")).decode("ascii")[::-1]
            status = "403"
        panel_lines.append(f"X-Session-UID: {uid} | STATUS={status} | {note_b64}")

    rng.shuffle(panel_lines)

    eslatma = (
        "Cookie xavfsizligi eslatmasi\n"
        "============================\n"
        "club_role cookie qiymati Base64 bilan kodlangan JSON matnidir.\n"
        "admin_panel.http dagi uchinchi ustun esa teskari yozilgan Base64 audit yozuvidir.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "sessiya_izlari.http").write_text("\n".join(req_blocks) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "admin_panel.http").write_text("\n".join(panel_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
