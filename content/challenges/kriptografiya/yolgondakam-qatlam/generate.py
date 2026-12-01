import base64
import codecs
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

REAL_TAG = "yurt7"


def encode_layers(text: str) -> str:
    step1 = codecs.encode(text, "rot_13")
    step2 = step1[::-1]
    step3 = step2.encode("ascii").hex()
    return base64.b64encode(step3.encode("ascii")).decode("ascii")


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["yolgondakam-qatlam"].strip()

    tag_b32 = base64.b32encode(REAL_TAG.encode("ascii")).decode("ascii")
    assert tag_b32 == "PF2XE5BX"

    real_payload = encode_layers(flag)
    decoys = [
        ("test1", base64.b64encode("Bu chalg‘ituvchi qatlam: kalit.b32 ni tekshiring!".encode("utf-8")).decode("ascii")),
        ("xato2", base64.b64encode(b"Soxta paket: boshqa TAG kerak.".hex().encode("ascii")).decode("ascii")),
        ("sinov", encode_layers("bu_haqiqiy_bayroq_emas_tagni_tekshiring")),
        ("demo4", base64.b64encode("Noto‘g‘ri qatlam: base32_jadval.txt ni o‘qing.".encode("utf-8")).decode("ascii")),
        ("zaxir", encode_layers("eski_zaxira_sinov_yozuvi_2025")),
    ]

    lines = [
        "# Tarmoq stansiyasi kodlangan paketlar jurnali (2026-10-17)",
        "# Manba: stansiya-05.sinov.example (203.0.113.19)",
        "# Har bir haqiqiy paket tartibi: ROT13 -> teskari (rev) -> hex -> Base64",
    ]
    all_entries = decoys[:3] + [(REAL_TAG, real_payload)] + decoys[3:]
    for tag, payload in all_entries:
        lines.append(f"TAG={tag};QATLAM={payload}")
    paketlar_log = "\n".join(lines) + "\n"

    base32_jadval = "\n".join([
        "RFC 4648 Base32 jadvali (har belgi = 5 bit)",
        "-------------------------------------------",
        "A=00000  B=00001  C=00010  D=00011  E=00100  F=00101  G=00110  H=00111",
        "I=01000  J=01001  K=01010  L=01011  M=01100  N=01101  O=01110  P=01111",
        "Q=10000  R=10001  S=10010  T=10011  U=10100  V=10101  W=10110  X=10111",
        "Y=11000  Z=11001  2=11010  3=11011  4=11100  5=11101  6=11110  7=11111",
        "",
        "8 ta Base32 belgi = 40 bit = 5 ta ASCII bayt (10 ta 4-bit hex raqam).",
        "",
    ])

    eslatma = "\n".join([
        "Stansiya eslatmasi:",
        "1. kalit.b32 ichidagi Base32 yorlig‘ini ochib haqiqiy TAG nomini aniqlang.",
        "2. paketlar.log dagi boshqa TAG yozuvlari ataylab chalg‘itish uchun qo‘yilgan.",
        "3. Haqiqiy QATLAM ni teskari tartibda oching: Base64 -> hex -> rev -> ROT13.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "kalit.b32").write_text(f"{tag_b32}\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "paketlar.log").write_text(paketlar_log, encoding="utf-8", newline="\n")
    (FILES_DIR / "base32_jadval.txt").write_text(base32_jadval, encoding="utf-8", newline="\n")
    (FILES_DIR / "eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
