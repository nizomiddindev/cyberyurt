import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["oxshash-domen"].strip()
    flag_b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")

    rng = random.Random(202618)
    paths = [
        "dars/jadval",
        "baholar/chorak",
        "vazifa/matematika",
        "vazifa/informatika",
        "elon/olimpiada",
        "kutubxona/kitob",
        "xabarlar/sinf",
        "profil/sozlama",
    ]
    urls = []
    for i in range(1, 30):
        p = paths[i % len(paths)]
        decoy = base64.b64encode(f"rasmiy_havola_{i:02d}_maktab".encode("utf-8")).decode("ascii")
        urls.append(f"https://kundalik-maktab.example/{p}/{100 + i}?ref={decoy}")

    # One ASCII look-alike domain: "rn" instead of "m"
    urls.append(f"https://kundalik-rnaktab.example/kirish/tasdiq?ref={flag_b64}")
    rng.shuffle(urls)

    qoida = (
        "O‘xshash domenlarni (look-alike) aniqlash qoidasi\n"
        "==================================================\n"
        "Rasmiy maktab domeni: kundalik-maktab.example\n\n"
        "Ko‘p uchraydigan aldamchi almashtirishlar:\n"
        "  - m  o‘rniga  rn  (rnaktab)\n"
        "  - l  o‘rniga  1   (kunda1ik)\n"
        "  - o  o‘rniga  0   (p0rtal)\n"
        "Ro‘yxatdagi rasmiy domendan farqli qatorni grep -v bilan ajrating.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "havolalar.txt").write_text("\n".join(urls) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "tekshiruv_qoida.txt").write_text(qoida, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
