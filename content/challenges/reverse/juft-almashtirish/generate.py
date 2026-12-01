import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

SCRIPT_PY = '''"""Informatika to‘garagi kirish tekshiruvchisi (sinov versiyasi)."""
from pathlib import Path


def ozgartir(kod: str) -> str:
    # 1-qadam: matnni teskari o‘girish
    s = kod[::-1]
    # 2-qadam: har ikkita qo‘shni belgini o‘rin almashtirish (0<->1, 2<->3, ...)
    natija = []
    for i in range(0, len(s), 2):
        natija.append(s[i + 1])
        natija.append(s[i])
    return "".join(natija)


def tekshir(kod: str) -> bool:
    if len(kod) % 2 != 0:
        return False
    for qator in Path("sozlama.dat").read_text(encoding="utf-8").splitlines():
        if qator.startswith("TARGET="):
            kutilgan = qator.split("=", 1)[1].strip()
            return ozgartir(kod) == kutilgan
    return False
'''


def transform(text: str) -> str:
    s = text[::-1]
    out = []
    for i in range(0, len(s), 2):
        out.append(s[i + 1])
        out.append(s[i])
    return "".join(out)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["juft-almashtirish"].strip()
    assert len(flag) % 2 == 0, "juft-almashtirish flag must have even length"

    target = transform(flag)

    sozlama = "\n".join([
        "# Informatika to‘garagi sinov tizimi sozlamalari",
        "APP_NAME=togarak-sinov",
        "HOST=sinov.maktab.example",
        "PORT=8088",
        "MAX_TRIES=5",
        f"TARGET={target}",
        "LOG_FILE=sinov.log",
        "",
    ])

    sinov_log = "\n".join([
        "2026-10-12 14:01:10 [WARN] Xato kod: urinish #1 (192.168.1.14)",
        "2026-10-12 14:01:28 [WARN] Xato kod: urinish #2 (192.168.1.14)",
        "2026-10-12 14:05:00 [INFO] Tekshiruv skripti tekshir.py faol",
        "",
    ])

    izoh = "\n".join([
        "Dasturchi eslatmasi:",
        "tekshir.py kodi ochiq turibdi. sozlama.dat dagi TARGET qiymatini",
        "qadam-baqadam teskari o‘girib asl kirish kodini tiklash mumkin.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "tekshir.py").write_text(SCRIPT_PY, encoding="utf-8", newline="\n")
    (FILES_DIR / "sozlama.dat").write_text(sozlama, encoding="utf-8", newline="\n")
    (FILES_DIR / "sinov.log").write_text(sinov_log, encoding="utf-8", newline="\n")
    (FILES_DIR / "izoh.txt").write_text(izoh, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
