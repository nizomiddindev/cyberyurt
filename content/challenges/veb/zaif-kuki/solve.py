import base64
import json
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    admin_uid = None
    for line in (FILES_DIR / "sessiya_izlari.http").read_text(encoding="utf-8").splitlines():
        if line.startswith("Cookie: club_role="):
            raw_b64 = line.split("club_role=", 1)[1].split(";", 1)[0].strip()
            obj = json.loads(base64.b64decode(raw_b64).decode("utf-8"))
            if obj.get("role") == "admin":
                admin_uid = obj["uid"]
                break
    if not admin_uid:
        raise RuntimeError("Admin cookie not found")

    for line in (FILES_DIR / "admin_panel.http").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"X-Session-UID: {admin_uid} "):
            rev_b64 = line.split("|")[2].strip()
            print(base64.b64decode(rev_b64[::-1]).decode("utf-8"))
            return
    raise RuntimeError("Admin panel record not found")


if __name__ == "__main__":
    main()
