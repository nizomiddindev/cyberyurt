import codecs
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

ASM_LISTING = """; qulf — tekshir() funksiyasining disassembly ko‘rinishi (soddalashtirilgan)
; Dastur kiritilgan parolni o‘zgartiradi va .rodata dagi KUTILGAN satri bilan solishtiradi.

tekshir:
    push    rbp
    mov     rbp, rsp
    mov     rdi, [rbp-0x18]       ; rdi = kiritilgan parol
    call    rot13                 ; 1-qadam: har bir lotin harfini alifboda 13 ta suradi
    mov     rdi, rax
    call    teskari               ; 2-qadam: satrni oxiridan boshiga aylantiradi
    mov     rdi, rax
    lea     rsi, [rel KUTILGAN]   ; .rodata: KUTILGAN=...
    call    strcmp                ; teng bo‘lsa 0 qaytaradi
    test    eax, eax
    jne     .xato
    lea     rdi, [rel ochildi]    ; "Qulf ochildi!"
    call    puts
    jmp     .tugadi
.xato:
    lea     rdi, [rel xato]       ; "Noto‘g‘ri kalit"
    call    puts
.tugadi:
    leave
    ret
"""


def fake_elf(strings: list[bytes], seed: int) -> bytes:
    rng = random.Random(seed)
    header = (
        b"\x7fELF"
        + b"\x02\x01\x01\x00"
        + b"\x00" * 8
        + b"\x02\x00\x3e\x00"
        + bytes(rng.randrange(256) for _ in range(44))
    )
    code = bytearray()
    for _ in range(260):
        code.append(rng.choice([0x48, 0x89, 0xE5, 0x8B, 0x05, 0x00, 0xC3, 0x0F, 0x1F, 0xFF, 0xE8]))
    rodata = b"\x00".join(strings) + b"\x00"
    return header + bytes(code) + b"\x00" * 16 + rodata + b"\x00" * 8


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["teskari-tekshiruv"].strip()
    # The program does rot13 first, then reverses -> store that result.
    expected = codecs.encode(flag, "rot_13")[::-1]

    texts = [
        b"GCC: (Ubuntu 13.2.0) 13.2.0",
        b"Kalitni kiriting: ",
        b"Qulf ochildi!",
        b"Noto'g'ri kalit",
        f"KUTILGAN={expected}".encode("ascii"),
        b"libc.so.6",
        b"strcmp",
        b"puts",
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "qulf").write_bytes(fake_elf(texts, seed=1337))
    (FILES_DIR / "qulf.asm").write_text(ASM_LISTING, encoding="utf-8")


if __name__ == "__main__":
    main()
