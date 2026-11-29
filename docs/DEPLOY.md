# Saytni Vercel'ga chiqarish

Kod tayyor. Quyidagi qadamlarni egasi bajaradi, chunki kirish va kalitlar kerak.

## 1. Vercel
1. vercel.com ga GitHub hisobi bilan kiring.
2. **Add New → Project** → `cyberyurt` reposini tanlang → **Import**. Sozlamalarni o‘zgartirmang.
3. **Environment Variables** ga ikkitasini qo‘shing (qiymatlari `.env.local` faylida):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   Boshqa kalit kerak emas. `service_role` yoki `sb_secret` kalitini hech qachon qo‘ymang.
4. **Deploy**. Chiqqan manzilni saqlang (masalan, `https://NOM.vercel.app`).

Kalit keyin qo‘shilsa yoki o‘zgarsa, qayta deploy qilish kerak (Deployments → Redeploy).

## 2. Supabase
Authentication → URL Configuration:
- **Site URL**: `https://NOM.vercel.app`
- **Redirect URLs**: `https://NOM.vercel.app/auth/callback` va
  `http://localhost:3000/auth/callback`

Authentication → Sign In / Providers → Email: **Confirm email** yoqilgan bo‘lsin.

**Pochta:** Supabase'ning o‘z pochta xizmati faqat loyiha a'zolariga va soatiga juda oz xat
yuboradi. O‘quvchilar ro‘yxatdan o‘tishi uchun SMTP xizmati ulanadi (Authentication → Emails →
SMTP Settings). Namoyish uchun mehmon rejimi yetadi.

Google orqali kirish kerak bo‘lsa, Google provayderi alohida yoqiladi.

## 3. Tekshirish
1. Saytni telefondan oching: bosh sahifa, bitta dars, Qopqon.
2. Mashqda masala oching, terminalda `ls challenges` yozing.
3. O‘z pochtangiz bilan ro‘yxatdan o‘ting, xatdagi havola Vercel manziliga qaytarsin.

## Bilish kerak
- `main` ga har bir push saytni avtomatik yangilaydi.
- Vercel'da Python bo‘lmasa, build ogohlantirish chiqaradi va `solve.py` larni ishlatmaydi.
  Push'dan oldin kompyuterda `npm run build` qiling, u yerda hammasi tekshiriladi.
- Mehmonlar uchun urinishlar limiti har bir server nusxasida alohida sanaladi. Hisobi borlar
  uchun limit bazada, u ishonchli.
- Yangi masala qo‘shilsa, uning SQL'i ham Supabase'da ishga tushirilishi kerak.
