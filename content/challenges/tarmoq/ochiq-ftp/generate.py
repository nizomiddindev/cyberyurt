import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ochiq-ftp"].strip()
    flag_b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")

    rng = random.Random(202611)
    packets = []
    frame = 1

    def add(stream: str, flow: str, proto: str, info: str) -> None:
        nonlocal frame
        packets.append(f"Frame {frame:03d} | {stream} | {flow} | {proto} | {info}")
        frame += 1

    # Background network noise (DNS, TLS, ARP)
    noise_templates = [
        ("Stream 01", "192.168.5.20 -> 192.168.5.1", "DNS", "Standard query A studio.local.example"),
        ("Stream 02", "192.168.5.1 -> 192.168.5.20", "DNS", "Standard query response A 192.168.5.10"),
        ("Stream 03", "192.168.5.22 -> 198.51.100.14", "TLSv1.3", "Application Data [encrypted 142 bytes]"),
        ("Stream 04", "192.168.5.25 -> 198.51.100.18", "TLSv1.3", "Application Data [encrypted 208 bytes]"),
        ("Stream 05", "192.168.5.1 -> 192.168.5.255", "ARP", "Who has 192.168.5.10? Tell 192.168.5.1"),
    ]

    def add_noise(n: int) -> None:
        for _ in range(n):
            s, fl, pr, inf = noise_templates[rng.randrange(len(noise_templates))]
            add(s, fl, pr, inf)

    # Failed FTP sessions (Streams 07, 10, 18) and successful session (Stream 14)
    sessions = [
        ("Stream 07", "192.168.5.31", "mehmon", "123456", False, "sinov_xato_07"),
        ("Stream 10", "192.168.5.42", "admin", "studio2025", False, "eski_parol_10"),
        ("Stream 14", "192.168.5.12", "arxivchi", "foto_arxiv_2026!", True, None),
        ("Stream 18", "192.168.5.55", "operator", "parol123", False, "noto_gri_18"),
    ]

    add_noise(12)
    for stream, client_ip, user, pwd, ok, decoy in sessions:
        server = "192.168.5.10"
        add(stream, f"{server} -> {client_ip}", "FTP", "Response: 220 Fotostudiya FTP 2.4")
        add(stream, f"{client_ip} -> {server}", "FTP", f"Request: USER {user}")
        add(stream, f"{server} -> {client_ip}", "FTP", "Response: 331 Please specify the password.")
        add(stream, f"{client_ip} -> {server}", "FTP", f"Request: PASS {pwd}")
        if ok:
            add(stream, f"{server} -> {client_ip}", "FTP", "Response: 230 Login successful.")
            add(stream, f"{client_ip} -> {server}", "FTP", "Request: RETR kalit_nusxa.b64")
            add(stream, f"{server} -> {client_ip}", "FTP-DATA", flag_b64)
            add(stream, f"{server} -> {client_ip}", "FTP", "Response: 226 Transfer complete.")
        else:
            add(stream, f"{server} -> {client_ip}", "FTP", "Response: 530 Login incorrect.")
            decoy_b64 = base64.b64encode(f"rad_etildi_{decoy}".encode("utf-8")).decode("ascii")
            add(stream, f"{server} -> {client_ip}", "FTP-DATA", decoy_b64)
        add_noise(15)

    izoh = (
        "Tarmoq tahlili eslatmasi (FTP)\n"
        "==============================\n"
        "FTP (21-port) parollarni va fayllarni shifrlamasdan ochiq matnda yuboradi.\n"
        "230 kodi kirish muvaffaqiyatli bo‘lganini, 530 esa parol xatoligini bildiradi.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "paketlar.txt").write_text("\n".join(packets) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "tarmoq_izoh.txt").write_text(izoh, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
