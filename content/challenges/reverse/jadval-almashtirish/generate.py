import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

SRC_ALPHA = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
DST_ALPHA = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM9876543210"

JS_CODE = f"""// Veb-to‘garak kirish sahifasi tekshiruv skripti (veb.maktab.example)
const ASL = "{SRC_ALPHA}";
const JADVAL = "{DST_ALPHA}";

function jadvalAlmashtir(kirish) {{
  let natija = "";
  for (const ch of kirish) {{
    const idx = ASL.indexOf(ch);
    natija += idx === -1 ? ch : JADVAL[idx];
  }}
  return natija;
}}

export async function tekshir(foydalanuvchiKodi) {{
  const res = await fetch("malumot.json");
  const cfg = await res.json();
  return jadvalAlmashtir(foydalanuvchiKodi) === cfg.expected;
}}
"""


def encode_table(text: str) -> str:
    table = str.maketrans(SRC_ALPHA, DST_ALPHA)
    return text.translate(table)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["jadval-almashtirish"].strip()

    expected = encode_table(flag)

    malumot = json.dumps(
        {
            "app": "veb-togarak-portal",
            "version": "1.4.0",
            "host": "veb.maktab.example",
            "updated": "2026-10-16",
            "expected": expected,
        },
        indent=2,
    ) + "\n"

    sahifa = "\n".join([
        "<!doctype html>",
        '<html lang="uz">',
        "<head><meta charset=\"utf-8\"><title>To‘garak kirish</title></head>",
        "<body>",
        "  <h1>Veb-to‘garak paneli</h1>",
        '  <form id="kirish"><input name="kod" type="password"><button>Kirish</button></form>',
        '  <script src="tekshir.js"></script>',
        "</body>",
        "</html>",
        "",
    ])

    versiya = "\n".join([
        "1.4.0 (2026-10-16): Raqamlar ham teskari jadvalga qo‘shildi.",
        "1.3.0 (2026-10-01): QWERTY almashtirish jadvali kiritildi.",
        "",
    ])

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "tekshir.js").write_text(JS_CODE, encoding="utf-8", newline="\n")
    (FILES_DIR / "malumot.json").write_text(malumot, encoding="utf-8", newline="\n")
    (FILES_DIR / "sahifa.html").write_text(sahifa, encoding="utf-8", newline="\n")
    (FILES_DIR / "versiya.txt").write_text(versiya, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
