import base64
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

COORDS = [(4, 3), (11, 5), (17, 2), (23, 4)]


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["kitob-shifri"].strip()

    prefix = flag[:6]
    suffix = flag[-1:]
    words = flag[6:-1].split("_")
    assert len(words) == 4, "kitob-shifri flag must have 4 underscore-separated words"
    w1, w2, w3, w4 = words

    story_lines = [
        "1 tongda maktab hovlisida sokin shamol esib turardi",
        "2 togarak azolari kutubxona eshigi oldida yigildi",
        "3 har kim ozining eski daftarini stolga qoydi",
        f"4 javondagi {w1} muqovasi sariq qogozdan qilingan edi",
        "5 ustoz bugungi mashgulotda matn tahlilini tushuntirdi",
        "6 derazadan tushgan quyosh nuri xonani yoritib turardi",
        "7 bolalar eski jurnallardan kerakli raqamlarni izlashdi",
        "8 har bir qator tartib bilan raqamlab chiqildi",
        "9 ikkinchi stolda kompyuter ekrani sokin yonib turardi",
        "10 hech kim shoshilmasdan matnni diqqat bilan oqidi",
        f"11 uchinchi bobning oxirgi {w2} burchagida belgi bor edi",
        "12 daftar chetida oddiy chizma va sana yozilgan",
        "13 tanaffus paytida barcha oquvchilar choy ichib suhbatlashdi",
        "14 sinf doskasida qator va soz raqami misoli turardi",
        "15 bu usul qadimda oddiy hikoyalar bilan qollangan",
        "16 matn ichida yashiringan sozlar oddiy korinadi",
        f"17 {w3} xat haqida qiziqarli bahs boshlandi",
        "18 jamoa sardori barcha natijalarni alohida qogozga kochirdi",
        "19 kutubxona soati tushdan keyin ikkini korsatdi",
        "20 har bir topilgan soz pastki chiziq bilan birlashadi",
        "21 qolgan satrlar faqat hikoyani toliq qilish uchun yozildi",
        "22 kechga yaqin barcha kitoblar yana joyiga terildi",
        f"23 eshik yonidagi {w4} raqamli quti qulflab qoyildi",
        "24 ertasi kuni yangi topishmoq ustida ishlashga kelishildi",
    ]
    # Verify exact 1-based word indices
    for (line_no, word_no), expected in zip(COORDS, words):
        actual = story_lines[line_no - 1].split(" ")[word_no - 1]
        assert actual == expected, f"Expected {expected} at {line_no}:{word_no}, got {actual}"

    coord_text = " ".join(f"{r}:{c}" for r, c in COORDS)
    coord_b64 = base64.b64encode(coord_text.encode("ascii")).decode("ascii")
    decoy_b64 = base64.b64encode(b"2:1 8:4 14:2 20:5").decode("ascii")

    xat_txt = "\n".join([
        "# Adabiyot to‘garagi maxfiy topshirig‘i (2026-10-18)",
        "Yuboruvchi: sardor@adabiyot.maktab.example",
        "Qoida: koordinatalar hikoya.txt dagi (qator:soz) tartibini bildiradi.",
        "So‘zlarni '_' bilan birlashtiring va boshi.b64 hamda oxiri.b64 qolipiga soling.",
        f"ESKI_KOORD={decoy_b64}",
        f"KOORD={coord_b64}",
        "",
    ])

    boshi_b64 = base64.b64encode(prefix.encode("ascii")).decode("ascii")
    oxiri_b64 = base64.b64encode(suffix.encode("ascii")).decode("ascii")

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "hikoya.txt").write_text("\n".join(story_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "xat.txt").write_text(xat_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "boshi.b64").write_text(f"{boshi_b64}\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "oxiri.b64").write_text(f"{oxiri_b64}\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
