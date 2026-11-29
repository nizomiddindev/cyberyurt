import hashlib
import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["butunlik-tekshiruvi"].strip()

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    manifest_lines = []

    for i in range(1, 7):
        name = f"zaxira_{i}.dat"
        clean_payload = ("KIBER" + "{toza_nusxa_raqami_0%d}" % i).encode("ascii").hex()
        # Single-line without newline so Git autocrlf never alters file bytes/hashes.
        clean_body = f"ID=SNAP_0{i} STATUS=CLEAN PAYLOAD={clean_payload}".encode("utf-8")
        manifest_lines.append(f"{sha256_bytes(clean_body)}  {name}")

        if i == 4:
            tampered_body = (
                f"ID=SNAP_0{i} STATUS=CLEAN PAYLOAD={flag.encode('utf-8').hex()}"
            ).encode("utf-8")
            (FILES_DIR / name).write_bytes(tampered_body)
        else:
            (FILES_DIR / name).write_bytes(clean_body)

    (FILES_DIR / "manifest.sha256").write_text(
        "\n".join(manifest_lines) + "\n", encoding="utf-8", newline="\n"
    )


if __name__ == "__main__":
    main()
