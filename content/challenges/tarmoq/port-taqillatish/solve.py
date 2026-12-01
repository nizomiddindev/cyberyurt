import re
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    lines = (FILES_DIR / "trafik_tshark.txt").read_text(encoding="utf-8").splitlines()
    winner_ip = None
    for line in lines:
        if "TCP 2222 ->" in line and "[SYN, ACK]" in line:
            winner_ip = line.split("|")[1].split("->")[1].strip()
            break
    if not winner_ip:
        raise RuntimeError("No host opened port 2222")

    knock_ports = []
    for line in lines:
        if f"{winner_ip} ->" in line and "[SYN]" in line:
            m = re.search(r"TCP \d+ -> (\d+) \[SYN\]", line)
            if m:
                port = int(m.group(1))
                if port == 2222:
                    break
                knock_ports.append(port)

    hex_parts = []
    for port in knock_ports:
        for fline in (FILES_DIR / f"port_{port}.txt").read_text(encoding="utf-8").splitlines():
            if fline.startswith("HEX="):
                hex_parts.append(fline.split("=", 1)[1].strip())
    print(bytes.fromhex("".join(hex_parts)).decode("utf-8"))


if __name__ == "__main__":
    main()
