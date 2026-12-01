// Laboratoriya eshigi holat mashinasi (lab-eshik.maktab.example)
// Kalit uzunligi: 24 belgi (4 ta 6 belgili bo‘lak)

export function tekshirHolatMashinasi(kirish, DATA) {
  if (kirish.length !== 24) return "XATO";

  // Dastlabki qadam: barcha '_' belgilari '-' ga almashtiriladi
  const kod = kirish.replace(/_/g, "-");

  let holat = "S0";
  while (holat !== "OK" && holat !== "XATO") {
    switch (holat) {
      case "S0": {
        // 1-bo‘lak (0..6): Base64 tekshiruvi
        const q = kod.slice(0, 6);
        holat = toBase64(q) === DATA.s0 ? "S2" : "S3";
        break;
      }
      case "S1": {
        // 4-bo‘lak (18..24): Atbash (A<->Z, a<->z) tekshiruvi
        const q = kod.slice(18, 24);
        holat = atbash(q) === DATA.s1 ? "OK" : "XATO";
        break;
      }
      case "S2": {
        // 2-bo‘lak (6..12): avval ROT13, so‘ng teskari (rev)
        const q = kod.slice(6, 12);
        holat = reverseStr(rot13(q)) === DATA.s2 ? "S4" : "S5";
        break;
      }
      case "S3": {
        // Tuzoq tarmog‘i: bu holat hech qachon OK ga o‘tmaydi
        const q = kod.slice(6, 12);
        holat = toBase64(q) === DATA.s3 ? "XATO" : "XATO";
        break;
      }
      case "S4": {
        // 3-bo‘lak (12..18): 16-lik (hex) tekshiruvi
        const q = kod.slice(12, 18);
        holat = toHex(q) === DATA.s4 ? "S1" : "XATO";
        break;
      }
      case "S5": {
        // Tuzoq tarmog‘i: bu holat ham doim XATO ga qaytadi
        const q = kod.slice(12, 18);
        holat = toHex(q) === DATA.s5 ? "XATO" : "XATO";
        break;
      }
      default:
        holat = "XATO";
    }
  }
  return holat;
}
