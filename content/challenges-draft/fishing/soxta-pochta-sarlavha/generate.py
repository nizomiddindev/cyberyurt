import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["soxta-pochta-sarlavha"].strip()
    mailer_hex = flag.encode("utf-8").hex()

    eml = (
        "Return-Path: <promo@yutuq-bonus.example>\n"
        "Received: from mail.yutuq-bonus.example (198.51.100.88)\n"
        "    by mx.maktab.example with ESMTP; Sun, 15 Nov 2026 08:15:00 +0500\n"
        "Authentication-Results: mx.maktab.example; spf=fail (198.51.100.88 not permitted for maktab.example); dkim=fail\n"
        "From: Maktab Mamuriyati <admin@maktab.example>\n"
        "Reply-To: claim@yutuq-bonus.example\n"
        "To: talaba@maktab.example\n"
        "Subject: Shoshilinch! Stipendiya mukofotingizni tasdiqlang\n"
        "Date: Sun, 15 Nov 2026 08:14:52 +0500\n"
        f"X-Mailer-ID: {mailer_hex}\n"
        "Content-Type: text/plain; charset=utf-8\n"
        "\n"
        "Hurmatli talaba, mukofotni olish uchun quyidagi sahifaga parolingizni kiriting:\n"
        "https://maktab-bonus.yutuq-bonus.example/login\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "mukofot.eml").write_text(eml, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
