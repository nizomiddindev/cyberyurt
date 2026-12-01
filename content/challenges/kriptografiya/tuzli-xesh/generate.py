import base64
import hashlib
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

SALT = "yurt26"
REAL_PASSWORD = "kitob_siri"
CANDIDATES = [
    "kutubxona26",
    "darslik01",
    "oqituvchi",
    "kitob_siri",
    "javon_12",
    "varaq2026",
    "bilim_uyi",
    "arxiv_kod",
]


def pack(text: str) -> str:
    b64 = base64.b64encode(text.encode("ascii"))
    return b64.hex()


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["tuzli-xesh"].strip()

    target_hash = hashlib.sha256(f"{SALT}:{REAL_PASSWORD}".encode("utf-8")).hexdigest()

    hash_txt = "\n".join([
        "# Kutubxona tizimi zaxira yozuvi (2026-10-11)",
        "HOST=kutubxona.maktab.example",
        "USER=kutubxonachi",
        f"SALT={SALT}",
        f"SHA256={target_hash}",
        "FORMAT=sha256(SALT + ':' + PAROL)  # oxirida yangi qator yo‘q (echo -n)",
        "",
    ])

    lugat_txt = "\n".join(CANDIDATES) + "\n"

    rows = ["# parol:hex(base64(kalit))"]
    for idx, word in enumerate(CANDIDATES, start=1):
        payload = pack(flag) if word == REAL_PASSWORD else pack(f"xato_nomzod_{idx:02d}_davom_eting")
        rows.append(f"{word}:{payload}")
    kalitlar_tsv = "\n".join(rows) + "\n"

    tuzilma_txt = "\n".join([
        "Tuzli SHA-256 xesh tekshiruvi",
        "-----------------------------",
        "Tizim parolni saqlashdan oldin tuz qo‘shadi: <SALT>:<PAROL>",
        "Terminalda yangi qator belgisisiz xesh olish uchun -n bayrog‘ini bering:",
        "  echo -n 'yurt26:darslik01' | sha256sum",
        "Xuddi shu tekshiruvni /asboblar sahifasidagi SHA-256 bo‘limida ham bajarish mumkin.",
        "",
    ])

    kutubxona_log = "\n".join([
        "2026-10-11 08:40:02 [INFO] Katalog indeksi yangilandi (4120 kitob)",
        "2026-10-11 09:15:18 [WARN] Eski xesh jadvali hash.txt ga ko‘chirildi",
        "2026-10-11 10:02:49 [INFO] Zaxira nusxa 192.0.2.55 ga saqlandi",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "hash.txt").write_text(hash_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "lugat.txt").write_text(lugat_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "kalitlar.tsv").write_text(kalitlar_tsv, encoding="utf-8", newline="\n")
    (FILES_DIR / "tuzilma.txt").write_text(tuzilma_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "kutubxona.log").write_text(kutubxona_log, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
