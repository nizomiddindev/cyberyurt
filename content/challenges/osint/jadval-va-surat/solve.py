import base64
import codecs
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    event_time = None
    p1 = None
    for line in (FILES_DIR / "jadval.txt").read_text(encoding="utf-8").splitlines():
        if "Robotlar poygasi" in line:
            event_time = line.split("|", 1)[0].strip()
            p1 = line.split("KOD:", 1)[1].strip()
            break
    if not event_time or not p1:
        raise RuntimeError("Event not found in jadval.txt")

    cam_id = None
    p2 = None
    for line in (FILES_DIR / "surat_qaydlar.txt").read_text(encoding="utf-8").splitlines():
        if f"TIME={event_time}" in line and "PLACE=sharqiy_kirish" in line:
            cam_id = line.split("CAM_ID=", 1)[1].split("|", 1)[0].strip()
            p2 = line.split("KOD:", 1)[1].strip()
            break
    if not cam_id or not p2:
        raise RuntimeError("Matching photo note not found")

    p3 = None
    for line in (FILES_DIR / "pavilyonlar.tsv").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"{cam_id}\t"):
            p3 = line.split("KOD:", 1)[1].strip()
            break
    if not p3:
        raise RuntimeError("Matching pavilion camera not found")

    rot13_text = base64.b64decode(p1 + p2 + p3).decode("utf-8")
    print(codecs.decode(rot13_text, "rot_13"))


if __name__ == "__main__":
    main()
