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

Base64 matnni bir qarashda tushunarsiz harflarga aylantirsa ham, u hech qanday sirni himoya qila olmaydi. Hatto ko‘plab tajribasiz dasturchilar ham kodlash va shifrlashni adashtirib jiddiy xavfsizlik xatolariga yo‘l qo‘yishadi. Bu darsda Base64, o‘n oltilik (hex) kodlash, Sezar shifri, simmetrik va asimmetrik zamonaviy shifrlash o‘rtasidagi farqni terminalda amalda o‘rganasiz.

## Vazifa 1: Kodlash nima va Base64 qanday ishlaydi?

[[kodlash|Kodlash]] (encoding) — bu ma'lumotni bir ko‘rinishdan boshqa standart ko‘rinishga o‘tkazish jarayonidir. Uning maqsadi **sirni yashirish emas**, balki ma'lumotni tarmoq, elektron pochta yoki matnli fayllar orqali buzilmasdan, xatosiz uzatishdir.

Eng keng tarqalgan kodlash usullaridan biri — [[base64]]. Masalan, rasm yoki ikkilik fayl ichida faqat matn qabul qiladigan tizimlar buzib qo‘yadigan maxsus baytlar bo‘ladi. Base64 istalgan baytlarni atigi 64 ta xavfsiz ASCII belgisiga (`A–Z`, `a–z`, `0–9`, `+`, `/`, oxirida esa to‘ldiruvchi `=`) aylantirib beradi. Masalan, `salom` (oxiridagi yangi qator belgisi bilan) `c2Fsb20K` ga aylanadi.

Bu yerda eng muhim qoida: kodlashda **hech qanday maxfiy kalit yo‘q**. Algoritm butun dunyoga ochiq. Yangi o‘rganuvchilar ko‘pincha `=` bilan tugagan g‘alati harflarni ko‘rib «bu kuchli shifr ekan» deb o‘ylashadi — aslida bu Base64 kodlashning odatiy ko‘rinishi xolos. [[terminal|Terminalda]] `base64` buyrug‘i matnni qanday o‘zgartirishini ko‘ring:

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
Kodlash matnni Morze alifbosiga yoki Brayl yozuviga o‘girishga o‘xshaydi. Qoidani hamma biladi, shuning uchun kodlash sirni saqlash uchun emas, qulay uzatish uchun ishlatiladi.
:::

:::terminal-task
instruction: Terminalda `echo salom > xat.txt` buyrug‘i bilan fayl yarating va uni `base64 xat.txt` bilan kodlang.
matchCommand: ^base64\s+['"]?xat\.txt['"]?$
checkFile: ~/xat.txt
:::

## Vazifa 2: Base64 matnini kalitsiz ochish

Senariyda Rustam `c2Fsb20K` yozuvini guruhga tashlab, «parolni shifrladim» deb o‘yladi. Lekin Malika uni bir soniyada ochib oldi. Qanday qilib? Chunki Base64 ni ochish uchun parol ham, kalit ham kerak emas — faqat `base64 -d` (`--decode` — dekodlash) buyrug‘i kifoya.

CTF musobaqalari va haqiqiy kiberxavfsizlik tahlilida ham Base64 juda ko‘p uchraydi: ba'zi dasturlar sozlamalarni, veb-cookie larni yoki zararli skriptlar ichidagi buyruqlarni ko‘zdan pana qilish uchun Base64 ga o‘tkazib qo‘yadi. Tahlilchi `=` bilan tugaydigan yoki faqat harf-raqamlardan iborat bunday qatorni ko‘rgan zahoti uni `base64 -d` bilan ochib tekshiradi.

Himoya xulosasi aniq: hech qachon [[parol]], shaxsiy ma'lumot yoki maxfiy kalitlarni Base64 ga o‘tkazib chatda, kodda yoki ochiq saytda qoldirmang — bu ularni ochiq matnda yozish bilan deyarli teng.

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
Base64 — shaffof bo‘lmagan, lekin qulfsiz oddiy qog‘oz quti. Istalgan odam `base64 -d` yozib qopqog‘ini ko‘taradi va ichidagi so‘zni o‘qiydi.
:::

:::terminal-task
instruction: Terminalda `echo c2Fsb20K > kod.txt` deb fayl yarating va uni `base64 -d kod.txt` buyrug‘i bilan oching.
matchCommand: ^base64\s+(?:-d|--decode)\s+['"]?kod\.txt['"]?$
checkFile: ~/kod.txt
:::

## Vazifa 3: Shifrlash va maxfiy kalit

[[shifrlash|Shifrlash]] (encryption) esa mutlaqo boshqa maqsadga xizmat qiladi: u **sirni begonalardan himoya qilish** uchun yaratilgan. Shifrlashda [[ochiq-matn]] maxsus matematik algoritm va **maxfiy [[kalit]]** yordamida [[shifrmatn|shifrmatnga]] aylantiriladi. Algoritm hammaga ma'lum bo‘lsa ham, maxfiy kalitsiz shifrmatnni ochib bo‘lmaydi.

G‘oyani oson tushunish uchun qadimgi **Sezar shifrini** terminalda `tr` (translate — harflarni almashtirish) buyrug‘i bilan ko‘ramiz. Sezar usulida alifbodagi har bir harf ma'lum qadam (masalan, kalit = 3) oldinga suriladi: `a -> d`, `b -> e`, `s -> v`. Natijada `salom` so‘zi `vdorp` ga aylanadi. O‘sha kalit bilan teskari surilganda `salom` qaytib chiqadi.

Diqqat: Sezar shifri va uning 13 qadamli ko‘rinishi (ROT13) faqat **o‘quv va tarixiy misol**dir. Nega? Chunki lotin alifbosida bor-yo‘g‘i 25 ta mumkin bo‘lgan siljitish bor — kompyuter ularning hammasini bir millisoniyada tekshirib topadi. Haqiqiy zamonaviy himoyada (masalan, [[https]] yoki disk shifrlashda) Sezar emas, AES kabi kuchli algoritmlar va juda uzun kalitlar ishlatiladi.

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
Shifrlash xatni temir qulfli sandiqqa solishga o‘xshaydi. Qutini qanday yasalganini hamma bilsa ham, maxfiy kalitingiz bo‘lmasa uni ocha olmaydi.
:::

:::question
prompt: Kodlash (encoding) va shifrlash (encryption) o‘rtasidagi eng asosiy farq nima?
options:
  - Kodlash faqat rasm fayllari uchun, shifrlash esa faqat sonlar uchun ishlaydi
  - Shifrlash sirni yashirish uchun maxfiy kalit oladi, kodlash esa kalitsiz ochiq format
  - Kodlangan matnni tizim qayta o‘qiy olmaydi va asl holiga qaytarib bo‘lmaydi
  - Shifrlash har doim harflarni alifboda uch qadam oldinga surishdan iborat bo‘ladi
answer: Shifrlash sirni yashirish uchun maxfiy kalit oladi, kodlash esa kalitsiz ochiq format
explanation: Kodlash ham, shifrlash ham har qanday ma'lumotda ishlaydi; kodlangan matnni istalgan odam kalitsiz qaytarib ochadi; zamonaviy shifrlash esa Sezar siljitishidan ancha kuchli matematik algoritmlardir. Asosiy farq — shifrlashda maxfiy kalit bo‘lishidadir.
:::

## Vazifa 4: Qaysi birini qachon ishlatish kerak?

Ikkala usul ham kiberxavfsizlik va dasturlashda har kuni ishlatiladi, lekin ularning vazifasi butunlay boshqa. Agar siz rasmni veb-sahifa ichiga joylashtirmoqchi yoki ma'lumotni matnli protokol orqali buzilmasdan uzatmoqchi bo‘lsangiz — [[kodlash]] (Base64 yoki hex) ishlatasiz. Agar parol, shaxsiy yozishma yoki bank ma'lumotini begonalardan yashirmoqchi bo‘lsangiz — faqat zamonaviy [[shifrlash]] (masalan, [[https]]) ishlatiladi.

Yana bir keng tarqalgan xato — «o‘zimning shaxsiy maxfiy shifrlash usulimni o‘ylab topaman» deyishdir. Kriptografiyada muhim qoida bor: **o‘zingiz yangi shifr ixtiro qilmang**. Hatto kuchli matematiklar yaratgan algoritmlar ham yillar davomida butun dunyo mutaxassislari tomonidan sinovdan o‘tkaziladi. Amaliyotda faqat ochiq, tekshirilgan zamonaviy standartlardan (masalan, ma'lumot uzatishda HTTPS/TLS, fayl va disk himoyasida AES) foydalanish xavfsizdir. Kodlash esa hech qachon xavfsizlik o‘rnini bosmasligini doim yodda tuting.

::compare
leftTitle: Kodlash (Base64 / Hex)
rightTitle: Zamonaviy shifrlash (AES / TLS)
rows:
  - label: Asosiy maqsad
    left: Qulay va xatosiz formatda uzatish
    right: Sirni begonalardan maxfiy saqlash
    diff: true
  - label: Maxfiy kalit
    left: Kerak emas (ochiq qoida)
    right: Albatta kerak (kalitsiz ochilmaydi)
    diff: true
  - label: Parol va sirlar uchun
    left: Mutlaqo yaroqsiz
    right: Ishonchli himoya beradi
    diff: true
::end

:::simpler
Kodlash — narsani qulay qutiga joylash. Shifrlash — o‘sha qutini mustahkam qulf bilan yopish. Maxfiy sirlarni hech qachon qulfsiz qutida yubormang.
:::

:::question
prompt: Nima uchun foydalanuvchi parolini faqat Base64 ga o‘tkazib saqlash yoki chatda yuborish xavfli?
options:
  - Base64 parol ichidagi barcha raqam va belgilarni avtomatik o‘chirib yuboradi
  - Base64 faqat bitta harfli qisqa so‘zlarni o‘zgartira oladi, uzun parolda ishlamaydi
  - Base64 qoidasi hammaga ochiq bo‘lib, uni istalgan odam kalitsiz bir zumda ochadi
  - Base64 algoritmi faqat Windows kompyuterlarida ishlaydi, telefonda o‘qilmaydi
answer: Base64 qoidasi hammaga ochiq bo‘lib, uni istalgan odam kalitsiz bir zumda ochadi
explanation: Base64 raqamlarni o‘chirmaydi, istalgan uzunlikdagi ma'lumotda va barcha tizimlarda ishlaydi. Xavf shundaki, Base64 kodlash bo‘lib, maxfiy kalitsiz darhol dekodlanadi.
:::

## Vazifa 5: O‘n oltilik (Hex) kodlash va `xxd -p`

Base64 dan tashqari kiberxavfsizlik va [[forensika]] ishlarida eng ko‘p uchraydigan ikkinchi kodlash turi — **o‘n oltilik (hexadecimal)**, qisqacha [[hex-korinish|hex]] kodlashdir. Hex tizimi 16 ta belgidan iborat: `0–9` raqamlari va `a–f` harflari.

Kompyuter xotirasidagi har bir bayt (0 dan 255 gacha) aynan **ikkita hex belgi** bilan ifodalanadi. Masalan, ASCII jadvalida kichik `y` harfi `79`, `u` harfi `75`, `r` harfi `72`, `t` harfi `74`, yangi qator (`\n`) esa `0a`. Demak `yurt` so‘zi hex ko‘rinishida `797572740a` bo‘ladi.

Terminalda oddiy matnni toza hex qatoriga aylantirish uchun `xxd -p` (plain hex), hex qatorini qayta matnga aylantirish uchun esa `xxd -r -p` (reverse plain) ishlatiladi. Xuddi Base64 kabi, **hex ham shifrlash emas** — unda kalit yo‘q. Agar biror joyda faqat `0–9` va `a–f` harflaridan iborat juft uzunlikdagi qator ko‘rsangiz, uni `xxd -r -p` bilan darhol tekshirib ko‘rishingiz mumkin.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo yurt | xxd -p
    out: 797572740a
    note: har bir harf 2 ta hex belgisiga aylandi
  - cmd: echo 797572740a | xxd -r -p
    out: yurt
    note: -r -p bayroqlari hex ni kalitsiz matnga qaytardi
::end

:::simpler
Hex kodlash har bir harfni uning 16 lik sanoq tizimidagi ikki xonali raqamiga yozib chiqishga o‘xshaydi. Qoidani hamma biladi, shuning uchun `xxd -r -p` bilan darhol o‘qiladi.
:::

:::terminal-task
instruction: Terminalda `echo yurt | xxd -p` buyrug‘ini bajarib, so‘zning hex kodini ko‘ring.
matchCommand: (?:^|\|\s*)xxd\s+-p\b
:::

## Vazifa 6: Simmetrik va asimmetrik shifrlash qanday ishlaydi?

Zamonaviy kriptografiyada haqiqiy [[shifrlash]] ikki katta oilaga bo‘linadi: **simmetrik** va **asimmetrik** shifrlash.

**Simmetrik shifrlashda** (masalan, AES) xabarni yopish uchun ham, ochish uchun ham **bitta umumiy maxfiy [[kalit]]** ishlatiladi. U juda tez ishlaydi, shuning uchun katta fayllarni, disklarni va tarmoq oqimlarini shifrlashda qo‘llaniladi. Ammo bitta savol tug‘iladi: agar siz Toshkentda, server esa boshqa shaharda bo‘lsa, o‘sha bitta maxfiy kalitni ochiq internet orqali begonalarga ko‘rsatmasdan qanday yetkazasiz?

Aynan shu muammoni **asimmetrik (ochiq kalitli) shifrlash** hal qiladi. Unda har bir tomonning **ikki xil bog‘langan kaliti** bo‘ladi: **ochiq kalit** (uni hamma ko‘rishi mumkin — u faqat qulflash uchun) va **maxfiy kalit** (faqat egasida qoladi — u faqat ochish uchun). Siz serverning ochiq kaliti bilan xabarni qulflaysiz; endi uni hatto o‘zingiz ham ocholmaysiz, faqat maxfiy kalitga ega bo‘lgan server ochadi. Haqiqiy [[https]] ulanishida ikkalasi birga ishlaydi: avval asimmetrik shifrlash orqali maxfiy simmetrik kalit xavfsiz kelishib olinadi, so‘ng butun sahifa tez simmetrik shifrlash bilan uzatiladi.

::compare
leftTitle: Simmetrik shifrlash (AES)
rightTitle: Asimmetrik shifrlash (ochiq kalit)
rows:
  - label: Kalitlar soni
    left: Bitta umumiy maxfiy kalit
    right: Juftlik — ochiq kalit + maxfiy kalit
    diff: true
  - label: Tezligi
    left: Juda tez (katta fayl va trafik uchun)
    right: Sekinroq (kalit almashish va imzo uchun)
    diff: true
  - label: Kalitni uzatish
    left: Kalitni xavfsiz yetkazish qiyin
    right: Ochiq kalitni hammaga bemalol berish mumkin
    diff: true
::end

:::simpler
Simmetrik shifrlash — ikkala odamda bir xil kaliti bor uy eshigi. Asimmetrik shifrlash esa ochiq pochta qutisi kabi: hamma tirqishdan xat tashlay oladi (ochiq kalit), lekin qutini faqat egasining maxfiy kaliti ochadi.
:::

:::question
prompt: Asimmetrik (ochiq kalitli) shifrlashda siz do‘stingizning **ochiq kaliti** bilan shifrlagan xabarni kim ocha oladi?
options:
  - Faqat do‘stingizning o‘zidagi mos **maxfiy kalit** egasi
  - Ochiq kalit nusxasiga ega bo‘lgan istalgan begona odam
  - Terminalda `base64 -d` buyrug‘ini biladigan har qanday foydalanuvchi
  - Hech kim, hatto do‘stingizning o‘zi ham uni qayta ocha olmaydi
answer: Faqat do‘stingizning o‘zidagi mos **maxfiy kalit** egasi
explanation: Ochiq kalit faqat qulflash (shifrlash) uchun xizmat qiladi, u bilan qayta ochib bo‘lmaydi; Base64 esa shifrlash emas. Ochiq kalit bilan qulflangan xabarni faqat unga juft bo‘lgan maxfiy kalit egasi ocha oladi.
:::

## Vazifa 7: Kichik ish: Chatda qoldirilgan kodlangan xabarni tekshirish

Tasavvur qiling, maktab dasturlash klubi loyihasining sozlama faylida kimdir `eXVydAo=` degan qatorni «shifrlangan maxfiy so‘z» deb yozib qoldirgan. Siz xavfsizlik tekshiruvi o‘tkazyapsiz.

Qator oxiridagi `=` belgisiga va faqat lotin harflaridan iborat tuzilishiga qarab, siz darhol bu [[shifrlash]] emas, balki [[base64]] kodlash ekanini sezasiz. Keling, buni terminalda amalda isbotlaymiz: `eXVydAo=` matnini `sirli.txt` fayliga saqlang va `base64 -d sirli.txt` bilan hech qanday kalitsiz ochib ko‘ring.

Ekranda `yurt` so‘zi darhol ko‘ringach, dalil aniq bo‘ladi: bu matn umuman himoyalanmagan edi. Agar siz xuddi shunday holatga haqiqiy o‘quv loyihasida duch kelsangiz, avval fosh bo‘lgan parol yoki kalitni yangisiga almashtiring, keyin uni kod faylidan chiqarib xavfsiz muhit sozlamalariga o‘tkazing va uzatishda faqat zamonaviy shifrlash qo‘llang.

::steps
- title: 1. Belgilarga qarab turini toping
  body: "Faqat `A–Z`, `a–z`, `0–9` va oxiridagi `=` belgisi — Base64 kodlashning aniq alomati."
- title: 2. Faylga yozib dekodlang
  body: "`echo eXVydAo= > sirli.txt` va `base64 -d sirli.txt` bilan kalitsiz ochib ko‘ring."
- title: 3. Xavfsizlik xulosasini bering
  body: Agar sir kalitsiz ochilsa, u himoyalanmagan — parolni almashtirib haqiqiy shifrlash ishlatish kerak.
::end

:::simpler
Oxiri `=` bilan tugagan g‘alati harflarni «shifr» deb o‘ylamang — terminalda `base64 -d` bilan sinab ko‘rsangiz, asl matn bir soniyada ochiladi.
:::

:::terminal-task
instruction: Terminalda `echo eXVydAo= > sirli.txt` yozing, so‘ng `base64 -d sirli.txt` buyrug‘i bilan uning ichidagi asl so‘zni oching.
matchCommand: ^base64\s+(?:-d|--decode)\s+['"]?sirli\.txt['"]?$
checkFile: ~/sirli.txt
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda kriptografiyaning eng muhim chegarasini chizib oldingiz: **[[kodlash]]** (`base64`, `xxd -p` hex) ma'lumotni qulay uzatish uchun xizmat qiladi va maxfiy kalitsiz hamma ochadi; **[[shifrlash]]** esa sirni begonalardan yashirish uchun maxfiy [[kalit]] talab qiladi.

Tarixiy Sezar shifri (`tr`) g‘oyani tushunish uchun foydali, ammo real himoyaga yaramaydi. Zamonaviy internet ([[https]]) esa asimmetrik (ochiq + maxfiy kalit) va simmetrik (tez umumiy kalit) shifrlashni birgalikda qo‘llab ma'lumotlaringizni himoya qiladi.

Amaliyotda tezkor tekshiruv ro‘yxati:
- Oxiri `=` bilan tugagan lotincha satr ko‘rsangiz, uni `base64 -d` bilan, faqat `0–9` va `a–f` harflaridan iborat juft qatorni esa `xxd -r -p` bilan tekshiring.
- Parol, API kalit yoki shaxsiy xabarni hech qachon Base64 yoki Hex bilan «yashirdim» deb o‘ylamang.
- Haqiqiy maxfiylik kerak bo‘lganda o‘zingiz shifr ixtiro qilmay, faqat sinovdan o‘tgan standart shifrlashdan (AES, HTTPS/TLS) foydalaning.

Keyingi darsda uchinchi muhim tushuncha — bir tomonlama **[[xesh]]** (SHA-256) bilan tanishasiz.

::diagram tree
id: kripto-xulosa
title: Ma'lumotni o‘zgartirish turlari
description: Har bir usulning o‘z aniq vazifasi bor — ularni hech qachon aralashtirmang.
children:
  - id: kodlash-guruh
    title: Kodlash (Base64, Hex)
    description: Kalit yo‘q, hamma ochadi. Faqat format va qulay uzatish uchun (base64, xxd -p).
  - id: tarixiy-shifr
    title: Tarixiy shifr (Sezar, ROT13)
    description: O‘rganish va CTF mashqlari uchun; 25 ta variant bo‘lgani uchun himoyaga yaramaydi.
  - id: zamonaviy-shifr
    title: Zamonaviy shifrlash (AES, HTTPS)
    description: Simmetrik va asimmetrik kuchli algoritmlar — haqiqiy sir va aloqa himoyasi uchun.
::end

:::simpler
Base64 va Hex — qulfsiz konvert. Sezar — o‘yinchoq qulf. Zamonaviy simmetrik va asimmetrik shifrlash — haqiqiy temir seyf.
:::

:::question
prompt: Quyidagi vaziyatlardan qaysi birida **kodlash (Base64)** o‘rniga albatta **zamonaviy shifrlash** ishlatilishi SHART?
options:
  - Kichik piktogramma rasmini HTML sahifa matni ichida ko‘rsatishda
  - Ochiq o‘quv misolida baytlarni hex ko‘rinishda ekranga chiqarishda
  - Barcha foydalanuvchilarga ochiq bo‘lgan darslik nomini ko‘rsatishda
  - Foydalanuvchi paroli va karta ma'lumotlarini serverga yuborishda
answer: Foydalanuvchi paroli va karta ma'lumotlarini serverga yuborishda
explanation: Ochiq rasmni HTML ga joylash, ochiq baytlarni ko‘rsatish yoki darslik nomi sir emas — bunda kodlash yetarli. Parol va karta ma'lumotlari esa maxfiy bo‘lgani uchun ularni begonalardan yashirishda faqat zamonaviy shifrlash (HTTPS/TLS) ishlatilishi shart.
:::
