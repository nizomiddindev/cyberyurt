---
id: xesh-nima
title: Xesh nima?
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: kripto-asoslari
moduleTitle: Kriptografiya asoslari
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - kodlash-va-shifrlash
  - kuchli-parol
hasTerminal: true
---

## Senariy

Otabek matematika olimpiadasi uchun arxiv yuklab oldi, lekin uning nazorat kodi rasmiy sahifadagidan farq qildi:

::scene chat
title: Olimpiada tayyorgarlik
subtitle: 24 a'zo
time: "15:10"
messages:
  - from: Otabek
    text: Arxivni boshqa saytdan oldim, hajmi bir xil. Lekin SHA-256 kodi umuman boshqacha chiqdi!
  - from: Nodira
    text: Ehtimol mayda farqdir, baribir ochib ko‘raver?
  - from: Siz
    me: true
    text: Ochma! Xesh mos kelmasa, fayl ichida nimadir o‘zgartirilgan. Faqat rasmiy saytdan yuklab ol.
::end

Hatto fayl hajmi baytigacha bir xil ko‘rinsa ham, ichidagi bitta belgi o‘zgarsa uning raqamli barmoq izi tamoman boshqacha bo‘lib qoladi. Bu darsda xesh qanday ishlashi, ko‘chki effekti, parollarni tuz bilan saqlash, MD5 va SHA-256 farqi hamda brauzer terminalida `sha256sum` va `md5sum` buyruqlari bilan fayl butunligini tekshirishni o‘rganasiz.

## Vazifa 1: Xesh bir tomonlama raqamli izdir

[[xesh|Xesh]] (hash) — bu istalgan hajmdagi matn, parol yoki katta [[fayl]] uchun matematik formula yordamida hisoblanadigan **qat'iy uzunlikdagi** noyob raqamli barmoq izidir. Bugungi kunda eng keng tarqalgan ishonchli algoritm — [[sha256]] (Secure Hash Algorithm 256-bit). U bitta harf uchun ham, 10 gigabaytlik film uchun ham doimo aynan **64 ta hex belgisidan** iborat natija beradi.

Oldingi darsdagi [[kodlash]] va [[shifrlash|shifrlashdan]] farqli o‘laroq, xesh **bir tomonlama** ishlaydi. Kodlashni kalitsiz ochish mumkin, shifrlashni esa maxfiy [[kalit]] bilan ochish mumkin; lekin xeshni «qayta ochish» yoki «deshifrlash» degan narsa mavjud emas. Chunki xesh hisoblashda cheksiz katta ma'lumot atigi 64 belgigacha siqib aralashtiriladi va asl matn haqidagi ma'lumot qaytarib bo‘lmaydigan tarzda yo‘qoladi.

Yangi o‘rganuvchilar ko‘pincha «SHA-256 bilan shifrladim, endi qanday ochaman?» deb so‘rashadi. Bu atamalarni aralashtirish xatosidir: xeshlash — shifrlash emas, u faqat ma'lumotni **solishtirish va tasdiqlash** (parol tekshirish, fayl butunligini tekshirish) uchun yaratilgan.

::diagram flow
- Har qanday uzunlikdagi matn yoki fayl
- SHA-256 funksiyasi hisoblaydi
- Doim aynan 64 belgili hex xesh chiqadi
- Ortga asl matnga qaytarib bo‘lmaydi
::end

:::simpler
Xesh xuddi mevalardan sharbat tayyorlashga o‘xshaydi: olmadan bir stakan sharbat chiqarasiz, lekin sharbatdan qaytib butun olma yasab bo‘lmaydi.
:::

:::question
prompt: Xeshlash shifrlashdan qaysi asosiy xususiyati bilan farq qiladi?
options:
  - Xesh faqat bitta so‘zli qisqa matnlarda ishlaydi
  - Xesh bir tomonlama bo‘lib, asl matnga qaytarilmaydi
  - Xesh bir xil matn uchun har safar har xil tasodifiy natija beradi
  - Xesh hisoblash uchun har doim maxfiy parol kaliti kerak
answer: Xesh bir tomonlama bo‘lib, asl matnga qaytarilmaydi
explanation: Xesh har qanday hajmdagi faylda ishlaydi, bir xil matn uchun har doim aynan bir xil natija beradi va maxfiy kalit talab qilmaydi. Shifrlashni kalit bilan ochish mumkin, xesh esa bir tomonlama bo‘lib ortga qaytmaydi.
:::

## Vazifa 2: Bitta harf o‘zgarsa butun xesh o‘zgaradi

Yaxshi xesh funksiyasining ikkita ajoyib xossasi bor. Birinchisi — **deterministiklik**: bir xil kirish ma'lumoti uchun xesh har qaysi kompyuterda, bugun ham, o‘n yildan keyin ham aynan bir xil chiqadi. Ikkinchisi — **ko‘chki effekti (avalanche effect)**: kirish matnida atigi bitta harf, bitta vergul yoki hatto bitta bit o‘zgarsa ham, chiqadigan 64 belgili xesh butunlay, tanib bo‘lmas darajada o‘zgarib ketadi.

Masalan, `salom` va `Salom` so‘zlarida faqat birinchi harfning katta-kichikligi farq qiladi. Shunga qaramay, ularning SHA-256 qiymatlarida deyarli hech qanday o‘xshashlik qolmaydi. Bu xossa kiberxavfsizlikda beqiyos foyda beradi: agar hujumchi katta dastur faylining ichiga atigi bir necha baytlik yashirin kod qo‘shib qo‘ysa ham, rasmiy xesh bilan solishtirganda yolg‘on darhol fosh bo‘ladi.

::compare
leftTitle: salom (kichik s)
rightTitle: Salom (katta S)
rows:
  - label: Kirish matni
    left: salom
    right: Salom
    diff: true
  - label: SHA-256 boshi
    left: 038f270ca678c66f...
    right: 441f71d48aacacdc...
    diff: true
  - label: SHA-256 oxiri
    left: ...9cabf46b576cabbf
    right: ...fcd2d0440b007b46
    diff: true
  - label: Jami uzunligi
    left: 64 belgi
    right: 64 belgi
    diff: false
::end

:::simpler
Matnda bitta nuqta yoki bitta harf o‘zgarsa ham butun xesh butunlay boshqa belgilar qatoriga aylanadi. Shuning uchun hatto ko‘z ilg‘amas yashirin o‘zgarishni bir soniyada payqash mumkin.
:::

:::question
prompt: Katta hujjatda atigi bitta vergul o‘zgartirilsa, uning SHA-256 xeshi qanday o‘zgaradi?
options:
  - Xeshning faqat eng oxirgi bitta belgisi o‘zgaradi
  - Hujjat katta bo‘lgani uchun xesh umuman o‘zgarmaydi
  - Butun 64 belgili xesh tamoman boshqacha bo‘ladi
  - Xesh uzunligi 64 belgidan 65 belgiga uzayadi
answer: Butun 64 belgili xesh tamoman boshqacha bo‘ladi
explanation: SHA-256 uzunligi doim 64 belgi bo‘lib qoladi. Ko‘chki effekti tufayli hatto bitta vergul o‘zgarishi bitta belgini emas, deyarli butun xeshni tubdan o‘zgartirib yuboradi.
:::

## Vazifa 3: Saytlar parolingizni qanday saqlaydi?

Xavfsiz [[server]] sizning [[parol|parolingizni]] hech qachon ochiq matn ko‘rinishida saqlamaydi. Aks holda [[malumotlar-sizishi]] yuz bersa, bazani olgan hujumchi barcha foydalanuvchilarning parolini darhol o‘qib olgan bo‘lar edi.

Buning o‘rniga server parolingizning xeshini saqlaydi. Ammo faqat oddiy `SHA-256(parol)` ham yetarli emas. Nega? Chunki agar ikkita o‘quvchi bir xil `maktab2026` parolini qo‘ysa, ularning xeshi bir xil chiqadi; hujumchi esa oldindan millionlab mashhur parollarning xesh jadvalini (rainbow table) tayyorlab, bir soniyada mosligini topib oladi.

Shuning uchun zamonaviy saytlar har bir foydalanuvchi uchun alohida tasodifiy belgilar — **[[tuz]] (salt)** yaratadi, uni parolga qo‘shadi va ataylab sekin ishlaydigan maxsus parol xeshlash algoritmi (masalan, bcrypt yoki Argon2) orqali saqlaydi. Kirish paytida server siz kiritgan parolga o‘sha tuzni qo‘shib qayta xeshlaydi va bazadagi qiymat bilan solishtiradi. Agar biror sayt «Parolni unutdim» deganda sizga eski parolingizni pochtaga yuborib bersa — bu sayt parollarni xeshlamay ochiq saqlayotganining xavfli belgisidir.

::steps
- title: 1. Ro‘yxatdan o‘tish
  body: Parolingizga aynan siz uchun yaratilgan noyob tasodifiy tuz qo‘shiladi va maxsus parol xeshi hisoblanadi.
- title: 2. Bazaga yozish
  body: Server asl parolingizni o‘chirib, bazada faqat tuz va xeshni saqlab qo‘yadi.
- title: 3. Hisobga kirish
  body: Siz parol yozganingizda server unga bazadagi o‘sha tuzni qo‘shib yana xeshlaydi.
- title: 4. Solishtirish
  body: Yangi xesh bazadagi xesh bilan aniq mos kelsa, kirishga ruxsat beriladi.
::end

:::simpler
Xavfsiz sayt sizning asl parolingizni o‘zi ham bilmaydi. U har bir parolga noyob «tuz» sepib raqamli barmoq izini saqlaydi va har kirganingizda izlar mosligini tekshiradi.
:::

:::question
prompt: Xavfsiz sayt ma'lumotlar bazasida sizning parolingiz qaysi ko‘rinishda saqlanishi kerak?
options:
  - Ochiq matn holida, texnik yordam xodimlari ko‘rib yordam berishi uchun
  - Faqat Base64 bilan kodlab, kalitsiz saqlangan holda
  - Tuzsiz oddiy MD5 xeshi ko‘rinishida
  - Har bir foydalanuvchi uchun noyob tuzli xesh holida
answer: Har bir foydalanuvchi uchun noyob tuzli xesh holida
explanation: Ochiq matn va Base64 ma'lumot sizishida bir soniyada o‘qiladi, tuzsiz MD5 esa oldindan tayyorlangan jadvallar va tezkor brute-force orqali oson topiladi. Noyob tuz qo‘shilgan zamonaviy parol xeshi eng xavfsiz usuldir.
:::

## Vazifa 4: Yuklab olingan fayl butunligini tekshirish

Xeshning ikkinchi ulkan qo‘llanilish sohasi — fayllarning **[[butunlik|butunligini]] (integrity)** tekshirishdir. Masalan, siz Linux tizimi, dasturlash muhiti yoki olimpiada masalalari arxivini yuklab olayotganingizda, rasmiy sayt yuklab olish tugmasi yonida o‘sha faylning rasmiy SHA-256 xeshini yozib qo‘yadi.

Fayl kompyuteringizga tushgach, siz o‘zingiz uning SHA-256 xeshini hisoblab rasmiy qiymat bilan solishtirasiz. Agar barcha 64 ta belgi aynan mos kelsa, fayl yo‘lda tarmoq xatosi tufayli ham buzilmagan va birorta hujumchi uning ichiga [[zararli-dastur]] ham qo‘shmaganiga ishonch hosil qilasiz.

Agar hatto bitta belgi farq qilsa — faylni ochmang. Bu holat yo yuklab olish chala qolganini, yo fayl qasddan almashtirilganini bildiradi. Uni darhol o‘chirib, faqat rasmiy `https://` sahifadan qayta yuklab oling.

::scene monitor
title: Olimpiada fayl nazorati
time: "15:12"
metric: Xeshi mos kelmagan fayllar
from: 0
to: 3
alert: "Ogohlantirish: masalalar.zip faylining SHA-256 xeshi o‘zgargan"
action: Soxta nusxa o‘chirildi va rasmiy arxiv qayta yuklandi
result: Barcha fayllar rasmiy xesh bilan to‘liq mos keldi.
::end

:::simpler
Rasmiy saytdagi SHA-256 xesh xat ustidagi mum muhriga o‘xshaydi. Yuklab olgan faylingizning muhri saytdagiga mos kelmasa, xat yo‘lda ochib o‘zgartirilgan — uni ishlatmang.
:::

:::question
prompt: Yuklab olgan arxivning SHA-256 xeshi rasmiy saytdagi xesh bilan mos kelmasa nima qilasiz?
options:
  - Faylni ochmay o‘chirib, rasmiy saytdan qayta yuklab tekshirasiz
  - Faylni baribir ochib, ichida nima borligini sinab ko‘rasiz
  - Fayl nomini o‘zgartirib, boshqa xavfsiz papkaga ko‘chirasiz
  - Xeshning oxirgi harflarini qo‘lda tuzatib saqlab qo‘yasiz
answer: Faylni ochmay o‘chirib, rasmiy saytdan qayta yuklab tekshirasiz
explanation: Xeshi mos kelmagan faylni ochish xavfli bo‘lishi mumkin, fayl nomini o‘zgartirish uning baytlarini tuzatmaydi, xeshni qo‘lda tahrirlash esa o‘zini aldashdir. To‘g‘ri yo‘l — faylni o‘chirib rasmiy manbadan qayta olishdir.
:::

## Vazifa 5: Terminalda `sha256sum` bilan xesh hisoblash

Endi nazariyani o‘ng tomondagi [[terminal|terminalda]] o‘z ko‘zingiz bilan sinab ko‘ring. Linuxda faylning SHA-256 xeshini hisoblaydigan buyruq — `sha256sum`. U ekranga 64 belgili xeshni va yonida fayl nomini chiqaradi.

Keling, `hujjat.txt` nomli fayl yaratib, uning xeshini hisoblaymiz: `echo "asl hujjat" > hujjat.txt` va `sha256sum hujjat.txt`. E'tibor bering: `echo` buyrug‘i matn oxiriga ko‘rinmas yangi qator (`\n`) belgisini qo‘shadi. Shuning uchun `echo "salom"` ning xeshi yangi qatorsiz `salom` xeshidan farq qiladi — xesh funksiyasi hatto ko‘zga ko‘rinmaydigan bitta bo‘sh joy yoki yangi qatorni ham sezadi.

Yangi o‘rganuvchilar ko‘pincha bitta xato qilishadi: terminalda xeshni tekshirganda faqat boshidagi 4 ta harfga qarab «mos keldi» deb qo‘yishadi. Yaxshi odat — kamida boshi, o‘rtasi va oxirini (yoki buyruq orqali to‘liq 64 belgini) solishtirishdir.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "asl hujjat" > hujjat.txt
    note: asl hujjat faylini yaratdik
  - cmd: sha256sum hujjat.txt
    out: 948cb777fedb8b23712c87f2ec96557f56522afeb565895a72671705294fa946  hujjat.txt
    note: 64 belgili SHA-256 xesh chiqdi
::end

:::simpler
`sha256sum fayl.txt` buyrug‘i bir soniyada faylning raqamli barmoq izini hisoblab chiqaradi. Hatto bitta ko‘rinmas bo‘sh joy o‘zgarsa ham bu 64 belgi butunlay almashadi.
:::

:::terminal-task
instruction: Terminalda `echo "asl hujjat" > hujjat.txt` deb fayl yarating, so‘ng `sha256sum hujjat.txt` buyrug‘i bilan uning SHA-256 xeshini hisoblang.
matchCommand: ^sha256sum\s+['"]?hujjat\.txt['"]?$
checkFile: ~/hujjat.txt
:::

## Vazifa 6: Eski MD5 va zamonaviy SHA-256 farqi

Terminalda `sha256sum` dan tashqari `md5sum` buyrug‘i ham bor. MD5 — eski xesh algoritmi bo‘lib, u 64 emas, atigi **32 ta hex belgisidan** (128 bit) iborat xesh chiqaradi. Nega u hanuz ba'zi dasturlarda va CTF masalalarida uchraydi, lekin xavfsizlik uchun tavsiya etilmaydi?

Muammo **kolliziya (to‘qnashuv)** deb ataladi. Xavfsiz xesh algoritmida ikkita har xil fayl uchun aynan bir xil xesh topish deyarli imkonsiz bo‘lishi kerak. Biroq MD5 da zaiflik topilgan: bugungi oddiy kompyuterlar bir necha soniyada ikkita har xil fayl — biri zararsiz, ikkinchisi zararli — uchun **aynan bir xil MD5 xesh** yasay oladi.

Shuning uchun MD5 dan faqat tasodifiy fayl uzilishini tekshirish yoki eski tizimlar bilan ishlashda foydalaniladi; kiberxavfsizlikda (raqamli imzo, parollar, hujumchidan himoyalangan fayl butunligi) esa **MD5 o‘rniga SHA-256** (parollar uchun esa tuzli sekin algoritmlar) ishlatiladi. Keling, terminalda `md5sum` va `sha256sum` natijalarining uzunligini solishtirib ko‘ring:

::compare
leftTitle: MD5 (md5sum)
rightTitle: SHA-256 (sha256sum)
rows:
  - label: Xesh uzunligi
    left: 32 ta hex belgi (128 bit)
    right: 64 ta hex belgi (256 bit)
    diff: true
  - label: Kolliziya xavfi
    left: Buzilgan — soxta juftlik yasash mumkin
    right: Xavfsiz — zamonaviy standart
    diff: true
  - label: Kiberxavfsizlikda
    left: Xavfsizlik tekshiruvi uchun ishlatmang
    right: Fayl butunligi va imzolarda tavsiya etiladi
    diff: true
::end

:::simpler
MD5 — eskirgan kichik muhr, uning nusxasini yasab aldash mumkin. SHA-256 — zamonaviy ikki barobar uzun va mustahkam muhr.
:::

:::terminal-task
instruction: Terminalda `md5sum hujjat.txt` buyrug‘ini ishga tushirib, 32 belgili MD5 xeshini oldingi 64 belgili SHA-256 xeshi bilan solishtiring.
matchCommand: ^md5sum\s+['"]?hujjat\.txt['"]?$
checkFile: ~/hujjat.txt
:::

## Vazifa 7: Kichik ish: O‘zgartirilgan soxta faylni `sha256sum` bilan fosh qilish

Tasavvur qiling, olimpiada rasmiy sahifasida `hujjat.txt` faylining to‘g‘ri SHA-256 xeshi `948cb777fedb8b23712c87f2ec96557f56522afeb565895a72671705294fa946` deb e'lon qilingan. Kimdir chatga xuddi shunga o‘xshash fayl yubordi, lekin oxiriga bitta undov belgisi (`"asl hujjat!"`) qo‘shib o‘zgartirgan.

Keling, buni terminalda tekshiramiz. `echo "asl hujjat!" > soxta.txt` buyrug‘i bilan o‘zgartirilgan nusxani yarating, so‘ng `sha256sum hujjat.txt soxta.txt` buyrug‘i bilan ikkala faylning xeshini bir vaqtda chiqarib solishtiring.

Natijaga e'tibor bering: atigi bitta `!` belgisi qo‘shilgani uchun `hujjat.txt` `948cb777...` bilan, `soxta.txt` esa tamoman boshqa `873465bf...` bilan boshlanadi. Shu birgina buyruq bilan siz rasmiy faylni soxtasidan aniq ajratib oldingiz. Haqiqiy hayotda dastur yoki arxiv yuklab olganingizda ham xuddi shunday `sha256sum` natijasini rasmiy sahifadagi qiymat bilan solishtirasiz — bitta belgi farq qilsa ham, faylni ochmasdan o‘chirasiz.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "asl hujjat!" > soxta.txt
    note: bitta undov belgisi qo‘shilgan nusxa yaratdik
  - cmd: sha256sum hujjat.txt soxta.txt
    out: |-
      948cb777fedb8b23712c87f2ec96557f56522afeb565895a72671705294fa946  hujjat.txt
      873465bffa629c45d9407b7e2344e9bc1afb1b97f63f41581448d4feb57d58c5  soxta.txt
    note: atigi bitta belgi butun xeshni tubdan o‘zgartirdi
::end

:::simpler
`sha256sum fayl1 fayl2` ikkita faylning barmoq izini ustma-ust chiqarib beradi. Birorta belgi mos kelmasa, fayllar bir xil emas.
:::

:::terminal-task
instruction: Terminalda `echo "asl hujjat!" > soxta.txt` yarating, so‘ng `sha256sum hujjat.txt soxta.txt` buyrug‘i bilan ikkala xeshni solishtiring.
matchCommand: ^sha256sum\s+['"]?hujjat\.txt['"]?\s+['"]?soxta\.txt['"]?$
checkFile: ~/soxta.txt
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz kriptografiyaning uchta ustunini aniq farqlay olasiz: **[[kodlash]]** — qulay uzatish uchun (kalitsiz ochiladi), **[[shifrlash]]** — sirni yashirish uchun (kalit bilan ochiladi), **[[xesh]]** esa — bir tomonlama raqamli barmoq izi (ortga qaytmaydi).

[[sha256]] xeshi ko‘chki effekti tufayli fayldagi eng kichik o‘zgarishni ham fosh qiladi va yuklab olingan fayllar [[butunlik|butunligini]] tekshirishda ishlatiladi. Parollarni saqlashda esa har bir foydalanuvchi uchun alohida [[tuz]] qo‘shilib, maxsus sekin xeshlash qo‘llaniladi. Eski MD5 xavfsizlik tekshiruviga yaramaydi.

Amaliyot uchun qisqa tekshiruv ro‘yxati:
- Muhim dastur yoki arxiv yuklab olganda uning `sha256sum` qiymatini rasmiy sahifadagi to‘liq 64 belgili xesh bilan solishtiring.
- Biror sayt «parolni unutdim» deganda eski parolingizni ochiq yuborsa, u saytda parollar xavfsiz xeshlanmayotganini biling va noyob parol ishlating.
- Kiberxavfsizlik tekshiruvlarida kolliziya xavfi sababli MD5 o‘rniga doim SHA-256 ni tanlang.

Keyingi modulda Linuxda fayllar qidirish va murakkab quvurlar tuzishni chuqur mashq qilasiz.

::diagram tree
id: uch-ustun
title: Kodlash, Shifrlash va Xesh farqi
description: Kiberxavfsizlikda eng ko‘p chalkashtiriladigan uchta tushunchani bir joyda eslab qoling.
children:
  - id: ustun-kodlash
    title: Kodlash (Base64, Hex)
    description: Ikki tomonlama, kalitsiz. Maqsad — format va qulay uzatish.
  - id: ustun-shifrlash
    title: Shifrlash (AES, HTTPS)
    description: Ikki tomonlama, maxfiy kalitli. Maqsad — maxfiylik (sirni yashirish).
  - id: ustun-xesh
    title: Xesh (SHA-256, tuzli parol)
    description: Bir tomonlama, ortga qaytmaydi. Maqsad — butunlik va parolni tekshirish.
::end

:::simpler
Kodlash — qulay o‘rash (kalitsiz). Shifrlash — qulflash (kalit bilan ochiladi). Xesh — barmoq izi (ortga qaytarib bo‘lmaydi, faqat solishtiriladi).
:::

:::question
prompt: "Quyidagi uchta vazifaga qaysi texnologiyalar TO‘G‘RI tartibda mos keladi: (1) yuklab olingan fayl o‘zgarmaganini tekshirish; (2) matnni kalitsiz tarmoq formatiga o‘tkazish; (3) shaxsiy xabarni faqat kalit egasi o‘qishi uchun yashirish?"
options:
  - (1) Base64 kodlash, (2) SHA-256 xesh, (3) Sezar shifri
  - (1) SHA-256 xesh, (2) Base64 kodlash, (3) Zamonaviy shifrlash
  - (1) MD5 xesh, (2) Zamonaviy shifrlash, (3) Base64 kodlash
  - (1) Zamonaviy shifrlash, (2) MD5 xesh, (3) Base64 kodlash
answer: (1) SHA-256 xesh, (2) Base64 kodlash, (3) Zamonaviy shifrlash
explanation: Fayl butunligini tekshirish uchun bir tomonlama SHA-256 xesh, kalitsiz format o‘zgartirish uchun Base64 kodlash, sirni kalit bilan yashirish uchun esa zamonaviy shifrlash ishlatiladi.
:::
