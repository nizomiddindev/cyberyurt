import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def make_eml(
    date: str,
    sender: str,
    return_path: str,
    reply_to: str,
    subject: str,
    received_ip: str,
    received_host: str,
    auth_results: str,
    trace_hex: str,
    body: str,
) -> str:
    return (
        f"Return-Path: <{return_path}>\n"
        f"Received: from {received_host} ([{received_ip}]) by mail.maktab.example with ESMTPS\n"
        f"Authentication-Results: mail.maktab.example; {auth_results}\n"
        f"Date: {date}\n"
        f"From: {sender}\n"
        f"To: oquvchi@maktab.example\n"
        f"Reply-To: {reply_to}\n"
        f"Subject: {subject}\n"
        f"X-Trace-Hex: {trace_hex}\n"
        f"MIME-Version: 1.0\n"
        f"Content-Type: text/plain; charset=utf-8\n"
        f"\n"
        f"{body}\n"
    )


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["dkim-va-spf"].strip()
    rev_hex = flag.encode("utf-8").hex()[::-1]

    mails = [
        (
            "xat_1.eml",
            make_eml(
                "Mon, 23 Nov 2026 08:15:00 +0500",
                "kutubxona@maktab.example",
                "kutubxona@maktab.example",
                "kutubxona@maktab.example",
                "Yangi kitoblar ro‘yxati",
                "192.0.2.10",
                "smtp.maktab.example",
                "spf=pass smtp.mailfrom=maktab.example; dkim=pass header.d=maktab.example; dmarc=pass",
                "qonuniy_xat_01_kutubxona".encode().hex()[::-1],
                "Assalomu alaykum! Bu hafta kutubxonamizga 15 ta yangi darslik keldi.",
            ),
        ),
        (
            "xat_2.eml",
            make_eml(
                "Mon, 23 Nov 2026 09:40:00 +0500",
                "yangilik@fan-klub.example",
                "fwd@pochta-relay.example",
                "yangilik@fan-klub.example",
                "Fizika to‘garagi e'loni (qayta yo‘naltirilgan)",
                "198.51.100.22",
                "relay.pochta-relay.example",
                "spf=softfail smtp.mailfrom=pochta-relay.example; dkim=pass header.d=fan-klub.example; dmarc=pass",
                "qayta_yonaltirilgan_02_ok".encode().hex()[::-1],
                "Ertangi fizika to‘garagi 304-xonada soat 15:00 da bo‘lib o‘tadi.",
            ),
        ),
        (
            "xat_3.eml",
            make_eml(
                "Mon, 23 Nov 2026 11:05:00 +0500",
                "jadval@maktab.example",
                "jadval@maktab.example",
                "jadval@maktab.example",
                "Chorshanba dars jadvali o‘zgarishi",
                "192.0.2.10",
                "smtp.maktab.example",
                "spf=pass smtp.mailfrom=maktab.example; dkim=pass header.d=maktab.example; dmarc=pass",
                "qonuniy_xat_03_jadval".encode().hex()[::-1],
                "Chorshanba kuni 3-soat informatika 205-xonada o‘tkaziladi.",
            ),
        ),
        (
            "xat_4.eml",
            make_eml(
                "Mon, 23 Nov 2026 13:22:00 +0500",
                "direktor@maktab.example",
                "bounce@bulut-mail99.example",
                "yigim@tez-sovga.example",
                "SHOSHILINCH: Hisobingizni 10 daqiqada tasdiqlang",
                "203.0.113.99",
                "unknown.bulut-mail99.example",
                "spf=fail smtp.mailfrom=bulut-mail99.example; dkim=fail header.d=maktab.example; dmarc=fail",
                rev_hex,
                "Diqqat! Parolingiz muddati tugadi, darhol https://tez-sovga.example/parol ga kiring.",
            ),
        ),
        (
            "xat_5.eml",
            make_eml(
                "Mon, 23 Nov 2026 15:10:00 +0500",
                "sport@maktab.example",
                "sport@maktab.example",
                "sport@maktab.example",
                "Shanba kungi futbol musobaqasi",
                "192.0.2.10",
                "smtp.maktab.example",
                "spf=pass smtp.mailfrom=maktab.example; dkim=pass header.d=maktab.example; dmarc=pass",
                "qonuniy_xat_05_sport".encode().hex()[::-1],
                "Shanba soat 10:00 da maktab maydonida sinflararo o‘yin boshlanadi.",
            ),
        ),
    ]

    qoida = (
        "Elektron pochta autentifikatsiya tekshiruvi\n"
        "===========================================\n"
        "- SPF   : xat yuboruvchi server IP manzilini tekshiradi.\n"
        "- DKIM  : xat matni va sarlavhalaridagi kriptografik imzoni tekshiradi.\n"
        "- DMARC : From domeni SPF yoki DKIM bilan mos kelishini nazorat qiladi.\n\n"
        "Eslatma: qayta yo‘naltirilgan xatda SPF softfail bo‘lsa ham DKIM pass bo‘lishi mumkin.\n"
        "Haqiqiy fishing xatida esa spf=fail, dkim=fail va dmarc=fail birga chiqadi.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    for fname, content in mails:
        (FILES_DIR / fname).write_text(content, encoding="utf-8", newline="\n")
    (FILES_DIR / "pochta_qoida.txt").write_text(qoida, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
