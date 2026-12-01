import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def split_even(text: str, parts: int) -> list[str]:
    base, rem = divmod(len(text), parts)
    out = []
    pos = 0
    for i in range(parts):
        step = base + (1 if i < rem else 0)
        out.append(text[pos : pos + step])
        pos += step
    return out


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["zanjir-izlari"].strip()
    chunks = [part.encode("utf-8").hex() for part in split_even(flag, 5)]

    chain = [
        ("boshlash.cfg", "qism_k4.cfg", "2026-11-14 08:10", "motor_nazorat", chunks[0]),
        ("qism_k4.cfg", "qism_m9.cfg", "2026-11-14 08:12", "sensor_ulash", chunks[1]),
        ("qism_m9.cfg", "qism_b2.cfg", "2026-11-14 08:15", "quvvat_oqim", chunks[2]),
        ("qism_b2.cfg", "qism_t7.cfg", "2026-11-14 08:19", "aloqa_shina", chunks[3]),
        ("qism_t7.cfg", "TUGADI", "2026-11-14 08:23", "yakuniy_tekshiruv", chunks[4]),
    ]

    decoys = [
        ("qism_a1.cfg", "qism_d6.cfg", "2026-11-10 14:02", "eski_modul", "sinov_01_eski".encode().hex()),
        ("qism_d6.cfg", "qism_a1.cfg", "2026-11-10 14:05", "halqa_sinov", "halqa_qism_02".encode().hex()),
        ("qism_p3.cfg", "qism_z8.cfg", "2026-11-11 17:44", "arxiv_qism", "arxiv_fayl_03".encode().hex()),
        ("qism_z8.cfg", "BEKOR", "2026-11-11 17:49", "toxtatilgan", "bekor_qism_04".encode().hex()),
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    for fname, nxt, ts, mod, hex_val in chain + decoys:
        body = (
            f"# Robototexnika to‘garagi sozlama fayli\n"
            f"MODUL={mod}\n"
            f"SANA={ts}\n"
            f"KEYINGI={nxt}\n"
            f"BOLAK={hex_val}\n"
            f"HOLAT=FAOL\n"
        )
        (FILES_DIR / fname).write_text(body, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
