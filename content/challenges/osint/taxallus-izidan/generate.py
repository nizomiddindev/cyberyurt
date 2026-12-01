import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["taxallus-izidan"].strip()
    rev_hex = flag[::-1].encode("utf-8").hex()

    rng = random.Random(202616)

    members = [
        ("burgut_07", "endshpil_tahlil", "burgut07@klub-a.example", "burgut-taxta.example"),
        ("lochin_12", "ochilish_nazariya", "lochin12@klub-b.example", "lochin-oyin.example"),
        ("tulpor_21", "tezkor_partiya", "tulpor21@klub-c.example", "tulpor-liga.example"),
        ("shohruh_34", "bolalar_turniri", "shohruh34@klub-d.example", "shoh-turnir.example"),
        ("farzin_45", "masala_yechish", "farzin45@klub-e.example", "farzin-klub.example"),
        ("piyoda_52", "maktab_jamoa", "piyoda52@klub-f.example", "piyoda-uz.example"),
        ("ruh_63", "yozgi_musobaqa", "ruh63@klub-g.example", "ruh-arena.example"),
        ("fil_71", "taktika_darsi", "fil71@klub-h.example", "fil-taktika.example"),
        ("ot_79", "kuzgi_kubok", "ot79@klub-i.example", "ot-kubok.example"),
        ("qaldirgoch_88", "shaxmat_2026", "qaldirgoch88@shaxmat-klub.example", "turon-shaxmat.example"),
        ("yulduz_91", "qishki_liga", "yulduz91@klub-j.example", "yulduz-chess.example"),
        ("quyosh_95", "soat_qoidalari", "quyosh95@klub-k.example", "quyosh-vaqt.example"),
        ("bulut_19", "reyting_jadval", "bulut19@klub-l.example", "bulut-reyting.example"),
        ("dengiz_28", "hakamlik_darsi", "dengiz28@klub-m.example", "dengiz-hakam.example"),
        ("tog_39", "online_bellashuv", "tog39@klub-n.example", "tog-bellashuv.example"),
    ]

    forum_lines = ["# O‘ylab topilgan shaxmat forumi profillari (HANDLE | MAVZU | SANA)"]
    repo_lines = ["# Ochiq kod omborlari mualliflari (HANDLE | REPO | EMAIL)"]
    whois_blocks = []

    shuffled_forum = list(members)
    rng.shuffle(shuffled_forum)
    for idx, (handle, topic, _, _) in enumerate(shuffled_forum, start=1):
        forum_lines.append(f"{handle} | mavzu={topic} | qoshilgan=2026-0{(idx % 9) + 1}-{10 + idx:02d}")

    shuffled_repo = list(members)
    rng.shuffle(shuffled_repo)
    for idx, (handle, _, email, _) in enumerate(shuffled_repo, start=1):
        repo_lines.append(f"{handle} | repo=chess-tool-{idx:02d} | email={email}")

    shuffled_whois = list(members)
    rng.shuffle(shuffled_whois)
    for idx, (handle, _, email, domain) in enumerate(shuffled_whois, start=1):
        note_hex = rev_hex if handle == "qaldirgoch_88" else f"whois_qayd_{idx:02d}_normal"[::-1].encode().hex()
        whois_blocks.append(
            f"{domain}: Registrar=YurtNIC-Example\n"
            f"{domain}: Created=2025-{(idx % 12) + 1:02d}-14\n"
            f"{domain}: Registrant-Email={email}\n"
            f"{domain}: Status=active\n"
            f"{domain}: Note-Hex={note_hex}\n"
        )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "forum_profillar.txt").write_text("\n".join(forum_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "repo_mualliflar.txt").write_text("\n".join(repo_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "whois_arxiv.txt").write_text("\n".join(whois_blocks) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
