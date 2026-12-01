// Maktab oshxonasi menyu ilovasi (oshxona.maktab.example)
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
  el.textContent = taomlar.map((t) => `${t.nomi}: ${formatSom(t.narx)}`).join("\n");
}

window.addEventListener("DOMContentLoaded", () => {
  yuklaMenyu();
  yuklaNarxlar();
  yuklaKunlik();
  yuklaHolat();
  yuklaJadval();
});
