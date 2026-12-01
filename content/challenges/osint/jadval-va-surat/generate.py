import base64
import codecs
import json
import random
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
    flag = flags["jadval-va-surat"].strip()
    rot13_flag = codecs.encode(flag, "rot_13")
    b64_text = base64.b64encode(rot13_flag.encode("utf-8")).decode("ascii")
    p1, p2, p3 = split_even(b64_text, 3)

    rng = random.Random(202617)

    events = [
        ("09:30", "Ochilish marosimi", "A-pavilyon"),
        ("10:15", "3D bosma namoyishi", "C-pavilyon"),
        ("11:00", "Dronlar parvozi", "Ochiq maydon"),
        ("11:45", "Kiberxavfsizlik viktorinasi", "A-pavilyon"),
        ("12:30", "Quyosh batareyasi tajribasi", "D-pavilyon"),
        ("13:15", "Maktab loyihalari ko‘rgazmasi", "C-pavilyon"),
        ("14:30", "Robotlar poygasi", "B-pavilyon"),
        ("15:15", "Sensorlar ustaxonasi", "D-pavilyon"),
        ("16:00", "Algoritm marafoni", "A-pavilyon"),
        ("16:45", "Yopilish va taqdirlash", "A-pavilyon"),
    ]
    jadval_lines = ["# Navro‘z texno-festivali jadvali (VAQT | TADBIR | PAVILYON | KOD)"]
    for idx, (tm, title, hall) in enumerate(events, start=1):
        kod = p1 if title == "Robotlar poygasi" else base64.b64encode(f"jadval_{idx:02d}".encode()).decode()[:len(p1)]
        jadval_lines.append(f"{tm} | {title} | {hall} | KOD:{kod}")

    photos = [
        ("IMG_01", "10:15", "sharqiy_kirish", "CAM-401", "Ertalabki soya uzun, C-pavilyon tomonga yo‘l"),
        ("IMG_02", "11:00", "shimoliy_darvoza", "CAM-402", "Ochiq maydonda dronlar ko‘tarilmoqda"),
        ("IMG_03", "11:45", "janubiy_hovli", "CAM-403", "A-pavilyon oldida ishtirokchilar"),
        ("IMG_04", "12:30", "sharqiy_kirish", "CAM-404", "Tushki quyosh tik tushgan"),
        ("IMG_05", "14:30", "garbiy_chiqish", "CAM-405", "Avtobus bekati yonidagi stend"),
        ("IMG_06", "14:30", "shimoliy_darvoza", "CAM-406", "Katta bayroq va ro‘yxatga olish stoli"),
        ("IMG_07", "14:30", "sharqiy_kirish", "CAM-407", "B-pavilyon banneri va robotlar yo‘lagi ko‘rinadi"),
        ("IMG_08", "15:15", "sharqiy_kirish", "CAM-408", "D-pavilyon dastgohlari tashilmoqda"),
        ("IMG_09", "14:30", "janubiy_hovli", "CAM-409", "Ichimlik suvi nuqtasi"),
        ("IMG_10", "16:00", "garbiy_chiqish", "CAM-410", "Kechki salqin soya"),
        ("IMG_11", "16:45", "shimoliy_darvoza", "CAM-411", "Sahnaga chiqish yo‘lagi"),
        ("IMG_12", "13:15", "sharqiy_kirish", "CAM-412", "Tushlik vaqtidagi mehmonlar oqimi"),
    ]
    surat_lines = ["# Festival suratlari dala qaydlari"]
    for idx, (img, tm, place, cam, note) in enumerate(photos, start=1):
        kod = p2 if cam == "CAM-407" else base64.b64encode(f"surat_{idx:02d}_x".encode()).decode()[:len(p2)]
        surat_lines.append(f"{img} | TIME={tm} | PLACE={place} | CAM_ID={cam} | NOTE={note} | KOD:{kod}")

    pav_rows = []
    halls = ["A-pavilyon", "B-pavilyon", "C-pavilyon", "D-pavilyon"]
    for idx in range(1, 13):
        cam = f"CAM-{400 + idx}"
        hall = "B-pavilyon" if cam == "CAM-407" else halls[idx % len(halls)]
        kod = p3 if cam == "CAM-407" else base64.b64encode(f"pav_{idx:02d}_ok".encode()).decode()[:len(p3)]
        pav_rows.append(f"{cam}\t{hall}\tnavbatchi_{idx:02d}\tKOD:{kod}")
    rng.shuffle(pav_rows)
    pav_lines = ["# CAM_ID\tPAVILYON\tMASUL\tKOD"] + pav_rows

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "jadval.txt").write_text("\n".join(jadval_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "surat_qaydlar.txt").write_text("\n".join(surat_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "pavilyonlar.tsv").write_text("\n".join(pav_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
