import json
import random
from pathlib import Path

CHALLENGE_DIR = Path(__file__).resolve().parent
FLAGS_FILE = CHALLENGE_DIR.parents[1] / ".flags.local.json"
FILES_DIR = CHALLENGE_DIR / "files"


def main() -> None:
    flags = json.loads(FLAGS_FILE.read_text(encoding="utf-8"))
    flag = flags["izohdagi-api"].strip()

    app_js = """// Maktab oshxonasi menyu ilovasi (oshxona.maktab.example)
// Versiya: 1.4.2 | Yangilangan: 2026-11-12

const API_BASE = "https://oshxona.maktab.example";

async function yuklaMenyu() {
  const res = await fetch(`${API_BASE}/api/v1/menyu`);
  const data = await res.json();
  korsatJadval(data.taomlar || []);
}

async function yuklaNarxlar() {
  const res = await fetch(`${API_BASE}/api/v1/narxlar`);
  return res.json();
}

async function yuklaKunlik() {
  const res = await fetch(`${API_BASE}/api/v1/kunlik-reja`);
  return res.json();
}

// TODO: sinov tugagach o‘chirish kerak, ichki hisobot vaqtincha ochiq qolgan
// const DEBUG_REPORT_URL = `${API_BASE}/api/v1/ichki-hisobot-94`;

async function yuklaHolat() {
  const res = await fetch(`${API_BASE}/api/v1/holat`);
  return res.json();
}

async function yuklaJadval() {
  const res = await fetch(`${API_BASE}/api/v1/tanaffus-vaqti`);
  return res.json();
}

function formatSom(qiymat) {
  return `${qiymat} so‘m`;
}

function korsatJadval(taomlar) {
  const el = document.getElementById("menyu-jadval");
  if (!el) return;
  el.textContent = taomlar.map((t) => `${t.nomi}: ${formatSom(t.narx)}`).join("\\n");
}

window.addEventListener("DOMContentLoaded", () => {
  yuklaMenyu();
  yuklaNarxlar();
  yuklaKunlik();
  yuklaHolat();
  yuklaJadval();
});
"""

    endpoints = [
        ("/api/v1/menyu", "osh_somsa_choy_2026"),
        ("/api/v1/narxlar", "narx_jadval_yangilandi"),
        ("/api/v1/kunlik-reja", "dushanba_juma_jadval"),
        ("/api/v1/holat", "server_ishlayapti_ok"),
        ("/api/v1/tanaffus-vaqti", "katta_tanaffus_11_20"),
        ("/api/v1/buyurtma", "navbat_tizimi_faol"),
        ("/api/v1/oshpazlar", "navbatchi_guruh_b"),
        ("/api/v1/allergenlar", "yongok_sut_eslatma"),
        ("/api/v1/fikrlar", "taklif_qutisi_ochiq"),
        ("/api/v1/arxiv-2025", "otgan_yil_hisobot"),
        ("/api/v1/sinov-ping", "ping_javob_12ms"),
    ]

    rng = random.Random(202606)
    resp_lines = []
    for ep, text in endpoints:
        hex_val = text.encode("utf-8").hex()
        resp_lines.append(f'ENDPOINT={ep} STATUS=200 BODY={{"ok":true,"secret_hex":"{hex_val}"}}')

    target_hex = flag.encode("utf-8").hex()
    resp_lines.append(
        f'ENDPOINT=/api/v1/ichki-hisobot-94 STATUS=200 BODY={{"ok":true,"secret_hex":"{target_hex}"}}'
    )
    rng.shuffle(resp_lines)

    readme = (
        "Oshxona portali tekshiruv papkasi\n"
        "=================================\n"
        "- app.js          : brauzerga yuborilgan asosiy skript nusxasi\n"
        "- api_javoblar.txt: barcha faol va eski API yo‘llaridan olingan server javoblari\n"
    )

    FILES_DIR.mkdir(parents=True, exist_ok=True)
    (FILES_DIR / "app.js").write_text(app_js, encoding="utf-8", newline="\n")
    (FILES_DIR / "api_javoblar.txt").write_text("\n".join(resp_lines) + "\n", encoding="utf-8", newline="\n")
    (FILES_DIR / "README.txt").write_text(readme, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
