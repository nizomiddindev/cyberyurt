# app.js izohida qolgan API yo‘lini topish va javobdagi hex qiymatni ochish
grep '/api/' app.js
grep '/api/v1/ichki-hisobot-94 ' api_javoblar.txt | cut -d '"' -f 6 | xxd -r -p
