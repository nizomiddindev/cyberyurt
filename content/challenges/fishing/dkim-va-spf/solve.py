from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    for eml in sorted(FILES_DIR.glob("xat_*.eml")):
        text = eml.read_text(encoding="utf-8")
        if "spf=fail" in text and "dkim=fail" in text and "dmarc=fail" in text:
            for line in text.splitlines():
                if line.startswith("X-Trace-Hex:"):
                    rev_hex = line.split(":", 1)[1].strip()
                    print(bytes.fromhex(rev_hex[::-1]).decode("utf-8"))
                    return
    raise RuntimeError("Phishing email with full SPF/DKIM/DMARC failure not found")


if __name__ == "__main__":
    main()
