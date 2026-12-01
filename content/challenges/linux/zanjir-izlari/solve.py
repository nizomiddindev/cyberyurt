from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    current = "boshlash.cfg"
    seen = set()
    hex_parts = []
    while current not in ("TUGADI", "BEKOR"):
        if current in seen:
            raise RuntimeError("Cycle detected in config chain")
        seen.add(current)
        data = {}
        for line in (FILES_DIR / current).read_text(encoding="utf-8").splitlines():
            if "=" in line and not line.startswith("#"):
                k, v = line.split("=", 1)
                data[k.strip()] = v.strip()
        hex_parts.append(data["BOLAK"])
        current = data["KEYINGI"]
    print(bytes.fromhex("".join(hex_parts)).decode("utf-8"))


if __name__ == "__main__":
    main()
