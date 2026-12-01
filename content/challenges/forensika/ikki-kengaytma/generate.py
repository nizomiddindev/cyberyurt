import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

# Minimal JPEG structure with SOI (FF D8), APP0 JFIF header, scan data, and EOI (FF D9)
MINIMAL_JPEG = (
    b"\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00"
    b"\xff\xfe\x00\x13Foto togarak 2026\x00"
    b"\xff\xdb\x00\x05\x00\x10\x10\xff\xda\x00\x08\x01\x01\x00\x00\x3f\x00\x7f\x00"
    b"\xff\xd9"
)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ikki-kengaytma"].strip()

    b64 = base64.b64encode(flag.encode("ascii")).decode("ascii")
    appended = (
        b"\n---AFTER_JPEG_EOI---\n"
        b"SOURCE=foto-kamera-02.maktab.example\n"
        + f"APPEND_B64={b64}\n".encode("ascii")
    )

    katalog = "\n".join([
        "fayl;sana;hajm_bayt;izoh",
        f"rasm_01.jpg;2026-10-10 11:20;{len(MINIMAL_JPEG)};Tadbir ochilishi",
        f"bayram.pdf.jpg;2026-10-10 11:45;{len(MINIMAL_JPEG) + len(appended)};Shubhali nom va ortiqcha hajm",
        "",
    ])

    eslatma = "\n".join([
        "Forensika eslatmasi: JPEG tugash belgisi",
        "---------------------------------------",
        "Har bir JPEG fayl FF D8 FF bilan boshlanadi va FF D9 (EOI) bilan tugaydi.",
        "Rasm dasturlari FF D9 dan keyingi baytlarni e'tiborsiz qoldiradi,",
        "lekin xxd va strings bu qo‘shimcha qismni darhol ko‘rsatadi.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "rasm_01.jpg").write_bytes(MINIMAL_JPEG)
    (FILES_DIR / "bayram.pdf.jpg").write_bytes(MINIMAL_JPEG + appended)
    (FILES_DIR / "katalog.csv").write_text(katalog, encoding="utf-8", newline="\n")
    (FILES_DIR / "eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
