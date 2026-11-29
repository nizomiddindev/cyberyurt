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
        clean_payload = f"DECOY_SNAPSHOT_0{i}_OK".encode("ascii").hex()
        clean_body = (
            f"# Zaxira nusxa #{i} (server.maktab.example)\n"
            f"ID=SNAP_0{i}\n"
            f"STATUS=CLEAN\n"
            f"PAYLOAD={clean_payload}\n"
        ).encode("utf-8")
        manifest_lines.append(f"{sha256_bytes(clean_body)}  {name}")

        if i == 4:
            tampered_body = (
                f"# Zaxira nusxa #{i} (server.maktab.example)\n"
                f"ID=SNAP_0{i}\n"
                f"STATUS=CLEAN\n"
                f"PAYLOAD={flag.encode('utf-8').hex()}\n"
            ).encode("utf-8")
            (FILES_DIR / name).write_bytes(tampered_body)
        else:
            (FILES_DIR / name).write_bytes(clean_body)

    (FILES_DIR / "manifest.sha256").write_text(
        "\n".join(manifest_lines) + "\n", encoding="utf-8", newline="\n"
    )


if __name__ == "__main__":
    main()
