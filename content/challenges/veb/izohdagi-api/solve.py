import json
import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    js_text = (FILES_DIR / "app.js").read_text(encoding="utf-8")
    hidden_ep = None
    for line in js_text.splitlines():
        if line.strip().startswith("//") and "/api/" in line:
            match = re.search(r"/api/[a-zA-Z0-9/_-]+", line)
            if match:
                hidden_ep = match.group(0)
                break
    if not hidden_ep:
        raise RuntimeError("Hidden API path not found in app.js")

    for line in (FILES_DIR / "api_javoblar.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"ENDPOINT={hidden_ep} "):
            body = json.loads(line.split("BODY=", 1)[1])
            print(bytes.fromhex(body["secret_hex"]).decode("utf-8"))
            return
    raise RuntimeError("Matching API response not found")


if __name__ == "__main__":
    main()
