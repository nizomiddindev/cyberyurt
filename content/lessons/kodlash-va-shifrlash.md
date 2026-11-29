---
id: kodlash-va-shifrlash
title: Kodlash va shifrlash
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: kripto-asoslari
moduleTitle: Kriptografiya asoslari
moduleOrder: 2
lessonOrder: 1
prerequisites:
  - terminal-bilan-tanishuv
hasTerminal: true
---

## Senariy

Shaxmat to‘garagi chatida Rustam xona parolini begonalar o‘qimasin deb Base64 ko‘rinishida yubordi:

::scene chat
title: Shaxmat to‘garagi
subtitle: 19 a'zo
time: "17:20"
messages:
  - from: Rustam
    text: "Yangi parolni shifrlab qo‘ydim: c2Fsb20K. Endi begonalar tushunmaydi!"
  - from: Malika
    text: Bu haqiqiy shifrmi? Men buni bir soniyada ochib oldim...
  - from: Siz
    me: true
    text: Base64 shifrlash emas, oddiy kodlash! Uni istalgan odam kalitsiz ochadi. Parolni tezda almashtiring.
::end

Base64 matnni tushunarsiz harflarga aylantirsa ham, sirni saqlay olmaydi. Bu darsda kodlash va shifrlash farqini terminalda amalda ko‘rasiz.

## Vazifa 1: Kodlash nima va Base64 qanday ishlaydi?

[[kodlash|Kodlash]] ma'lumotni tarmoq yoki faylda qulay uzatish uchun boshqa formatga o‘tkazadi. Eng ko‘p uchraydigan usullardan biri [[base64]] hisoblanadi.

Kodlashda hech qanday maxfiy kalit bo‘lmaydi. [[terminal|Terminalda]] `base64` buyrug‘i matnni qanday o‘zgartirishini ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo salom > xat.txt
    note: xat.txt fayliga salom so‘zini yozdik
  - cmd: base64 xat.txt
    out: c2Fsb20K
    note: matn Base64 formatiga o‘tdi
::end

:::simpler
Kodlash matnni Morze alifbosiga o‘girishga o‘xshaydi. Qoidani hamma biladi, shuning uchun kodlash sirni yashirish uchun emas, qulay uzatish uchun ishlatiladi.
:::

:::terminal-task
instruction: Terminalda `echo salom > xat.txt` buyrug‘i bilan fayl yarating va uni `base64 xat.txt` bilan kodlang.
matchCommand: ^base64\s+['"]?xat\.txt['"]?$
checkFile: ~/xat.txt
:::

## Vazifa 2: Base64 matnini kalitsiz ochish

Rustam yuborgan `c2Fsb20K` matni xavfsiz emas edi. Istalgan odam `base64 -d` buyrug‘ini ishga tushirib, hech qanday kalitsiz asl so‘zni darhol o‘qib oladi.

Shuning uchun [[parol]] yoki shaxsiy ma'lumotlarni hech qachon Base64 bilan yashirishga urinmang:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo c2Fsb20K > kod.txt
    note: kodlangan matnni faylga saqladik
  - cmd: base64 -d kod.txt
    out: salom
    note: -d bayrog‘i matnni kalitsiz asl holiga qaytardi
::end

:::simpler
Base64 qulfsiz qutiga o‘xshaydi. Istalgan odam `base64 -d` deb yozib, qutini ochadi va ichidagi so‘zni o‘qiydi.
:::

:::terminal-task
instruction: Terminalda `echo c2Fsb20K > kod.txt` deb fayl yarating va uni `base64 -d kod.txt` buyrug‘i bilan oching.
matchCommand: ^base64\s+(?:-d|--decode)\s+['"]?kod\.txt['"]?$
checkFile: ~/kod.txt
:::

## Vazifa 3: Shifrlash va maxfiy kalit

[[shifrlash|Shifrlash]] esa [[ochiq-matn|ochiq matnni]] maxfiy [[kalit|kalit]] yordamida [[shifrmatn|shifrmatnga]] aylantiradi. Kalitni bilmagan odam matnni ocha olmaydi.

Tushunish uchun qadimgi Sezar usulini `tr` buyrug‘i bilan ko‘ramiz: har bir harf 3 qadam oldinga suriladi (kalit = 3). Haqiqiy himoyada bunday oddiy siljitish emas, zamonaviy kuchli algoritmlar ishlatiladi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo salom | tr a-z d-za-c
    out: vdorp
    note: har bir harf 3 qadam oldinga surildi (kalit = 3)
  - cmd: echo vdorp | tr d-za-c a-z
    out: salom
    note: o‘sha kalit bilan matn yana ochildi
::end

:::simpler
Shifrlash xatni temir qulf bilan yopishga o‘xshaydi. Qutini faqat maxfiy kalitni bilgan odam ocha oladi.
:::

:::question
prompt: Kodlash va shifrlash o‘rtasidagi eng asosiy farq nima?
options:
  - Kodlash faqat rasmlar uchun, shifrlash esa faqat sonlar uchun ishlaydi
  - Shifrlash maxfiy kalit talab qiladi, kodlash esa ochiq qoida
  - Kodlangan matnni hech qachon qayta o‘qib bo‘lmaydi
answer: Shifrlash maxfiy kalit talab qiladi, kodlash esa ochiq qoida
explanation: Kodlash ham, shifrlash ham har qanday ma'lumotda ishlaydi va kodlangan matnni istalgan odam oson qayta ochadi. Asosiy farq shifrlashda maxfiy kalit ishlatilishidadir.
:::

## Vazifa 4: Qaysi birini qachon ishlatish kerak?

Ikkala usulning vazifasi butunlay boshqa. Ma'lumotni buzilmasdan uzatish uchun kodlash, sirni begonalardan asrash uchun esa [[https]] kabi kuchli shifrlash ishlatiladi.

::compare
leftTitle: Kodlash (Base64)
rightTitle: Zamonaviy shifrlash
rows:
  - label: Asosiy maqsad
    left: Qulay formatda uzatish
    right: Sirni begonalardan yashirish
    diff: true
  - label: Maxfiy kalit
    left: Kerak emas
    right: Albatta kerak
    diff: true
  - label: Maxfiy xabar uchun
    left: Mutlaqo yaroqsiz
    right: Kalitsiz o‘qib bo‘lmaydi
    diff: true
::end

:::simpler
Kodlash ma'lumotni qulay qutiga solish, shifrlash esa o‘sha qutini qulflashdir. Maxfiy narsalarni hech qachon qulfsiz qutida saqlamang.
:::

:::question
prompt: Nima uchun foydalanuvchi parolini faqat Base64 ga o‘tkazib saqlash xavfli?
options:
  - Uni istalgan odam kalitsiz bir soniyada ochadi
  - Base64 paroldagi barcha raqamlarni avtomatik o‘chirib yuboradi
  - Base64 faqat bitta harfli qisqa so‘zlarni o‘zgartira oladi
answer: Uni istalgan odam kalitsiz bir soniyada ochadi
explanation: Base64 raqamlarni o‘chirmaydi va istalgan uzunlikdagi matn bilan ishlaydi. Xavf shundaki, Base64 qoidasi hammaga ochiq bo‘lgani uchun parolni hamma kalitsiz o‘qiy oladi.
:::
