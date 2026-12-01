from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"


def main() -> None:
    handle = None
    for line in (FILES_DIR / "forum_profillar.txt").read_text(encoding="utf-8").splitlines():
        if "mavzu=shaxmat_2026" in line:
            handle = line.split("|", 1)[0].strip()
            break
    if not handle:
        raise RuntimeError("Forum handle not found")

    email = None
    for line in (FILES_DIR / "repo_mualliflar.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith(f"{handle} |"):
            email = line.split("email=", 1)[1].strip()
            break
    if not email:
        raise RuntimeError("Repo email not found")

    domain = None
    whois_lines = (FILES_DIR / "whois_arxiv.txt").read_text(encoding="utf-8").splitlines()
    for line in whois_lines:
        if f"Registrant-Email={email}" in line:
            domain = line.split(":", 1)[0].strip()
            break
    if not domain:
        raise RuntimeError("WHOIS domain not found")

    for line in whois_lines:
        if line.startswith(f"{domain}: Note-Hex="):
            hex_val = line.split("=", 1)[1].strip()
            print(bytes.fromhex(hex_val).decode("utf-8")[::-1])
            return
    raise RuntimeError("WHOIS Note-Hex not found")


if __name__ == "__main__":
    main()
