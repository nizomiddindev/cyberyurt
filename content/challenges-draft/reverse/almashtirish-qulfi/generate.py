import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

C_SOURCE = """/* kalit_bin — tekshir() funksiyasining soddalashtirilgan C kodi */
#include <stdio.h>
#include <string.h>

static void transform(char *s) {
    for (int i = 0; s[i] != '\\0'; i++) {
        char c = s[i];
        /* 1-qadam: katta va kichik harflarni almashtirish */
        if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
        else if (c >= 'a' && c <= 'z') c = (char)(c - 'a' + 'A');

        /* 2-qadam: harflarni alifboda +5 ga surish */
        if (c >= 'A' && c <= 'Z') c = (char)('A' + (c - 'A' + 5) % 26);
        else if (c >= 'a' && c <= 'z') c = (char)('a' + (c - 'a' + 5) % 26);
        s[i] = c;
    }
}

/* So‘ngra natija .rodata bo‘limidagi KUTILGAN=... satri bilan solishtiriladi. */
"""


def transform(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            ch = ch.lower()
        elif "a" <= ch <= "z":
            ch = ch.upper()
        if "A" <= ch <= "Z":
            ch = chr(ord("A") + (ord(ch) - ord("A") + 5) % 26)
        elif "a" <= ch <= "z":
            ch = chr(ord("a") + (ord(ch) - ord("a") + 5) % 26)
        out.append(ch)
    return "".join(out)


def fake_elf(strings: list[bytes], seed: int) -> bytes:
    rng = random.Random(seed)
    header = (
        b"\x7fELF\x02\x01\x01\x00"
        + b"\x00" * 8
        + b"\x02\x00\x3e\x00"
        + bytes(rng.randrange(256) for _ in range(44))
    )
    code = bytes(rng.choice([0x48, 0x89, 0xE5, 0x00, 0xC3, 0x90, 0xFF]) for _ in range(180))
    rodata = b"\x00".join(strings) + b"\x00"
    return header + code + b"\x00" * 16 + rodata + b"\x00" * 8


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["almashtirish-qulfi"].strip()
    expected = transform(flag)

    texts = [
        b"GCC: (Ubuntu 13.2.0) 13.2.0",
        b"Kalitni kiriting: ",
        f"KUTILGAN={expected}".encode("ascii"),
        b"Qulf ochildi!",
        b"Xato kalit",
    ]
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "tekshir.c").write_text(C_SOURCE, encoding="utf-8", newline="\n")
    (FILES_DIR / "kalit_bin").write_bytes(fake_elf(texts, seed=7171))


if __name__ == "__main__":
    main()
