import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["yashirin-cron"].strip()

    rng = random.Random(202602)
    cron_header = [
        "# /etc/crontab: kitob-dokon.example serveri jadvali",
        "SHELL=/bin/sh",
        "PATH=/usr/local/sbin:/usr/local/bin:/sbin:/bin:/usr/sbin:/usr/bin",
        "",
        "# min soat kun oy hafta foydalanuvchi buyruq",
    ]
    normal_jobs = [
        ("0 2 * * *", "root", "/usr/local/bin/baza_zaxira.sh --job=cron-101"),
        ("15 3 * * *", "root", "/usr/sbin/logrotate /etc/logrotate.conf --job=cron-104"),
        ("30 4 * * 0", "www-data", "/usr/local/bin/katalog_indeks.sh --job=cron-109"),
        ("0 */6 * * *", "root", "/usr/local/bin/sertifikat_tekshir.sh --job=cron-115"),
        ("45 1 * * *", "backup", "/usr/local/bin/rasm_arxiv.sh --job=cron-122"),
        ("10 * * * *", "www-data", "/usr/local/bin/narx_yangila.sh --job=cron-131"),
        ("20 5 * * 1-5", "root", "/usr/local/bin/hisobot_yubor.sh --job=cron-138"),
        ("5 0 * * *", "root", "/usr/local/bin/sessiya_tozala.sh --job=cron-146"),
        ("*/15 * * * *", "monitor", "/usr/local/bin/disk_holat.sh --job=cron-153"),
        ("0 6 * * *", "www-data", "/usr/local/bin/kesh_qizdir.sh --job=cron-162"),
        ("30 23 * * *", "backup", "/usr/local/bin/buyurtma_arxiv.sh --job=cron-174"),
        ("0 4 1 * *", "root", "/usr/local/bin/oylik_audit.sh --job=cron-185"),
        ("*/30 * * * *", "monitor", "/usr/local/bin/tarmoq_ping.sh --job=cron-192"),
        ("25 2 * * *", "root", "/usr/local/bin/baza_optim.sh --job=cron-204"),
        ("50 3 * * 6", "root", "/usr/local/bin/eski_fayl_ochir.sh --job=cron-218"),
        ("12 */4 * * *", "www-data", "/usr/local/bin/qoldiq_hisobla.sh --job=cron-227"),
    ]
    bad_job = ("* * * * *", "root", "/tmp/.yangilash_kesh.sh --job=cron-742")

    all_jobs = list(normal_jobs)
    all_jobs.insert(10, bad_job)

    crontab_lines = list(cron_header)
    for sched, user, cmd in all_jobs:
        crontab_lines.append(f"{sched:<14} {user:<9} {cmd}")

    # Build cron_ijro.log with realistic entries
    log_lines = []
    job_ids = [cmd.split("--job=")[1] for _, _, cmd in normal_jobs]
    for i in range(72):
        jid = job_ids[i % len(job_ids)]
        hh = 1 + (i // 24)
        mm = (i * 7) % 60
        ss = (i * 13) % 60
        decoy = base64.b64encode(f"status=ok job={jid} seq={i:02d}".encode("utf-8")).decode("ascii")
        log_lines.append(f"2026-11-18T{hh:02d}:{mm:02d}:{ss:02d}Z JOB={jid} PAYLOAD={decoy}")

    flag_b64 = base64.b64encode(flag.encode("utf-8")).decode("ascii")
    for minute in (14, 15, 16):
        log_lines.append(f"2026-11-18T02:{minute:02d}:01Z JOB=cron-742 PAYLOAD={flag_b64}")

    rng.shuffle(log_lines)
    log_lines.sort()

    eslatma = (
        "Crontab vaqt maydonlari qo‘llanmasi\n"
        "-----------------------------------\n"
        "Har bir qator 5 ta vaqt maydonidan boshlanadi:\n"
        "  daqiqa (0-59) | soat (0-23) | kun (1-31) | oy (1-12) | hafta kuni (0-7)\n\n"
        "Masalan:\n"
        "  0 2 * * *  -> har kuni soat 02:00 da\n"
        "  * * * * *  -> har daqiqada (shubhali bo‘lishi mumkin)\n"
        "Tizim vazifalari /usr/local/bin yoki /usr/sbin ichida turadi, /tmp ichida emas.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "crontab.txt").write_text("\n".join(crontab_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "cron_ijro.log").write_text("\n".join(log_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "cron_eslatma.txt").write_text(eslatma, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
