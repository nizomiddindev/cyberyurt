import json
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def decoy(inner: str) -> str:
    """Harmless alert that looks like evidence."""
    return ("KIBER" + "{" + inner + "}").encode("ascii").hex()


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["arp-soxtakor"].strip()

    spoof_mac = "02:00:5e:aa:bb:cc"
    entries = [
        ("192.0.2.1", spoof_mac, "gateway.maktab.example"),
        ("192.0.2.10", "02:00:5e:10:01:01", "pc01.maktab.example"),
        ("192.0.2.11", "02:00:5e:10:01:02", "pc02.maktab.example"),
        ("192.0.2.12", "02:00:5e:10:01:03", "pc03.maktab.example"),
        ("192.0.2.13", "02:00:5e:10:01:04", "pc04.maktab.example"),
        ("192.0.2.14", "02:00:5e:10:01:05", "pc05.maktab.example"),
        ("192.0.2.15", "02:00:5e:10:01:06", "pc06.maktab.example"),
        ("192.0.2.55", spoof_mac, "unknown55.maktab.example"),
        ("192.0.2.20", "02:00:5e:10:01:07", "printer.maktab.example"),
        ("192.0.2.21", "02:00:5e:10:01:08", "nas.maktab.example"),
    ]
    arp_lines = [f"{ip} {mac} {host}" for ip, mac, host in entries]

    alert_lines = [
        f"ALERT mac=02:00:5e:10:01:01 EVIDENCE={decoy('aloqa_tiklandi_01')}",
        f"ALERT mac=02:00:5e:10:01:04 EVIDENCE={decoy('manzil_yangilandi')}",
        f"ALERT mac={spoof_mac} EVIDENCE={flag.encode('utf-8').hex()}",
        f"ALERT mac=02:00:5e:10:01:07 EVIDENCE={decoy('printer_kutmoqda')}",
        f"ALERT mac=02:00:5e:10:01:08 EVIDENCE={decoy('zaxira_tugadi_08')}",
    ]

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "arp_jadval.txt").write_text("\n".join(arp_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "net_alerts.log").write_text("\n".join(alert_lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
