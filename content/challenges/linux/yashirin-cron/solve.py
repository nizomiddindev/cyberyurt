import base64
from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    job_id = None
    for line in (FILES_DIR / "crontab.txt").read_text(encoding="utf-8").splitlines():
        if "/tmp/" in line and "--job=" in line:
            job_id = line.split("--job=", 1)[1].strip()
            break
    if not job_id:
        raise RuntimeError("Suspicious cron job not found")

    for line in (FILES_DIR / "cron_ijro.log").read_text(encoding="utf-8").splitlines():
        if f"JOB={job_id} " in line:
            payload = line.split("PAYLOAD=", 1)[1].strip()
            print(base64.b64decode(payload).decode("utf-8"))
            return
    raise RuntimeError("Job payload not found")


if __name__ == "__main__":
    main()
