import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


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
    flag = flags["port-taqillatish"].strip()
    chunks = [p.encode("utf-8").hex() for p in split_even(flag, 4)]

    knock_ports = [7104, 3409, 8821, 5260]
    decoy_ports = [4150, 6012, 8088, 9415]
    server = "203.0.113.10"
    winner_ip = "198.51.100.37"
    other_ips = ["198.51.100.12", "198.51.100.24", "198.51.100.51", "198.51.100.68"]

    rng = random.Random(202612)
    lines = []
    sec = 0

    def emit(src: str, dst: str, sport: int, dport: int, tcp_flags: str) -> None:
        nonlocal sec
        sec += rng.randint(1, 3)
        mm = sec // 60
        ss = sec % 60
        lines.append(
            f"2026-11-23T08:{mm:02d}:{ss:02d}Z | {src} -> {dst} | TCP {sport} -> {dport} [{tcp_flags}]"
        )

    # Wrong knock attempts from other IPs + background web traffic
    for idx, ip in enumerate(other_ips):
        wrong_seq = rng.sample(knock_ports + decoy_ports, 4)
        for j, port in enumerate(wrong_seq):
            emit(ip, server, 42000 + idx * 100 + j, port, "SYN")
            emit(server, ip, port, 42000 + idx * 100 + j, "RST, ACK")
        emit(ip, server, 42900 + idx, 2222, "SYN")
        emit(server, ip, 2222, 42900 + idx, "RST, ACK")

    # Winner IP knocks the exact 4 ports in order, interleaved with normal HTTPS noise
    for step, port in enumerate(knock_ports):
        emit(winner_ip, server, 51200 + step, port, "SYN")
        emit(server, winner_ip, port, 51200 + step, "RST, ACK")
        noise_ip = other_ips[step % len(other_ips)]
        emit(noise_ip, server, 53100 + step, 443, "SYN")
        emit(server, noise_ip, 443, 53100 + step, "SYN, ACK")
        emit(noise_ip, server, 53100 + step, 443, "ACK")

    # Port 2222 opens for winner_ip!
    emit(winner_ip, server, 51240, 2222, "SYN")
    emit(server, winner_ip, 2222, 51240, "SYN, ACK")
    emit(winner_ip, server, 51240, 2222, "ACK")

    # More noise after
    for j in range(10):
        ip = other_ips[j % len(other_ips)]
        p = decoy_ports[j % len(decoy_ports)]
        emit(ip, server, 55000 + j, p, "SYN")
        emit(server, ip, p, 55000 + j, "RST, ACK")

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "trafik_tshark.txt").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")

    for port, hex_val in zip(knock_ports, chunks):
        (FILES_DIR / f"port_{port}.txt").write_text(
            f"# Port knocking bo‘lagi\nPORT={port}\nHEX={hex_val}\n",
            encoding="utf-8",
            newline="\n",
        )
    for idx, port in enumerate(decoy_ports, start=1):
        decoy_hex = f"yopiq_port_0{idx}".encode("utf-8").hex()
        (FILES_DIR / f"port_{port}.txt").write_text(
            f"# Port knocking bo‘lagi\nPORT={port}\nHEX={decoy_hex}\n",
            encoding="utf-8",
            newline="\n",
        )

    qoida = (
        "Port knocking tekshiruv eslatmasi\n"
        "=================================\n"
        "1. Avval 2222-portdan [SYN, ACK] olgan IP manzilni aniqlang.\n"
        "2. O‘sha IP 2222-portga ulanishdan oldin ketma-ket SYN yuborgan 4 ta port tartibini toping.\n"
        "3. port_<raqam>.txt fayllaridagi HEX qiymatlarni aynan shu tartibda birlashtirib oching.\n"
    )
    (FILES_DIR / "knock_qoida.txt").write_text(qoida, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
