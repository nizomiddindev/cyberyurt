import base64
import json
import random
from pathlib import Path
from urllib.parse import quote

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def atbash(text: str) -> str:
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr(90 - (ord(ch) - 65)))
        elif "a" <= ch <= "z":
            out.append(chr(122 - (ord(ch) - 97)))
        else:
            out.append(ch)
    return "".join(out)


def split_even(text: str, parts: int) -> list[str]:
    base, rem = divmod(len(text), parts)
    out = []
    pos = 0
    for i in range(parts):
        step = base + (1 if i < rem else 0)
        out.append(text[pos : pos + step])
        pos += step
    return out


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["yonaltirish-zanjiri"].strip()
    atb = atbash(flag)
    b64 = base64.b64encode(atb.encode("utf-8")).decode("ascii")
    # Ensure URL-encoding covers +, /, =
    url_enc = quote(b64, safe="")
    # Split carefully so we never cut inside a %XX triplet
    tokens = []
    i = 0
    while i < len(url_enc):
        if url_enc[i] == "%":
            tokens.append(url_enc[i : i + 3])
            i += 3
        else:
            tokens.append(url_enc[i])
            i += 1
    base_len, rem = divmod(len(tokens), 4)
    chunks = []
    pos = 0
    for idx in range(4):
        step = base_len + (1 if idx < rem else 0)
        chunks.append("".join(tokens[pos : pos + step]))
        pos += step

    rng = random.Random(202620)
    records = []

    # 3 benign redirect chains (cid=ok11, ok22, ok33)
    benign_chains = [
        ("ok11", "/r/m10", "kutubxona.example"),
        ("ok22", "/r/m25", "sport-klub.example"),
        ("ok33", "/r/m48", "dars-jadval.example"),
    ]
    for cid, start_path, final_dom in benign_chains:
        decoy_b64 = quote(base64.b64encode(f"qonuniy_yonaltirish_{cid}".encode()).decode(), safe="")
        dparts = split_even(decoy_b64, 4)
        hosts = [
            ("qisqa.example", start_path, f"https://cdn-go.example/step?hop=1&cid={cid}&d={dparts[0]}"),
            ("cdn-go.example", f"/step?hop=1&cid={cid}", f"https://router-m.example/next?hop=2&cid={cid}&d={dparts[1]}"),
            ("router-m.example", f"/next?hop=2&cid={cid}", f"https://edge-k.example/out?hop=3&cid={cid}&d={dparts[2]}"),
            ("edge-k.example", f"/out?hop=3&cid={cid}", f"https://{final_dom}/bosh?hop=4&cid={cid}&d={dparts[3]}"),
        ]
        for host, req_path, loc in hosts:
            records.append(
                f"GET {req_path} HTTP/1.1\n"
                f"Host: {host}\n"
                f"HTTP/1.1 302 Found\n"
                f"Location: {loc}\n"
            )

    # The 4-hop phishing redirect chain starting at /r/k82 (cid=ph79)
    phish_hops = [
        ("qisqa.example", "/r/k82", f"https://trk-a.example/go?hop=1&cid=ph79&d={chunks[0]}"),
        ("trk-a.example", "/go?step=1", f"https://redir-b.example/c?hop=2&cid=ph79&d={chunks[1]}"),
        ("redir-b.example", "/c?step=2", f"https://gate-c.example/v?hop=3&cid=ph79&d={chunks[2]}"),
        ("gate-c.example", "/v?step=3", f"https://pochta-tekshir.example/login?hop=4&cid=ph79&d={chunks[3]}"),
    ]
    for host, req_path, loc in phish_hops:
        records.append(
            f"GET {req_path} HTTP/1.1\n"
            f"Host: {host}\n"
            f"HTTP/1.1 302 Found\n"
            f"Location: {loc}\n"
        )

    rng.shuffle(records)

    sms = (
        "SMS xabar nusxasi (2026-11-24 18:12)\n"
        "====================================\n"
        "Yuboruvchi: +998-00-000-00-00 (soxta xabar)\n"
        "Matn: Posilkangiz manzil xatosi tufayli ushlab qolindi.\n"
        "      Darhol tasdiqlang: https://qisqa.example/r/k82\n"
    )

    eslatma = (
        "Yo‘naltirish zanjiri tahlili eslatmasi\n"
        "======================================\n"
        "1. boshlangich_sms.txt dagi /r/k82 yo‘lini zanjir_log.http dan topib, cid= qiymatini aniqlang.\n"
        "2. O‘sha cid= ga tegishli 4 ta Location sarlavhasini hop=1..4 tartibida yig‘ing.\n"
        "3. d= qiymatlarida URL-kodlangan Base64 (%2B=+, %2F=/, %3D==) va ichida Atbash matni bor.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "boshlangich_sms.txt").write_text(sms, encoding="utf-8", newline="\n")
    (FILES_DIR / "zanjir_log.http").write_text("\n".join(records) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "tahlil_eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
