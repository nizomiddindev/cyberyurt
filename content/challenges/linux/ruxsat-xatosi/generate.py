import base64
import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["ruxsat-xatosi"].strip()

    rng = random.Random(202601)
    safe_perms = ["-rwxr-xr-x", "-rwxr-x---", "-rw-r--r--", "-rw-------", "-rw-r-----"]
    owners = [("root", "root"), ("root", "staff"), ("maktab", "maktab"), ("backup", "backup")]
    names = [
        "kunlik_hisobot.sh",
        "dars_jadval.sh",
        "sinf_sinxron.sh",
        "log_tozala.sh",
        "disk_tekshir.sh",
        "foydalanuvchi_royxat.sh",
        "tarmoq_holat.sh",
        "sertifikat_yangila.sh",
        "kutubxona_indeks.sh",
        "pochta_navbat.sh",
        "baza_tekshir.sh",
        "arxiv_siqish.sh",
        "eshik_jurnal.sh",
        "kamera_vaqt.sh",
        "harorat_oqish.sh",
        "printer_navbat.sh",
        "wifi_statistika.sh",
        "server_yuklama.sh",
        "xotira_nazorat.sh",
        "oylik_yigindi.sh",
        "kirish_tahlil.sh",
        "fayl_sanash.sh",
        "dns_kesh.sh",
        "soat_sinxron.sh",
        "hisob_yopish.sh",
        "sayt_holat.sh",
        "zaxira_tekshir.sh",
        "sinov_skript.sh",
        "media_tozala.sh",
        "dastur_versiya.sh",
        "jurnal_saqla.sh",
        "katalog_kuzat.sh",
        "xabar_yubor.sh",
        "stat_hisobla.sh",
        "kalit_tekshir.sh",
        "kesh_ochir.sh",
        "fayl_nusxa.sh",
        "tizim_salom.sh",
        "audit_boshla.sh",
        "himoya_holat.sh",
    ]
    target_name = "zaxira_yukla.sh"

    ls_lines = []
    audit_lines = []
    all_names = names + [target_name]
    rng.shuffle(all_names)

    for idx, name in enumerate(all_names):
        day = 1 + (idx % 28)
        hh = (idx * 3) % 24
        mm = (idx * 11) % 60
        size = 1120 + idx * 137
        if name == target_name:
            perm = "-rwxrwxrwx"
            owner, group = "root", "root"
            status = "WARN"
            note = base64.b64encode(flag.encode("utf-8")).decode("ascii")
        else:
            perm = safe_perms[idx % len(safe_perms)]
            owner, group = owners[idx % len(owners)]
            status = "OK"
            decoy_text = f"AUDIT_OK_{idx:02d}_{name.replace('.sh', '')}_ruxsat_normal"
            note = base64.b64encode(decoy_text.encode("utf-8")).decode("ascii")

        ls_lines.append(
            f"{perm} 1 {owner:<6} {group:<6} {size:6d} Nov {day:2d} {hh:02d}:{mm:02d} /usr/local/sbin/{name}"
        )
        audit_lines.append(f"FILE={name} STATUS={status} OWNER={owner} NOTE={note}")

    rng.shuffle(audit_lines)

    qoida = (
        "Maktab serveri ruxsat tekshiruvi eslatmasi\n"
        "==========================================\n"
        "Unix fayl ruxsatlari 10 ta belgidan iborat:\n"
        "  1-belgi   : fayl turi (- oddiy fayl, d papka)\n"
        "  2-4-belgi : egasi (owner) huquqlari: r=o‘qish, w=yozish, x=ishga tushirish\n"
        "  5-7-belgi : guruh (group) huquqlari\n"
        "  8-10-belgi: qolgan barcha foydalanuvchilar (others) huquqlari\n\n"
        "Qoida: /usr/local/sbin ichidagi skriptlarda oxirgi uch belgi hech qachon rwx bo‘lmasligi kerak.\n"
        "Agar -rwxrwxrwx (777) topilsa, darhol audit_kodlar.txt dan uning NOTE maydonini tekshiring.\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "ruxsatlar.txt").write_text("\n".join(ls_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "audit_kodlar.txt").write_text("\n".join(audit_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "qoida.txt").write_text(qoida, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
