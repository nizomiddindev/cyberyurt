---
id: fayl-nima
title: Fayl nima?
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: kompyuter-asoslari
moduleTitle: Kompyuter asoslari
moduleOrder: 1
lessonOrder: 1
prerequisites: []
hasTerminal: false
---

## Senariy

Kechqurun sinfingizning Telegram guruhida shunday voqea bo‘ldi:

::scene chat
title: 9-B sinf
subtitle: 28 a'zo
time: "21:40"
messages:
  - from: Noma'lum akkaunt
    text: Ertangi matematika imtihoni javoblari! Tezroq yuklab oling, ertalab o‘chiraman
    file: matematika_javoblar.pdf.exe
    size: 2,4 MB
  - from: Jasur
    text: Voy, rahmat! Hozir ochaman
  - from: Madina
    text: Menga ham kerak edi, yuklayapman...
  - from: Siz
    me: true
    text: To‘xtanglar! Nomning oxiriga qarang — .exe. Bu PDF emas, dastur. Ochmang!
    mark: .exe
::end

Notanish akkaunt `matematika_javoblar.pdf.exe` nomli faylni oddiy PDF daftar qilib ko‘rsatdi. Siz nom oxiridagi `.exe` qismiga e'tibor berdingiz va guruhni xavfdan saqlab qoldingiz. Bu darsda fayl, papka va kengaytma nima ekanini o‘rganib, bunday aldovni o‘zingiz ham payqaydigan bo‘lasiz.

## Vazifa 1: Fayl va papka qanday ishlaydi?

Kompyuterda ko‘radigan har bir rasm, matn, qo‘shiq yoki dastur aslida bitta [[fayl]] hisoblanadi. Fayllar tartibsiz sochilib ketmasligi uchun ular [[papka|papkalar]] ichiga joylashtiriladi.

Har bir faylning kompyuter ichida aniq [[yol|yo‘li]] bo‘ladi. Masalan, `/home/ali/dars.txt` yozuvi `ali` foydalanuvchisining uy papkasidagi `dars.txt` faylini ko‘rsatadi. Keling, shu yo‘lni papkama-papka bosib o‘tamiz:

::scene path
path: /home/ali/dars.txt
notes:
  /: Ildiz papka. Kompyuterdagi hamma narsa shu yerdan boshlanadi
  home: Barcha foydalanuvchilarning uy papkalari shu yerda turadi
  ali: Ali ismli foydalanuvchining shaxsiy uy papkasi
  dars.txt: Biz qidirgan fayl. To‘liq yo‘l tayyor!
::end

::diagram flow
- Foydalanuvchi faylni tanlaydi
- Tizim uning yo‘lini topadi
- Fayl ichidagi baytlar o‘qiladi
- Kerakli dasturda ochiladi
::end

:::simpler
Fayl — bu kompyuter ichidagi bitta hujjat yoki rasm. Papka esa shu hujjatlarni solib qo‘yadigan quti. Yo‘l esa o‘sha quti qayerda turganini ko‘rsatadigan manzil.
:::

:::question
prompt: Kompyuterda faylning aniq manzilini ko‘rsatuvchi yozuv (masalan, /home/ali/dars.txt) nima deb ataladi?
options:
  - Yo‘l (Path)
  - Parol
  - Ekran
answer: Yo‘l (Path)
explanation: Parol hisobga kirish uchun ishlatiladi, ekran esa tasvirni ko‘rsatadi. Fayl qaysi papkalar ichida joylashganini ko‘rsatadigan aniq manzil "Yo‘l (Path)" deb ataladi.
:::

## Vazifa 2: Kengaytma va soxta fayllarni ajratish

Fayl nomining oxirgi nuqtasidan keyingi qismi [[kengaytma]] deyiladi. Hujumchilar ko‘pincha dasturni oddiy hujjatdek ko‘rsatish uchun ikki marta nuqta qo‘yishadi: `vazifa.pdf.exe`.

Operatsion tizim har doim **eng oxirgi** nuqtadan keyingi kengaytmaga qaraydi. Demak, `vazifa.pdf.exe` aslida PDF emas, balki ishga tushadigan dastur (`.exe`). Tizim bunday nomni qanday "o‘qishini" ko‘ring:

::scene file
name: vazifa.pdf.exe
looks: PDF hujjat
really: Ishga tushadigan dastur
note: Tizim nomni oxiridan o‘qiydi va faqat eng oxirgi nuqtadan keyingi qismga ishonadi.
::end

::compare
leftTitle: Haqiqiy hujjat
rightTitle: Xavfli soxta fayl
rows:
  - label: Fayl nomi
    left: vazifa.pdf
    right: vazifa.pdf.exe
    diff: true
  - label: Oxirgi kengaytma
    left: .pdf (o‘qiladigan hujjat)
    right: .exe (ishga tushadigan dastur)
    diff: true
  - label: Xavfsizlik
    left: Oddiy matn yoki rasm ko‘rsatadi
    right: Kompyuterda noma'lum kodni ishga tushirishi mumkin
    diff: true
::end

:::simpler
Fayl nomining eng oxirgi nuqtasidan keyingi harflarga qarang. Agar `.pdf.exe` yozilgan bo‘lsa, oxiri `.exe` — demak u kitob emas, dastur. Bunday faylni ochmang.
:::

:::question
prompt: '"imtihon.pdf.exe" fayli aslida qanday fayl?'
options:
  - Oddiy PDF hujjat
  - Ishga tushadigan dastur (.exe)
  - Rasm fayli
answer: Ishga tushadigan dastur (.exe)
explanation: Tizim fayl nomidagi birinchi nuqtani (.pdf) emas, faqat eng oxirgi nuqtadan keyingi kengaytmani (.exe) hisobga oladi. Hujumchilar foydalanuvchini chalg‘itish uchun nomga ".pdf" qo‘shib qo‘yishadi.
:::
