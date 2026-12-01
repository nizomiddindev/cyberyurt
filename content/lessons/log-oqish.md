---
id: log-oqish
title: Log o‘qish
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: mudofaa-asoslari
moduleTitle: Mudofaa asoslari
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - terminal-bilan-tanishuv
  - soc-nima
hasTerminal: true
---

## Senariy

Ertalab maktab kutubxonasi sayti sekinlashib qoldi va navbatchi tahlilchi server jurnalini tekshirdi:

::scene monitor
title: Kutubxona serveri
time: "08:05"
metric: Xato kirish yozuvlari (1 soatda)
from: 2
to: 180
alert: "Ogohlantirish: 192.0.2.55 manzilidan 180 ta XATO yozuvi"
action: Tahlilchi log faylini grep bilan filtrladi
result: Hujum manzili 1 daqiqada topildi.
::end

Haqiqiy server jurnallarida minglab va millionlab qator bo‘ladi — ularni ko‘z bilan birma-bir o‘qib chiqish imkonsiz. Bu darsda brauzer terminalidagi `echo`, `cat`, `grep`, `head`, `tail`, `wc`, `cut`, `sort` va `uniq` buyruqlari yordamida [[log]] fayllaridan xavfli izlarni bir necha soniyada topishni amalda mashq qilasiz.

## Vazifa 1: Log qatori nimadan iborat?

Server, marshrutizator yoki ilovada sodir bo‘lgan har bir muhim hodisa — kim kirdi, qaysi sahifa ochildi, qaysi parol noto‘g‘ri terildi — alohida matn qatori sifatida [[log]] fayliga yozib boriladi. Log fayli tizimning «qora qutisi»dir: hujum sodir bo‘lganda aynan shu yozuvlar haqiqatni ochib beradi.

Format tizimga qarab biroz farq qilishi mumkin, lekin deyarli har bir log qatorida uchta asosiy ma'lumot bo‘ladi: **[[vaqt-belgisi]]** (voqea qachon bo‘ldi), **holat yoki amal** (nima bo‘ldi, masalan `OK` yoki `XATO`) va **manba** (kimdan keldi, ko‘pincha [[ip-manzil]] yoki foydalanuvchi nomi). Masalan, `08:02 XATO 192.0.2.55` qatori soat 08:02 da `192.0.2.55` manzilidan noto‘g‘ri kirish urinishi bo‘lganini bildiradi.

Yangi o‘rganuvchilar ba'zan «log faylida foydalanuvchilarning asl parollari ham saqlanadi» deb xato o‘ylashadi. Xavfsiz tizimda parollar **hech qachon** logga ochiq yozilmaydi — faqat urinish muvaffaqiyatli (`OK`) yoki muvaffaqiyatsiz (`XATO`) bo‘lgani qayd etiladi. Aks holda log faylini o‘qigan har bir xodim boshqalarning parolini ko‘rib qolgan bo‘lar edi. [[soc]] tahlilchilari vaqt ketma-ketligi va takrorlanuvchi IP manzillarga qarab hujum izini topishadi.

::diagram flow
- Vaqt belgisi (08:02)
- Voqea holati (XATO)
- Manba IP manzili (192.0.2.55)
- Tahlilchi xulosasi
::end

:::simpler
Log qatori qorovul daftaridagi bitta yozuvga o‘xshaydi. Unda uchta aniq savolga javob bor: qachon bo‘ldi, nima bo‘ldi va qaysi manzildan keldi.
:::

:::question
prompt: "08:02 XATO 192.0.2.55 log qatorida 192.0.2.55 qismi nimani bildiradi?"
options:
  - Foydalanuvchining maxfiy parolini
  - So‘rov kelgan IP manzilni
  - Serverdagi fayl hajmini baytlarda
  - Kutubxonadagi kitoblar sonini
answer: So‘rov kelgan IP manzilni
explanation: Xavfsiz log fayllariga parollar yozilmaydi va bu yozuv fayl hajmi yoki kitoblar sonini ko‘rsatmaydi. Nuqtalar bilan ajratilgan to‘rt son so‘rov yuborgan qurilmaning IP manzilidir.
:::

## Vazifa 2: Namuna log faylini yaratish

Amaliy mashq qilish uchun o‘ng tomondagi [[terminal|terminalda]] kichik `kirish.log` jurnalini o‘zimiz yaratamiz. Buning uchun `echo` buyrug‘i va ikkita [[yonaltirish]] belgisidan foydalanamiz: bitta `>` belgisi yangi fayl yaratib birinchi qatorni yozadi (agar fayl avval bo‘lsa, ichini tozalab ustidan yozadi), ikkita `>>` belgisi esa mavjud faylning oxiriga eski qatorlarni saqlagan holda yangi qator qo‘shadi.

Masalan, `echo "08:01 OK 192.0.2.10" > kirish.log` birinchi qatorni yozadi, so‘ng `>>` bilan qolgan qatorlarni qo‘shamiz va `cat kirish.log` bilan hammasini tekshiramiz.

Yangi o‘rganuvchilar bu yerda eng ko‘p qiladigan xato — ikkinchi va uchinchi qatorlarni qo‘shayotganda `>>` o‘rniga adashib bitta `>` yozib qo‘yishdir. Shunday bo‘lsa, oldingi qatorlar o‘chib ketadi va faylda faqat eng oxirgi bitta qator qoladi. Har safar qo‘shib yozgach `cat` bilan tekshirish bu xatoni darhol ko‘rsatadi.

Quyidagi buyruqlar qanday ishlashini kuzating:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "08:01 OK 192.0.2.10" > kirish.log
    note: birinchi qator bilan yangi fayl yaratildi
  - cmd: echo "08:02 XATO 192.0.2.55" >> kirish.log
    note: fayl oxiriga ikkinchi qator qo‘shildi
  - cmd: echo "08:03 XATO 192.0.2.55" >> kirish.log
    note: uchinchi qator ham qo‘shildi
  - cmd: cat kirish.log
    out: |-
      08:01 OK 192.0.2.10
      08:02 XATO 192.0.2.55
      08:03 XATO 192.0.2.55
    note: fayl ichidagi barcha qatorlar ko‘rindi
::end

:::simpler
`echo "matn" > kirish.log` — yangi daftar ochib birinchi qatorni yozish. `>>` esa oldingi yozuvlarni o‘chirmasdan pastidan yangi qator qo‘shish.
:::

:::terminal-task
instruction: Terminalda `echo "08:01 OK 192.0.2.10" > kirish.log` buyrug‘ini bajaring, so‘ng `echo "08:02 XATO 192.0.2.55" >> kirish.log` va `echo "08:03 XATO 192.0.2.55" >> kirish.log` bilan yana qatorlar qo‘shing.
checkFile: ~/kirish.log
:::

## Vazifa 3: grep bilan xato qatorlarni filtrlash

Haqiqiy kutubxona yoki bank serverining log faylida 50 000 ta qator bo‘lishi mumkin. Ulardan 49 800 tasi oddiy `OK` kirishlar, faqat 200 tasi esa hujumga oid `XATO` yozuvlari bo‘ladi. Keraksiz shovqinni chetga surib, faqat ma'lum so‘z bor qatorlarni ajratish [[filtr|filtrlash]] deyiladi va buning asosiy vositasi `grep` [[buyruq|buyrug‘idir]].

`grep XATO kirish.log` buyrug‘i faylni qatorma-qator o‘qiydi va ichida `XATO` uchragan qatorlarnigina ekranga chiqaradi. Agar sizga qatorlarning o‘zi emas, ularning soni kerak bo‘lsa, `-c` (count) bayrog‘i qo‘shiladi: `grep -c XATO kirish.log`.

Yangi boshlovchilar ko‘pincha bitta xato qilishadi: logda `XATO` katta harflar bilan yozilgan bo‘lsa-da, `grep xato kirish.log` deb kichik harfda qidirishadi va hech narsa topilmaydi. Chunki `grep` standart holatda katta-kichik harflarni farqlaydi. Agar katta-kichik harfni farqlamasdan qidirmoqchi bo‘lsangiz, `-i` (ignore case) bayrog‘ini qo‘shing: `grep -i xato kirish.log`.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep XATO kirish.log
    out: |-
      08:02 XATO 192.0.2.55
      08:03 XATO 192.0.2.55
    note: faqat XATO yozuvi bor qatorlar ajraldi
  - cmd: grep -c XATO kirish.log
    out: "2"
    note: xato qatorlar soni darhol chiqdi
::end

:::simpler
`grep` buyrug‘i qalin daftar ichidan faqat kerakli so‘z yozilgan qatorlarni ajratib ko‘rsatadigan aqlli lupaga o‘xshaydi.
:::

:::terminal-task
instruction: Terminalda `grep XATO kirish.log` buyrug‘ini bajarib, xato kirish qatorlarini ajratib oling.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?[Xx][Aa][Tt][Oo]['"]?\s+['"]?kirish\.log['"]?$
:::

## Vazifa 4: Quvur bilan qatorlarni sanash

Linux terminalining eng katta kuchi shundaki, kichik buyruqlarni bir-biriga ulab kuchli zanjir yasash mumkin. Bir buyruqning natijasini ekranga chiqarmasdan, to‘g‘ridan-to‘g‘ri keyingi buyruqqa uzatish [[quvur]] (`|`) deyiladi.

Masalan, `grep XATO kirish.log | wc -l` buyrug‘i ikki qadamda ishlaydi: avval `grep` barcha `XATO` qatorlarini ajratadi, keyin `|` belgisi o‘sha qatorlarni `wc -l` (word count — lines) buyrug‘iga uzatadi va u necha qator kelganini sanab chiqaradi. Nima uchun `grep -c` turib `wc -l` ham kerak? Chunki quvur zanjirida oldin bir nechta filtr qo‘llashingiz mumkin — masalan, avval `XATO` ni ajratib, keyin aniq bir IP ni ajratib, eng oxirida `wc -l` bilan sanaysiz.

Shuningdek, juda katta log fayllarini `cat` bilan ekranga to‘kib yubormaslik kerak. Boshidagi qatorlarni ko‘rish uchun `head`, eng so‘nggi yangi yozuvlarni ko‘rish uchun esa `tail` ishlatiladi. Asosiy himoya odati: `grep` va `wc` faylni hech qachon o‘zgartirmaydi — ular faqat o‘qiydi, shuning uchun dalillarni buzish xavfi yo‘q.

::steps
- title: 1. Qatorlarni ajratish
  body: "`grep XATO kirish.log` faqat xato kirish qatorlarini topib chiqaradi."
- title: 2. Quvur orqali uzatish
  body: "`|` belgisi natijani ekranga emas, keyingi buyruqning kirishiga uzatadi."
- title: 3. Sonini hisoblash
  body: "`wc -l` kelgan qatorlarni sanab, jami xato urinishlar sonini ko‘rsatadi."
::end

:::simpler
`|` belgisi ikkita buyruqni zanjir kabi ulaydi: birinchisi kerakli qatorlarni saralaydi, ikkinchisi (`wc -l`) nechta chiqqanini sanaydi.
:::

:::question
prompt: "`grep XATO kirish.log | wc -l` buyrug‘i ekranga nimani chiqaradi?"
options:
  - Fayldagi barcha OK qatorlarini butunlay o‘chirib tashlaydi
  - Faqat eng oxirgi qatordagi IP manzilni ko‘rsatadi
  - XATO so‘zi bor qatorlar sonini chiqaradi
  - Yangi bo‘sh log fayli yaratadi
answer: XATO so‘zi bor qatorlar sonini chiqaradi
explanation: "`grep` va `wc` faylni o‘zgartirmaydi va yangi fayl yaratmaydi, `wc -l` esa IP manzilni emas, faqat quvurdan kelgan qatorlar sonini hisoblaydi."
:::

## Vazifa 5: Qator raqamlari, `head`, `tail` va teskari filtr (`grep -v`)

Insident hisobotini yozayotganda tahlilchi ko‘pincha «hujum aynan nechanchi qatordan boshlandi?» degan aniq ma'lumotni ko‘rsatishi kerak bo‘ladi. Buning uchun `grep -n` (line number) bayrog‘i ishlatiladi — u har bir topilgan qatorning oldiga uning fayldagi aniq tartib raqamini qo‘yib beradi (`2:08:02 XATO 192.0.2.55`).

Ba'zan esa sizga biror so‘z **bor** qatorlar emas, aksincha oddiy shovqin (`OK`) **yo‘q** qatorlar kerak bo‘ladi. Buning uchun `grep -v OK kirish.log` (invert match — teskari filtr) ishlatiladi: u `OK` qatnashgan barcha qatorlarni yashirib, qolgan barcha noodatiy hodisalarni (`XATO`, `OGOH`, `BLOK`) ko‘rsatadi.

Katta faylning faqat birinchi 2 qatorini ko‘rish uchun `head -n 2 kirish.log`, eng oxirgi qatorini ko‘rish uchun esa `tail -n 1 kirish.log` ishlatiladi. Ko‘p yangi boshlovchilar 100 000 qatorli jurnalda `cat` yozib ekranini to‘ldirib qo‘yishadi — avval `head` va `tail` bilan fayl formatini ko‘rib olish ancha aqlli yondashuvdir.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: head -n 2 kirish.log
    out: |-
      08:01 OK 192.0.2.10
      08:02 XATO 192.0.2.55
    note: faylning birinchi ikki qatori ko‘rindi
  - cmd: tail -n 1 kirish.log
    out: 08:03 XATO 192.0.2.55
    note: eng oxirgi yangi yozuv chiqdi
  - cmd: grep -n XATO kirish.log
    out: |-
      2:08:02 XATO 192.0.2.55
      3:08:03 XATO 192.0.2.55
    note: -n bayrog‘i qator raqamini ko‘rsatdi
::end

:::simpler
`head` — kitobning boshini, `tail` — eng oxirgi sahifasini ochish. `grep -n` — topilgan qatorning sahifa raqamini ko‘rsatish, `grep -v` esa keraksiz qatorlarni yashirish.
:::

:::terminal-task
instruction: Terminalda `grep -n XATO kirish.log` buyrug‘ini bajarib, xato qatorlarning tartib raqamlarini ko‘ring.
matchCommand: ^grep\s+-[a-zA-Z]*n[a-zA-Z]*\s+['"]?[Xx][Aa][Tt][Oo]['"]?\s+['"]?kirish\.log['"]?$
:::

## Vazifa 6: Hujumchi IP manzilini ajratish va sanash (`cut`, `sort`, `uniq -c`)

Haqiqiy server logida o‘nlab turli IP manzillar aralashib yotadi. «Qaysi bitta IP manzil eng ko‘p xato urinish qilyapti?» degan savolga javob topish uchun SOC tahlilchilari mashhur to‘rt bosqichli quvurdan foydalanishadi: `grep` -> `cut` -> `sort` -> `uniq -c`.

Har bir qism qanday ishlashini ko‘raylik. `09:02 XATO 198.51.100.7` qatorida bo‘sh joy (`" "`) bilan ajratilgan uchta ustun bor: 1-ustun vaqt (`09:02`), 2-ustun holat (`XATO`), 3-ustun esa IP manzil (`198.51.100.7`). Demak:
1. `grep XATO server.log` — faqat xato urinishlarni qoldiradi.
2. `cut -d " " -f 3` — har bir qatordan faqat 3-ustunni (IP manzilni) kesib oladi.
3. `sort` — bir xil IP manzillarni yonma-yon tizadi.
4. `uniq -c` — har bir IP manzil necha marta takrorlanganini sanab chiqaradi.

Yangi boshlovchilar ko‘pincha `sort` ni tashlab to‘g‘ridan-to‘g‘ri `uniq -c` yozishadi. Agar bir xil IP manzil 1-qatorda va 5-qatorda alohida tursa, `uniq` ularni qo‘shib sanamaydi. Shuning uchun `sort | uniq -c` doimo juftlikda ishlatiladi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "09:01 OK 192.0.2.10" > server.log
    note: yangi server.log yaratdik
  - cmd: echo "09:02 XATO 198.51.100.7" >> server.log
    note: birinchi xato urinish qo‘shildi
  - cmd: echo "09:03 XATO 198.51.100.7" >> server.log
    note: xuddi shu IP dan ikkinchi xato qo‘shildi
  - cmd: grep XATO server.log | cut -d " " -f 3 | sort | uniq -c
    out: "2 198.51.100.7"
    note: qaysi IP necha marta xato qilgani aniq chiqdi
::end

:::simpler
Avval `grep` bilan xatolarni ajratasiz, `cut` bilan faqat IP ustunini kesasiz, `sort` bilan bir xillarini yonma-yon qo‘yasiz va `uniq -c` bilan har biri necha marta uchraganini sanaysiz.
:::

:::terminal-task
instruction: Avval `echo "09:01 OK 192.0.2.10" > server.log`, keyin `echo "09:02 XATO 198.51.100.7" >> server.log` va `echo "09:03 XATO 198.51.100.7" >> server.log` yozing, so‘ng `grep XATO server.log | cut -d " " -f 3 | sort | uniq -c` buyrug‘ini bajaring.
matchCommand: (?:^|\|\s*)uniq(?:\s+-[cdui]+)?(?:\s+\S+)?$
checkFile: ~/server.log
:::

## Vazifa 7: Kichik ish: Tungi hujum dalilini alohida hisobotga ajratish

Tasavvur qiling, kutubxona serverining tungi jurnalida (`tungi.log`) bir nechta yozuv bor: halol foydalanuvchi (`192.0.2.11`) muvaffaqiyatli kirgan, lekin begona `203.0.113.9` manzili ketma-ket `XATO` kirishlar qilgan.

Sizning vazifangiz — tahlilchi sifatida `tungi.log` faylini tayyorlab, undan faqat hujumga tegishli `XATO` qatorlarini ajratib olish va dalil sifatida `hisobot.txt` fayliga saqlashdir. Bunda asl `tungi.log` fayli o‘zgarmasdan butun qoladi (dalilni buzmaslik qoidasi), `hisobot.txt` da esa 2-daraja tahlilchi uchun toza xato qatorlar tayyor bo‘ladi.

Buning uchun `grep XATO tungi.log > hisobot.txt` buyrug‘ini ishlatamiz: `grep` kerakli qatorlarni filtrlaydi, `>` esa ularni yangi `hisobot.txt` fayliga yozib qo‘yadi. Oxirida `cat hisobot.txt` bilan hisobotingiz to‘g‘ri saqlanganini va `cat tungi.log` orqali asl jurnal o‘zgarmaganini tekshiring. Haqiqiy tergovda ham dalilni ko‘chirishda asl faylni saqlab qolish juda muhim.

::steps
- title: 1. Tungi logni tayyorlash
  body: "`echo` va `>` / `>>` orqali `tungi.log` ichiga uchta yozuv kiriting."
- title: 2. Dalilni filtrlash va saqlash
  body: "`grep XATO tungi.log > hisobot.txt` bilan faqat xato urinishlarni alohida hisobot fayliga yozing."
- title: 3. Hisobotni tekshirish
  body: "`cat hisobot.txt` bilan asl `tungi.log` ni buzmagan holda faqat shubhali qatorlar saqlanganini tasdiqlang."
::end

:::simpler
Asl jurnal daftarini yirtib olmang — undan faqat shubhali satrlarni `grep ... > hisobot.txt` orqali alohida hisobot varag‘iga ko‘chirib oling.
:::

:::terminal-task
instruction: Avval `echo "02:01 XATO 203.0.113.9" > tungi.log`, `echo "02:02 OK 192.0.2.11" >> tungi.log` va `echo "02:03 XATO 203.0.113.9" >> tungi.log` yozing, so‘ng `grep XATO tungi.log > hisobot.txt` bilan dalilni saqlang.
matchCommand: ^grep\s+.*XATO.*tungi\.log
checkFile: ~/hisobot.txt
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz haqiqiy [[soc]] tahlilchisining kundalik qurollarini amalda ishlatib ko‘rdingiz. Server [[log]] faylidagi har bir qator vaqt belgisi, holat va manba IP manzilidan iborat. Minglab qator ichidan muammoni ko‘z bilan izlash o‘rniga terminal buyruqlari bir necha soniyada aniq javob beradi.

Esda tuting: tahlil paytida asl log faylini hech qachon o‘zgartirmang yoki o‘chirmang — `grep`, `head`, `tail`, `cut`, `sort`, `uniq` va `wc` faqat o‘qiydi va kerak bo‘lsa natijani `>` bilan alohida hisobot fayliga yozadi.

Log tahlilida amaliy ketma-ketlik:
- Avval `head -n 5` yoki `tail -n 5` bilan fayl ustunlari qaysi tartibda joylashganini ko‘rib oling.
- Keyin `grep -in` bilan xato yoki ogohlantirish qatorlarini aniq raqami bilan ajrating (`grep -v OK` esa oddiy qatorlarni chetga suradi).
- Oxirida `cut | sort | uniq -c` quvuri orqali qaysi IP manzil eng ko‘p xato urinish qilganini sanab, natijani alohida hisobotga yozing.

Keyingi modulda kriptografiya asoslarini — kodlash, shifrlash va xeshlashni o‘rganasiz.

::compare
leftTitle: Buyruq
rightTitle: Log tahlilidagi vazifasi
rows:
  - label: head / tail
    left: Faylning boshidagi yoki oxiridagi qatorlarni ko‘rish
    right: Katta jurnal formatini tez ko‘zdan kechirish
    diff: false
  - label: grep (-i, -n, -c, -v)
    left: Kerakli so‘z bor (yoki yo‘q) qatorlarni filtrlash
    right: XATO qatorlari, raqami va sonini topish
    diff: false
  - label: cut | sort | uniq -c
    left: IP ustunini ajratib, tartiblab takrorlarni sanash
    right: Eng ko‘p hujum qilgan IP manzilni aniqlash
    diff: false
::end

:::simpler
Log tahlili uch qadamda: `head`/`tail` bilan ko‘rinishini bilib oling, `grep` bilan xatolarni filtrlang, `cut | sort | uniq -c` bilan hujumchi IP ni toping.
:::

:::question
prompt: Katta `kirish.log` faylida `OK` so‘zi qatnashgan oddiy qatorlarni yashirib, faqat `OK` bo‘lmagan barcha noodatiy qatorlarni chiqarish uchun qaysi buyruq to‘g‘ri?
options:
  - grep -v OK kirish.log
  - rm OK kirish.log
  - touch OK kirish.log
  - head OK kirish.log
answer: grep -v OK kirish.log
explanation: "`rm` faylni o‘chirishga urinadi, `touch` bo‘sh fayl yaratadi, `head` esa matn filtrlamaydi. `grep -v` (invert match) ko‘rsatilgan so‘z qatnashmagan barcha qatorlarni ko‘rsatadi."
:::
