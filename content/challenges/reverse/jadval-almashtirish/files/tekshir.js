// Veb-to‘garak kirish sahifasi tekshiruv skripti (veb.maktab.example)
const ASL = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const JADVAL = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM9876543210";

function jadvalAlmashtir(kirish) {
  let natija = "";
  for (const ch of kirish) {
    const idx = ASL.indexOf(ch);
    natija += idx === -1 ? ch : JADVAL[idx];
  }
  return natija;
}

export async function tekshir(foydalanuvchiKodi) {
  const res = await fetch("malumot.json");
  const cfg = await res.json();
  return jadvalAlmashtir(foydalanuvchiKodi) === cfg.expected;
}
