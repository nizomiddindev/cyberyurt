---
id: internet-qanday-ishlaydi
title: Internet qanday ishlaydi?
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: internet-asoslari
moduleTitle: Internet asoslari
moduleOrder: 2
lessonOrder: 1
prerequisites:
  - fayl-nima
hasTerminal: false
---

## Senariy

Dasturlash to‘garagida ustoz yangi topshiriq manzilini guruhga yubordi:

::scene chat
title: Dasturlash to‘garagi
subtitle: 15 a'zo
time: "16:10"
messages:
  - from: Ustoz Kamol
    text: "Bugungi topshiriq saytga qo‘yildi: dasturlash-klubi.example"
  - from: Sardor
    text: Ochildi! Lekin bu sahifa boshqa shahardagi kompyuterda turibdi, nega buncha tez keldi?
  - from: Nilufar
    text: Menimcha telefonimiz uni bir zumda topib yuklab oldi.
  - from: Siz
    me: true
    text: Sayt nomi avval raqamli manzilga aylanadi, keyin server javob qaytaradi.
::end

Siz `dasturlash-klubi.example` manzilini terdingiz va sahifa bir soniyada ekranga chiqdi. Bu darsda so‘rov uzoqdagi serverga qanday yetib borishini va yo‘lda qanday himoyalanishini bilib olasiz.

## Vazifa 1: Brauzer va server suhbati

Sayt ochish uchun siz [[brauzer]] dasturidan foydalanasiz. Manzil kiritib Enter bossangiz, brauzer tarmoq orqali [[server|serverga]] so‘rov yuboradi.

Server kerakli sahifa fayllarini topadi va javob qilib ortga jo‘natadi. Brauzer esa shu javobni o‘qib, matn va rasmlarni ekranda ko‘rsatadi.

::diagram flow
- Brauzer manzil bo‘yicha so‘rov yuboradi
- Tarmoq so‘rovni serverga yetkazadi
- Server sahifa fayllarini tayyorlaydi
- Brauzer javobni ekranda ko‘rsatadi
::end

:::simpler
Brauzer kafedagi mijozga, server esa oshpazga o‘xshaydi. Siz menyudan taom so‘raysiz, oshpaz tayyorlab beradi va siz uni ko‘rasiz.
:::

:::question
prompt: Sayt fayllarini saqlab, brauzer so‘rovi kelganda ularni yuborib beradigan kompyuter nima deyiladi?
options:
  - Brauzer
  - Server
  - Monitor
answer: Server
explanation: Brauzer sahifani so‘rab ekranda ko‘rsatadigan dastur, monitor esa faqat tasvir chiqaradigan qurilma. Sayt ma'lumotlarini saqlab, so‘rovga javob beradigan kompyuter server deyiladi.
:::

## Vazifa 2: IP manzil va DNS tarjimoni

Tarmoqdagi har bir qurilmaning o‘z [[ip-manzil|IP manzili]] bo‘ladi (masalan, `192.0.2.15`). Odamlar uchun raqamlarni yodlash qiyin, shuning uchun saytlarga [[domen]] nomi beriladi.

Brauzer `dasturlash-klubi.example` nomini [[dns]] tizimidan so‘raydi. DNS bu nomga mos IP manzilni topib beradi va ulanish boshlanadi.

::steps
- title: 1. Domen kiritiladi
  body: Siz brauzerga `dasturlash-klubi.example` deb yozasiz.
- title: 2. DNS manzilni topadi
  body: DNS tizimi bu nom `192.0.2.15` manziliga tegishli ekanini aytadi.
- title: 3. Serverga ulanadi
  body: Brauzer aynan `192.0.2.15` manzilidagi serverdan sahifani oladi.
::end

:::simpler
DNS telefon kontaktlar kitobiga o‘xshaydi. Siz do‘stingiz ismini bosasiz, telefon esa yashirin raqamni topib qo‘ng‘iroq qiladi.
:::

:::question
prompt: DNS tizimining asosiy vazifasi nima?
options:
  - Kompyuterdagi keraksiz fayllarni o‘chirish
  - Foydalanuvchi uchun yangi parol yaratish
  - Domen nomini IP manzilga aylantirish
answer: Domen nomini IP manzilga aylantirish
explanation: DNS fayl o‘chirmaydi va parol ham yaratmaydi. Uning yagona asosiy ishi inson o‘qiydigan domen nomini kompyuter tushunadigan IP manzilga tarjima qilishdir.
:::

## Vazifa 3: Paketlar va xavfsiz kanal

Katta rasm yoki sahifa tarmoqdan bitta bo‘lakda ketmaydi. U mayda [[paket|paketlarga]] bo‘linadi va qabul qiluvchi tomonda yana yig‘iladi.

Oddiy [[http]] orqali yuborilgan paketlarni umumiy [[wi-fi|Wi-Fi]] tarmog‘idagi begona odam ko‘rishi mumkin. [[https]] esa ma'lumotni yo‘lda [[shifrlash|shifrlab]] himoya qiladi.

::compare
leftTitle: Oddiy HTTP
rightTitle: Xavfsiz HTTPS
rows:
  - label: Ma'lumot ko‘rinishi
    left: Ochiq matn holida ketadi
    right: Shifrlangan holatda ketadi
    diff: true
  - label: Umumiy Wi-Fi da
    left: Begonalar parolni ko‘rishi mumkin
    right: Begonalar matnni o‘qiy olmaydi
    diff: true
  - label: Manzil boshi
    left: http://
    right: https://
    diff: true
::end

:::simpler
HTTP orqali xabar yuborish ochiq otkritkaga o‘xshaydi, yo‘lda hamma o‘qiydi. HTTPS esa qulflangan konvertga o‘xshaydi, uni faqat server ochadi.
:::

:::question
prompt: Kafe Wi-Fi tarmog‘ida hisobga kirayotganda nima uchun HTTPS muhim?
options:
  - Ma'lumot yo‘lda shifrlanadi
  - Internet tezligi o‘n barobar oshib ketadi
  - Telefon batareyasi ikki kun ko‘proq yetadi
answer: Ma'lumot yo‘lda shifrlanadi
explanation: HTTPS internet tezligini keskin oshirmaydi va telefon quvvatiga ham ta'sir qilmaydi. U brauzer va server orasidagi paketlarni shifrlab, begonalardan himoya qiladi.
:::

## Vazifa 4: Tarmoqdagi g‘alati trafikni payqash

Server o‘ziga kelgan har bir so‘rovni [[log]] fayliga yozib boradi. Odatda dasturlash klubi saytiga soniyasiga o‘nlab so‘rov keladi.

Agar bitta IP manzildan bir soniyada minglab so‘rov yog‘ilsa, bunday g‘alati [[trafik]] serverni sekinlashtiradi. Himoya tizimi buni payqab, o‘sha manzilni cheklaydi.

::scene monitor
title: Klub sayti monitori
time: "18:20"
metric: Soniyadagi so‘rovlar
from: 12
to: 4500
alert: "Ogohlantirish: 198.51.100.44 manzilidan 4 500 ta so‘rov"
action: Shubhali IP manzil vaqtincha cheklandi
result: Sayt uzilishsiz ishlashda davom etdi.
::end

:::simpler
Kichik do‘kon eshigiga bir soniyada minglab odam tiqilib qolsa, qorovul tartib o‘rnatadi. Tarmoq himoyasi ham shubhali oqimni vaqtincha to‘sadi.
:::

:::question
prompt: Bitta IP manzildan bir soniyada minglab so‘rov kelayotganini ko‘rgan himoya tizimi nima qiladi?
options:
  - Saytdagi barcha o‘quvchilar hisobini o‘chirib yuboradi
  - Shubhali IP manzilni vaqtincha cheklaydi
  - Barcha foydalanuvchilarning parolini ekranga chiqaradi
answer: Shubhali IP manzilni vaqtincha cheklaydi
explanation: O‘quvchilar hisobini o‘chirish saytning o‘ziga zarar yetkazadi, parollarni chiqarish esa xavfsizlikni buzadi. To‘g‘ri chora faqat haddan tashqari so‘rov yuborayotgan shubhali IP manzilni cheklashdir.
:::
