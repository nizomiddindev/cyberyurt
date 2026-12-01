import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def to_binary(text: str) -> str:
    return " ".join(f"{b:08b}" for b in text.encode("ascii"))


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ikkilik-xabar"].strip()

    bits = to_binary(flag)
    decoy = to_binary("SINOV_OK_2026")

    signal_txt = "\n".join([
        "# Fizika laboratoriyasi raqamli signal qaydnomasi",
        "# Stansiya: lab-sensor-02.example (192.0.2.24)",
        "2026-10-12 08:30:01 [INFO] Datchik ishga tushdi (8-bit ASCII rejimi)",
        "2026-10-12 08:30:05 [DATA] Harorat: 21.8 C | Bosim: 101.2 kPa",
        f"SINOV: {decoy}",
        "2026-10-12 08:31:00 [DATA] Harorat: 21.9 C | Bosim: 101.2 kPa",
        "2026-10-12 08:32:00 [WARN] Sinov kaliti qaydnomaga yozildi",
        f"KOD: {bits}",
        "2026-10-12 08:33:00 [DATA] Harorat: 22.0 C | Bosim: 101.1 kPa",
        "2026-10-12 08:34:00 [INFO] Qaydnoma yopildi",
        "",
    ])

    kalibr_txt = "\n".join([
        "4 bit -> 16-lik (hex) moslik jadvali",
        "------------------------------------",
        "0000 = 0   0100 = 4   1000 = 8   1100 = c",
        "0001 = 1   0101 = 5   1001 = 9   1101 = d",
        "0010 = 2   0110 = 6   1010 = a   1110 = e",
        "0011 = 3   0111 = 7   1011 = b   1111 = f",
        "",
        "Namuna: 'A' = 01000001 -> 0100(4) 0001(1) -> 41 (hex)",
        "",
    ])

    jurnal_log = "\n".join([
        f"2026-10-12 08:{m:02d}:00 sensor=02 temp={21.5 + (m % 5) * 0.1:.1f}C status=OK"
        for m in range(10, 30)
    ]) + "\n"

    tuzilma_txt = "\n".join([
        "Ma'lumot formati haqida eslatma",
        "Har bir belgi 8 bitlik blok (1 bayt) ko‘rinishida yoziladi.",
        "Ikkita 4 bitlik qism bitta 16-lik baytga teng bo‘ladi.",
        "Terminalda sed + xxd -r -p yoki /asboblar sahifasidan foydalanishingiz mumkin.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "signal.txt").write_text(signal_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "kalibr.txt").write_text(kalibr_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "jurnal.log").write_text(jurnal_log, encoding="utf-8", newline="\n")
    (FILES_DIR / "tuzilma.txt").write_text(tuzilma_txt, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
