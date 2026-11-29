import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"

ASM_TEXT = """; tekshiruvchi — bo‘lakli tekshiruv funksiyasi (soddalashtirilgan)
tekshir:
    push    rbp
    mov     rbp, rsp
    call    almashtir_belgi      ; 1-qadam: '_' belgisini '-' ga almashtiradi
    call    bolakla_4            ; 2-qadam: 24 baytli satrni 4 ta 6 baytli bo‘lakka bo‘ladi
    call    bolaklarni_teskari   ; 3-qadam: bo‘laklar tartibini ag‘daradi (oxirgisi CHUNK_0 bo‘ladi)
    call    solishtir_hex        ; 4-qadam: har bo‘lakni hex qilib .rodata dagi CHUNK_0..CHUNK_3 bilan tekshiradi
    leave
    ret
"""


def fake_elf(strings: list[bytes], seed: int) -> bytes:
    rng = random.Random(seed)
    header = (
        b"\x7fELF\x02\x01\x01\x00"
        + b"\x00" * 8
        + b"\x02\x00\x3e\x00"
        + bytes(rng.randrange(256) for _ in range(44))
    )
    code = bytes(rng.choice([0x48, 0x89, 0xE5, 0x00, 0xC3, 0x90, 0xE8]) for _ in range(200))
    rodata = b"\x00".join(strings) + b"\x00"
    return header + code + b"\x00" * 16 + rodata + b"\x00" * 8


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["konveyer-tekshiruv"].strip()
    swapped = flag.replace("_", "-")
    assert len(swapped) % 4 == 0, "flag length must be divisible by 4"
    step = len(swapped) // 4
    chunks = [swapped[i : i + step] for i in range(0, len(swapped), step)]
    chunks.reverse()

    texts = [
        b"GCC: (Ubuntu 13.2.0) 13.2.0",
        b"Tekshiruv boshlandi...",
        f"CHUNK_2={chunks[2].encode('ascii').hex()}".encode("ascii"),
        f"CHUNK_0={chunks[0].encode('ascii').hex()}".encode("ascii"),
        f"CHUNK_3={chunks[3].encode('ascii').hex()}".encode("ascii"),
        f"CHUNK_1={chunks[1].encode('ascii').hex()}".encode("ascii"),
        b"strcmp",
    ]
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "qulf.asm").write_text(ASM_TEXT, encoding="utf-8", newline="\n")
    (FILES_DIR / "tekshiruvchi").write_bytes(fake_elf(texts, seed=8282))


if __name__ == "__main__":
    main()
