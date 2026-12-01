import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def caesar_shift(text: str, shift: int) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr((ord(ch) - 65 + shift) % 26 + 65))
        elif "a" <= ch <= "z":
            out.append(chr((ord(ch) - 97 + shift) % 26 + 97))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["idor-izquvar"].strip()

    rng = random.Random(202610)
    audit_lines = []
    json_lines = []

    normal_users = [1012, 1018, 1025, 1031, 1042, 1054, 1066, 1079, 1083, 1090]
    for i in range(1, 101):
        resp_id = f"r-{i:03d}"
        hh = 9 + (i // 30)
        mm = (i * 3) % 60
        ss = (i * 7) % 60

        if i == 73:
            actor = 1042
            target = 1001
            status = 200
            role = "ustoz"
            shifted = caesar_shift(flag, 9)
            blob = base64.b64encode(shifted.encode("utf-8")).decode("ascii")
        elif i in (17, 29, 41, 55, 64, 82, 91):
            # Blocked IDOR attempts by 1042
            actor = 1042
            target = 1000 + (i % 9)
            status = 403
            role = "taqiqlangan"
            decoy = caesar_shift(f"ruxsat_yoq_{resp_id}_403", 9)
            blob = base64.b64encode(decoy.encode("utf-8")).decode("ascii")
        else:
            actor = normal_users[i % len(normal_users)]
            target = actor
            status = 200
            role = "oquvchi"
            decoy = caesar_shift(f"baho_eksport_{actor}_{resp_id}", 9)
            blob = base64.b64encode(decoy.encode("utf-8")).decode("ascii")

        audit_lines.append(
            f"2026-11-22T{hh:02d}:{mm:02d}:{ss:02d}Z ACTOR={actor} TARGET={target} STATUS={status} RESP={resp_id}"
        )
        json_lines.append(
            json.dumps(
                {
                    "resp": resp_id,
                    "profile_id": target,
                    "role": role,
                    "export_blob": blob,
                },
                separators=(",", ":"),
            )
        )

    rng.shuffle(json_lines)

    eslatma = (
        "IDOR tekshiruv eslatmasi (kundalik.maktab.example)\n"
        "==================================================\n"
        "1. api_audit.log da oddiy so‘rovlarda ACTOR == TARGET bo‘ladi.\n"
        "2. ACTOR != TARGET bo‘lib STATUS=200 qaytgan yozuv — kirish nazorati buzilgan (IDOR) holatdir.\n"
        "3. javoblar.json ichidagi export_blob avval Sezar (+9), so‘ng Base64 bilan kodlangan.\n"
        "   Ochish uchun avval base64 -d, keyin Sezar (-9) qo‘llang.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "api_audit.log").write_text("\n".join(audit_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "javoblar.json").write_text("\n".join(json_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "idor_eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
