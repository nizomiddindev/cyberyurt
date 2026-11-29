import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(ord("Z") - (ord(ch) - ord("A"))))
        elif "a" <= ch <= "z":
            out.append(chr(ord("z") - (ord(ch) - ord("a"))))
        else:
            out.append(ch)
    return "".join(out)


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["subdomen-xaritasi"].strip()

    whois_txt = (
        "Domain Name: darslik.example\n"
        "Registrar: YurtNIC Fictional Registry\n"
        "Tech-ID: ADM-409\n"
        "Name Server: ns1.darslik.example\n"
        "Status: active\n"
    )
    cert_log = (
        "# Certificate Transparency arxivi (darslik.example)\n"
        "2026-09-01 CN=www.darslik.example OWNER=ADM-101\n"
        "2026-09-14 CN=mail.darslik.example OWNER=ADM-205\n"
        "2026-10-03 CN=staging-409.darslik.example OWNER=ADM-409 NOTE=atbash_verify\n"
        "2026-10-19 CN=cdn.darslik.example OWNER=ADM-312\n"
    )
    subs = [
        f"www.darslik.example|192.0.2.40|{atbash('DECOY_WWW_RECORD')}",
        f"mail.darslik.example|192.0.2.41|{atbash('DECOY_MAIL_RECORD')}",
        f"cdn.darslik.example|192.0.2.42|{atbash('DECOY_CDN_RECORD')}",
        f"staging-409.darslik.example|192.0.2.49|{atbash(flag)}",
        f"api.darslik.example|192.0.2.43|{atbash('DECOY_API_RECORD')}",
        f"docs.darslik.example|192.0.2.44|{atbash('DECOY_DOCS_RECORD')}",
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "whois.txt").write_text(whois_txt, encoding="utf-8", newline="\n")
    (FILES_DIR / "cert_log.txt").write_text(cert_log, encoding="utf-8", newline="\n")
    (FILES_DIR / "subdomenlar.txt").write_text("\n".join(subs) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
