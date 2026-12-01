---
id: vaqt-chizigi
title: Vaqt chizig‘ini tuzish
pathId: kiber-izquvar
pathTitle: Kiber izquvar
pathOrder: 6
moduleId: tahlil
moduleTitle: Tahlil
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - quvurlar
  - windows-va-linux-loglari
  - zararli-dastur-turlari
hasTerminal: true
---

## Senariy

Payshanba kuni tushda maktab o‘quv serverida g‘alati hodisa yuz berdi: pochta serverida shubhali xat qayd etilgan, kirish jurnalida xato urinishlar chiqqan, veb-serverda esa ma'lumotlar bazasi sahifasiga begona so‘rov tushgan. Uchta turli tizim uchta alohida fayl berdi:

::scene monitor
title: Birlashtirilgan hodisalar markazi
time: "10:15"
metric: Turli manbalardan yig‘ilgan log qatorlari
from: 2
to: 60
alert: "Ogohlantirish: mail.log, auth.log va web.log da 198.51.100.8 izlari topildi"
action: Izquvar cat, sort, grep va cut bilan yagona vaqt chizig‘ini tuzdi
result: Hujumning 10:01 dan 10:09 gacha to‘liq zanjiri tiklandi.
::end

Alohida olingan bitta log fayli faqat hikoyaning bitta sahifasini ko‘rsatadi. Hujum qayerdan boshlanganini, qaysi hisob birinchi buzilganini va hujumchi keyin qayerga o‘tganini tushunish uchun barcha dalillarni yagona [[vaqt-chizigi|vaqt chizig‘iga]] (timeline) jamlash kerak. Bu darsda bir nechta log faylidan terminal buyruqlari yordamida aniq vaqt chizig‘ini qurishni amalda o‘rganasiz.

## Vazifa 1: Vaqt chizig‘i (Timeline) nima va u nega hal qiluvchi ahamiyatga ega?

[[vaqt-chizigi]] — bu pochta serveri, kirish jurnali, veb-server va foydalanuvchi kompyuteridan olingan barcha voqealarni **qat'iy vaqt ketma-ketligida** bitta jadvalga terishdir. Bitta faylda tartibsiz ko‘ringan yozuvlar vaqt bo‘yicha yonma-yon qo‘yilganda, hujumning mantiqiy zanjiri darhol ko‘zga tashlanadi.

Masalan, faqat `web.log` ga qarasangiz, soat `10:09` da kimdir ma'lumotlar bazasini ko‘chirib olganini ko‘rasiz, lekin u qayerga va qanday kirganini bilmaysiz. `mail.log` va `auth.log` ni qo‘shib vaqt chizig‘i tuzsangiz, butun hikoya ochiladi:
- `10:01` — fishing xati keldi (`mail.log`)
- `10:05` — foydalanuvchi xatdagi faylni ochdi (`mail.log`)
- `10:06` — hujumchi `admin` parolini sinab ko‘rdi (`auth.log`)
- `10:07` — hujumchi `ali` hisobiga kirdi (`auth.log`)
- `10:09` — aynan shu hujumchi veb-bazadan ma'lumot yuklab oldi (`web.log`)

Yangi boshlovchilar ko‘p qiladigan xato — voqealarni faylma-fayl alohida o‘qib, miyada eslab qolishga urinishdir. Hatto 30-40 qatorli jurnalda ham inson xotirasi daqiqalarni adashtirib qo‘yadi. Terminalda bitta tartiblangan fayl yaratish esa xatoni nolga tushiradi va yakuniy hisobotda har bir daqiqani aniq texnik dalil bilan ko‘rsatishga hamda tez qaror chiqarishga imkon beradi.

::diagram flow
- mail.log (pochta hodisalari) + auth.log (kirishlar) + web.log (veb so‘rovlar)
- Yagona formatga keltirish (bir xil vaqt zonasi va vaqt ustuni)
- cat va sort yordamida bitta vaqt chizig‘iga birlashtirish
- grep va cut bilan hujumchi zanjirini ajratib olish
::end

:::simpler
Vaqt chizig‘i — bu uchta turli kuzatuv kamerasining bo‘lak-bo‘lak yozuvlarini soatiga qarab bitta uzluksiz filmga montaj qilishga o‘xshaydi. Shundagina kim oldin kelib, kim keyin eshikni ochgani aniq ko‘rinadi.
:::

:::question
prompt: Kiber insidentni tekshirayotganda uchta turli server logidan yagona vaqt chizig‘i (timeline) tuzishning eng asosiy foydasi nima?
options:
  - Log fayllarining matn rangini va hajmini qulay ko‘rinishga o‘zgartirish
  - Serverdagi barcha eski foydalanuvchi hisoblarini avtomatik o‘chirib tashlash
  - Hujum qayerdan boshlangani va harakat ketma-ketligini aniq ko‘rish
  - Tarmoqdagi barcha serverlarning internet tezligini ikki barobar oshirish
answer: Hujum qayerdan boshlangani va harakat ketma-ketligini aniq ko‘rish
explanation: Vaqt chizig‘i dizayn, hisob o‘chirish yoki tezlik uchun emas. U turli tizimlardagi tarqoq dalillarni xronologik tartibga solib, hujumning sabab-oqibat zanjirini to‘liq tiklashga imkon beradi.
:::

## Vazifa 2: Vaqt zonalari (UTC) va formatni birxillashtirish

Vaqt chizig‘ini tuzishda tajribasiz izquvarlar tushadigan eng mashhur tuzoq — **har xil vaqt zonalari (timezones)** muammosidir. Tasavvur qiling: maktabning veb-serveri Toshkent vaqti (`UTC+5`) bilan soat `15:09` ni yozadi, bulutdagi pochta serveri esa xalqaro standart `UTC` bo‘yicha `10:01` ni yozadi. Agar siz ularni o‘zgartirmasdan qo‘shib `sort` qilsangiz, `10:01` dan keyin `15:09` kelib, orada go‘yo 5 soat o‘tgandek noto‘g‘ri manzara chiqadi — holbuki ikkalasi atigi 8 daqiqa farq bilan sodir bo‘lgan.

Xalqaro kiberxavfsizlik standartiga ko‘ra, barcha serverlar va vaqt chiziqlari yagona **UTC (Coordinated Universal Time)** vaqt zonasida va **ISO 8601** formatida (`YYYY-MM-DD HH:MM:SS`, masalan `2026-11-30 10:01:00`) yuritiladi. Nima uchun aynan `YYYY-MM-DD HH:MM:SS` yoki nollar bilan to‘ldirilgan `HH:MM` (`09:05`, `10:01`) ishlatiladi? Chunki bunday yozuv oddiy alifbo tartibida (`sort`) saralanganda ham **avtomatik ravishda to‘g‘ri xronologik tartibga** tushadi.

Agar `9:05` o‘rniga nol yozilmasa, oddiy `sort` matn sifatida `10:01` ni `9:05` dan oldinga qo‘yib yuboradi (`"1" < "9"` bo‘lgani uchun). Shuning uchun vaqt belgisi har doim ikki xonali (`09:05`) va eng boshida (1-ustunda) turishi kerak. Himoya sifatida barcha serverlaringizda avtomatik vaqt sinxronizatsiyasi (NTP) yoqilganini oldindan tekshirib qo‘yish zarur.

::compare
leftTitle: Noto‘g‘ri vaqt yozuvi
rightTitle: To‘g‘ri saralanadigan yozuv
rows:
  - label: Vaqt zonasi
    left: Bir logda UTC, boshqasida UTC+5 aralash
    right: Barcha loglar yagona UTC ga keltirilgan
    diff: true
  - label: Sana formati
    left: 30/11/2026 9:5 (sort noto‘g‘ri tartiblaydi)
    right: 2026-11-30 09:05 (alifbo = xronologiya)
    diff: true
  - label: Ustun o‘rni
    left: Vaqt qator o‘rtasida yashiringan
    right: Vaqt har bir qatorning 1-ustunida turadi
    diff: true
::end

:::simpler
Har xil vaqt zonalaridagi loglarni to‘g‘rilamasdan qo‘shish — Toshkent soati bilan Londondagi soatni solishtirmasdan poyezd jadvali tuzishga o‘xshaydi. Hamma yozuv bitta soat (UTC) bo‘yicha bo‘lishi shart.
:::

:::question
prompt: Nima uchun vaqt chizig‘ida barcha loglar yagona UTC vaqt zonasiga va `2026-11-30 09:05` ko‘rinishiga keltiriladi?
options:
  - UTC vaqti serverlar soatini bir xil qiladi va nolli format `sort` da to‘g‘ri saralanadi
  - Chunki UTC tizimida bir soat 60 emas, 50 daqiqadan iborat qilib hisoblanadi
  - Chunki `sort` buyrug‘i faqat inglizcha oy nomlari yozilgan fayllarni saralaydi
  - Chunki Toshkent vaqt zonasida Linux terminali log fayllarini ocha olmaydi
answer: UTC vaqti serverlar soatini bir xil qiladi va nolli format `sort` da to‘g‘ri saralanadi
explanation: UTC hamma serverlar uchun yagona vaqt tizimini beradi, `YYYY-MM-DD HH:MM` (yoki `09:05`) ko‘rinishidagi yozuv esa oddiy matn saralash (`sort`) orqali aniq vaqt ketma-ketligini buzmasdan tartiblanadi.
:::

## Vazifa 3: Amaliyot 1 — Uchta manba log faylini tayyorlash

Keling, o‘ng tomondagi terminalda maktab serverining uchta alohida jurnalini yaratamiz: `mail.log` (pochta), `auth.log` (kirishlar) va `web.log` (veb-server). Haqiqiy tergovda bu uchta fayl uch xil serverdan yoki uch xil katalogdan olinadi, shuning uchun ularning yozuvlari bir-biridan ajralgan holda turadi. Har bir qatorda to‘rtta ustun vergul bilan ajratilgan: `vaqt,manba,voqea,ip_manzil`.

E'tibor bering: har bir qatorning 2-ustuniga manba nomi (`MAIL`, `AUTH`, `WEB`) qo‘shib yozilgan. Nima uchun bu muhim? Chunki uchta faylni bitta faylga birlashtirganingizdan keyin qaysi qator pochta serveridan, qaysi biri veb-serverdan kelganini yo‘qotib qo‘ymasligingiz kerak. Yana bir jihat: `web.log` da ikkinchi qatorning vaqti (`10:02`) birinchi qatorning vaqtidan (`10:09`) oldinroq — haqiqiy hayotda ham har xil serverlar yozuvlari aralash tartibda kelishi mumkin. Boshlovchilar ko‘p qiladigan xato — birlashtirishdan oldin har bir qatorga manba belgisini qo‘shmaslikdir, natijada keyin voqea qaysi tizimda bo‘lganini bilish qiyinlashadi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "10:01,MAIL,fishing_keldi,198.51.100.8" > mail.log
    note: pochta serveri 1-yozuvi
  - cmd: echo "10:05,MAIL,fayl_ochildi,10.0.0.15" >> mail.log
    note: ichki kompyuterda fayl ochildi
  - cmd: echo "10:06,AUTH,FAIL_admin,198.51.100.8" > auth.log
    note: kirish serverida admin paroli sinaldi
  - cmd: echo "10:07,AUTH,OK_ali,198.51.100.8" >> auth.log
    note: ali hisobiga kirish amalga oshdi
  - cmd: echo "10:09,WEB,GET_baza,198.51.100.8" > web.log
    note: veb-serverda baza sahifasi ochildi
  - cmd: echo "10:02,WEB,GET_bosh,10.0.0.20" >> web.log
    note: oddiy o‘quvchining bosh sahifaga kirishi
::end

Hozir uchta alohida faylimiz tayyor. `>` belgisi yangi fayl yaratishini, `>>` esa mavjud faylning oxiriga yangi qator qo‘shishini eslang — agar ikkinchi qatorda tasodifan bitta `>` yozib qo‘ysangiz, birinchi qator o‘chib ketadi. Keyingi qadamda uchala faylni birlashtirib, yagona tartiblangan vaqt chizig‘ini quramiz.

:::simpler
Birinchi qadam — tergov stoliga uchta turli daftarni (`mail.log`, `auth.log`, `web.log`) yonma-yon qo‘yib olishdir.
:::

:::terminal-task
instruction: 'Terminalda quyidagi oltita buyruq bilan uchta log faylini yarating: `echo "10:01,MAIL,fishing_keldi,198.51.100.8" > mail.log`, `echo "10:05,MAIL,fayl_ochildi,10.0.0.15" >> mail.log`, `echo "10:06,AUTH,FAIL_admin,198.51.100.8" > auth.log`, `echo "10:07,AUTH,OK_ali,198.51.100.8" >> auth.log`, `echo "10:09,WEB,GET_baza,198.51.100.8" > web.log`, `echo "10:02,WEB,GET_bosh,10.0.0.20" >> web.log`.'
checkFile: ~/web.log
:::

## Vazifa 4: Amaliyot 2 — `cat` va `sort` bilan yagona vaqt chizig‘ini qurish

Endi uchta faylni bitta oqimga qo‘shish uchun `cat mail.log auth.log web.log` buyrug‘ini ishlatamiz va natijani [[quvur]] (`|`) orqali `sort` ga berib, `>` [[yonaltirish]] belgisi bilan `vaqt.log` fayliga saqlaymiz. Bu yerda `cat` uchta faylning mazmunini ketma-ket standart oqimga chiqaradi, `sort` esa har bir qatorni chapdan o‘ngga qarab solishtirib tartiblaydi.

Barcha qatorlar bir xil `HH:MM` formatida boshlangani uchun `sort` ularni `10:01` dan `10:09` gacha mukammal xronologik tartibda terib chiqadi. Bundan tashqari, asl manba fayllari (`mail.log`, `auth.log`, `web.log`) o‘zgarmaydi — barcha tahlil yangi yaratilgan `vaqt.log` fayli ustida olib boriladi, bu esa [[dalil-zanjiri]] qoidasiga to‘liq mos keladi. Natijani ko‘raylik:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cat mail.log auth.log web.log | sort > vaqt.log
    note: uchta log birlashib vaqt bo‘yicha saralandi
  - cmd: cat vaqt.log
    out: |-
      10:01,MAIL,fishing_keldi,198.51.100.8
      10:02,WEB,GET_bosh,10.0.0.20
      10:05,MAIL,fayl_ochildi,10.0.0.15
      10:06,AUTH,FAIL_admin,198.51.100.8
      10:07,AUTH,OK_ali,198.51.100.8
      10:09,WEB,GET_baza,198.51.100.8
    note: butun hujum xronologiyasi bitta ekranda ko‘rindi
::end

Qarang: endi `10:02` dagi oddiy tashrif (`10.0.0.20`) bilan hujumchining harakatlari aniq ajralib turibdi. Boshlovchilar tez-tez qiladigan xato — `cat` bilan fayllarni qo‘shib qo‘yib, `sort` qilishni unutishdir. `sort` siz fayllar shunchaki ketma-ket yopishtiriladi va vaqt tartibi buzilganicha qoladi. Shuningdek, natijani `> vaqt.log` bilan alohida faylga saqlash keyingi bosqichlarda uni qayta-qayta qidirishni tezlashtiradi. Agar jurnalingiz katta bo‘lsa, `head -n 20 vaqt.log` bilan hujum boshlanishini, `tail -n 20 vaqt.log` bilan esa eng oxirgi hodisalarni darhol ko‘rib chiqishingiz mumkin. Endi bu birlashtirish quvurini o‘ng tomondagi terminalda o‘zingiz bajarib ko‘ring.

:::simpler
`cat ... | sort > vaqt.log` — uchta tarqoq qog‘ozdagi yozuvlarni bitta varaqqa ko‘chirib, soatiga qarab tartiblab qo‘yishdir.
:::

:::terminal-task
instruction: Terminalda `cat mail.log auth.log web.log | sort > vaqt.log` buyrug‘i bilan yagona vaqt chizig‘ini yarating, so‘ng `cat vaqt.log` bilan natijani ko‘ring.
matchCommand: (?:^|\|\s*)sort(?:\s*>\s*vaqt\.log)?$
checkFile: ~/vaqt.log
:::

## Vazifa 5: Amaliyot 3 — `grep` bilan bitta hujumchi izini ajratish

Katta vaqt chizig‘ida hujum voqealari yonida yuzlab oddiy foydalanuvchilarning harakatlari (`10:02,WEB,GET_bosh,10.0.0.20` kabi) ham aralashib turadi. Endi bizga faqat shubhali `198.51.100.8` IP manziliga tegishli qatorlarni ajratib olib, hujumchining sof harakatlar zanjirini ko‘rish kerak.

Buning uchun `grep 198.51.100.8 vaqt.log` buyrug‘ini ishlatamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep 198.51.100.8 vaqt.log
    out: |-
      10:01,MAIL,fishing_keldi,198.51.100.8
      10:06,AUTH,FAIL_admin,198.51.100.8
      10:07,AUTH,OK_ali,198.51.100.8
      10:09,WEB,GET_baza,198.51.100.8
    note: faqat hujumchi IP ning 4 ta qadami ajraldi
::end

To‘rtta qatorda hujumchining to‘liq harakati ko‘rinib turibdi: `10:01` da fishing yuborgan, `10:06` da `admin` hisobini sinagan, `10:07` da `ali` hisobiga kirgan va `10:09` da ma'lumotlar bazasini olgan. Agar hodisa juda katta bo‘lsa, siz aynan shu usul bilan muayyan foydalanuvchi (`grep ali vaqt.log`) yoki muayyan daqiqa oralig‘i (`grep "^10:0" vaqt.log`) bo‘yicha ham tezkor kesim olishingiz mumkin.

Muhim izquvarlik ogohlantirishi: faqat hujumchi IP siga qarab filtrlaganda, `10:05,MAIL,fayl_ochildi,10.0.0.15` qatori chiqmay qoldi, chunki u ichki kompyuter IP si (`10.0.0.15`) bilan yozilgan. Ko‘p boshlovchilar aynan shu yerda to‘xtab, hujum ichki tarmoqda qaysi kompyuterdan boshlanganini o‘tkazib yuborishadi. Shuning uchun hujumchi IP sini alohida ko‘rgandan keyin, albatta to‘liq `vaqt.log` ga qaytib **hujumdan bir necha daqiqa oldin ichki tarmoqda nima bo‘lganini** ham tekshiring. Shundagina fishing faylini ochgan ichki kompyuter va uning aniq vaqti ham hech qachon ko‘zdan qochmaydi.

:::simpler
`grep 198.51.100.8 vaqt.log` — uzun film ichidan faqat gumondor ko‘ringan kadrlarni kesib olib ko‘rishga o‘xshaydi. Lekin keyin uning atrofidagi kadrlarni ham ko‘rishni unutmang.
:::

:::terminal-task
instruction: Terminalda `grep 198.51.100.8 vaqt.log` buyrug‘ini bajarib, hujumchi IP manzilining vaqt chizig‘idagi barcha harakatlarini ajratib oling.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?198\.51\.100\.8['"]?\s+vaqt\.log$
checkFile: ~/vaqt.log
:::

## Vazifa 6: Amaliyot 4 — `cut`, `sort` va `uniq` bilan qatnashgan barcha IP larni sanash

Endi vaqt chizig‘ida jami nechta turli IP manzil qatnashganini tekshiramiz. Bu bizga «hujumga yana qaysi ichki kompyuterlar yoki tashqi manzillar aralashgan?» degan savolga javob beradi.

`vaqt.log` faylida IP manzil vergul bilan ajratilgan **4-ustunda** joylashgan. Demak `cut -d , -f 4 vaqt.log | sort | uniq` quvuri barcha noyob IP manzillar ro‘yxatini beradi:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cut -d , -f 4 vaqt.log | sort | uniq
    out: |-
      10.0.0.15
      10.0.0.20
      198.51.100.8
    note: 2 ta ichki (10.0.0.x) va 1 ta tashqi hujumchi IP topildi
::end

Natijadan uchta manzil chiqdi:
- `198.51.100.8` — tashqi hujumchi IP manzili (darhol bloklanadi).
- `10.0.0.15` — soat `10:05` da fishing faylini ochgan ichki kompyuter («birinchi zararlangan nuqta» — uni tarmoqdan ajratib tekshirish kerak).
- `10.0.0.20` — soat `10:02` da oddiy bosh sahifaga kirgan sog‘lom kompyuter (hujumga aloqasi yo‘q).

Boshlovchilar ko‘p qiladigan xato — logda uchragan *barcha* IP manzillarni tekshirmasdan bloklab tashlashdir. Agar `10.0.0.20` ni bloklasangiz, begunoh o‘quvchining kompyuterini tarmoqdan uzib qo‘yasiz; aksincha, `10.0.0.15` ni tekshirmasdan qoldirsangiz, zararlangan mashina tarmoq ichida qolib ketadi. Har bir IP ning vaqt chizig‘idagi aniq rolini tekshirib, so‘ngra cheklash qarorini qabul qiling. Agar nechta hodisa har bir IP ga tegishli ekanini ham ko‘rmoqchi bo‘lsangiz, `uniq -c` bayrog‘i har bir manzil yonida uning takrorlanish sonini chiqarib beradi. Endi terminalda ushbu quvurni bajarib, barcha noyob IP manzillarni aniqlang.

:::simpler
`cut | sort | uniq` — voqea joyida bo‘lgan barcha odamlarning ro‘yxatini tuzishga o‘xshaydi. Keyin vaqt chizig‘iga qarab kim o‘g‘ri, kim jabrlanuvchi va kim shunchaki yo‘lovchi ekanini ajratamiz.
:::

:::terminal-task
instruction: Terminalda `cut -d , -f 4 vaqt.log | sort | uniq` quvurini bajarib, vaqt chizig‘ida qatnashgan barcha noyob IP manzillarni chiqaring.
matchCommand: (?:^|\|\s*)uniq(?:\s+-[cdui]+)?$
checkFile: ~/vaqt.log
:::

## Vazifa 7: Kichik ish — «Bemor nol» (Patient Zero) ni aniqlash

Sizga laboratoriyadagi uchta logdan tuzilgan kichik vaqt chizig‘i berildi. Uni o‘qib, hujum qaysi kompyuterdan boshlanganini («bemor nol») va nima bo‘lganini aniqlang:

```text
08:40,WEB,GET_darslik,10.0.0.11
08:42,MAIL,fishing_fayl_keldi,203.0.113.50
08:44,PC,hisobot.pdf.exe_ishga_tushdi,10.0.0.14
08:45,NET,ulangan_manzil_203.0.113.50,10.0.0.14
08:47,AUTH,FAIL_admin,10.0.0.14
08:48,AUTH,OK_ali,10.0.0.14
08:50,WEB,GET_baholar_csv,10.0.0.14
```

Keling, dalillarni ketma-ket o‘qiymiz:
1. `08:40` da `10.0.0.11` oddiy darslik ochgan — bu oddiy foydalanuvchi faoliyati, hujumga hech qanday aloqasi yo‘q va bu kompyuterni bloklash kerak emas.
2. `08:42` da tashqi `203.0.113.50` manzilidan fishing fayli pochta orqali yetib kelgan.
3. `08:44` da `10.0.0.14` kompyuterida `hisobot.pdf.exe` troyani ishga tushirilgan — demak **`10.0.0.14` birinchi zararlangan ichki kompyuter («bemor nol»)** hisoblanadi.
4. `08:45` da `10.0.0.14` tashqi hujumchi serveriga (`203.0.113.50`) ulangan, ya'ni zararli dastur tashqi boshqaruv serveri bilan aloqa o‘rnatgan.
5. `08:47`–`08:50` oralig‘ida hujumchi aynan `10.0.0.14` orqali ichkaridan `admin` ni sinab, keyin `ali` hisobiga kirgan va `baholar_csv` faylini yuklab olgan.
6. Endi izquvarning cheklash va yo‘qotish rejasi aniq: `10.0.0.14` ni tarmoqdan ajratish, `203.0.113.50` ni bloklash, `ali` parolini almashtirish va `hisobot.pdf.exe` xeshini butun tarmoqda qidirish. E'tibor bering: agar biz faqat oxirgi `web.log` qatoriga (`08:50`) qaraganimizda, faqat `ali` parolini almashtirish bilan cheklanib qolgan va `10.0.0.14` dagi troyanni payqamagan bo‘lar edik. Vaqt chizig‘i aynan shu yashirin bog‘liqlikni ochib berdi.

::steps
- title: 1. Begunoh kompyuterni ajratdik
  body: "10.0.0.11 faqat 08:40 da oddiy darslik ochgan, u zararlanmagan."
- title: 2. Bemor nolni topdik
  body: "10.0.0.14 soat 08:44 da hisobot.pdf.exe ni ishga tushirgan va 08:45 da 203.0.113.50 ga ulangan."
- title: 3. Zararni aniqladik
  body: "ali hisobi buzilgan va baholar_csv ma'lumotlari yuklab olingan."
- title: 4. Harakat rejasi
  body: "10.0.0.14 ni tarmoqdan uzish, 203.0.113.50 ni bloklash va ali parolini darhol almashtirish."
::end

:::simpler
Vaqt chizig‘i sabab va oqibatni bitta chiziqqa terdi: avval xat keldi (08:42), keyin 10.0.0.14 faylni ochdi (08:44), shundan keyingina hujum ichkariga kirdi.
:::

:::question
prompt: Yuqoridagi kichik ishda birinchi bo‘lib zararlangan ichki kompyuter («bemor nol») va tashqi hujumchi serverining IP manzillari qaysi javobda to‘g‘ri ko‘rsatilgan?
options:
  - Bemor nol — 10.0.0.11; hujumchi serveri — 10.0.0.14
  - Bemor nol — 203.0.113.50; hujumchi serveri — 10.0.0.11
  - Bemor nol — 10.0.0.14; hujumchi serveri — 203.0.113.50
  - Bemor nol aniqlanmadi, chunki 08:40 da darslik ochilgan
answer: Bemor nol — 10.0.0.14; hujumchi serveri — 203.0.113.50
explanation: 10.0.0.11 faqat oddiy darslik ochgan. 203.0.113.50 tashqi server bo‘lib, fishing xatini yuborgan va keyin ulanish qabul qilgan; 10.0.0.14 esa 08:44 da soxta .pdf.exe faylini ishga tushirgan birinchi zararlangan ichki kompyuterdir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Siz «Kiber izquvar» yo‘lining yakuniy darsini tamomladingiz. Endi siz insidentga javobning olti bosqichini, elektron xat sarlavhalarini, Windows va Linux jurnallarini, zararli dasturlarni xavfsiz tahlil qilishni hamda turli manbalardagi tarqoq dalillardan yagona [[vaqt-chizigi]] tuzishni bilasiz.

Vaqt chizig‘i tuzishning oltin qoidalari:
- **Yagona vaqt zonasi va format**: barcha loglarni bitta xalqaro standartga (UTC) va `YYYY-MM-DD HH:MM:SS` (yoki nolli `HH:MM`) formatiga keltiring, har bir qatorda manba nomini saqlang.
- **Birlashtirish va saralash**: `cat log1 log2 log3 | sort > vaqt.log` bilan hamma manbalarni asl dalillarni o‘zgartirmasdan bitta xronologik faylga jamlang.
- **Maqsadli filtrlash**: `grep` bilan hujumchi IP si yoki buzilgan hisob harakatlarini ajrating, lekin hujumdan oldingi ichki tarmoq voqealarini ham hech qachon ko‘zdan qochirmang.
- **Ishtirokchilarni sanash**: `cut | sort | uniq` orqali qaysi IP tashqi hujumchi, qaysi biri «bemor nol» va qaysi biri begunoh foydalanuvchi ekanini aniq ajrating.

Endi bu ko‘nikmalarni haqiqiy masalalarda sinab ko‘rish vaqti keldi: mashqlar bo‘limidagi log va forensika topshiriqlari sizga terminal buyruqlarini yanada ishonchli qo‘llashga yordam beradi. Har bir yangi tergovda sovuqqonlik, dalil zanjiri va aniq vaqt ketma-ketligi eng yaxshi yordamchingiz bo‘ladi.

::diagram tree
id: izquvar-asboblari
title: Vaqt chizig‘i uchun 4 asosiy buyruq
description: Shu to‘rt buyruq bilan har qanday matnli loglarni yagona hikoyaga aylantirasiz.
children:
  - id: cat-cmd
    title: cat
    description: Bir nechta log faylini bitta umumiy oqimga birlashtiradi.
  - id: sort-cmd
    title: sort
    description: Barcha qatorlarni vaqt belgisi bo‘yicha xronologik tartibga soladi.
  - id: grep-cmd
    title: grep
    description: Kerakli IP, foydalanuvchi yoki hodisa turini tezda ajratib oladi.
  - id: cut-uniq-cmd
    title: cut va uniq
    description: Kerakli ustunni kesib, takrorlarsiz noyob ro‘yxat chiqaradi.
::end

:::simpler
Kiber izquvarlik — jumboq yig‘ishga o‘xshaydi: `cat` bo‘laklarni bitta stolga to‘kadi, `sort` ularni vaqtiga qarab teradi, `grep` va `cut` esa javobni ko‘rsatib beradi.
:::

:::question
prompt: Uchta log fayli (`a.log`, `b.log`, `c.log`) qatorlari `HH:MM,MANBA,IP` ko‘rinishida bo‘lsa, ularni yagona xronologik faylga birlashtirib, keyin faqat 3-ustundagi noyob IP larni olish uchun qaysi buyruqlar ketma-ketligi to‘g‘ri?
options:
  - "cat a.log b.log c.log > vaqt.log va keyin cut -d , -f 1 vaqt.log | uniq"
  - "grep IP a.log b.log c.log > vaqt.log va keyin cut -d ' ' -f 3 vaqt.log | sort"
  - "cat a.log b.log c.log | uniq > vaqt.log va keyin cut -d , -f 2 vaqt.log | sort"
  - "cat a.log b.log c.log | sort > vaqt.log va keyin cut -d , -f 3 vaqt.log | sort | uniq"
answer: "cat a.log b.log c.log | sort > vaqt.log va keyin cut -d , -f 3 vaqt.log | sort | uniq"
explanation: "Birinchi variantda sort yo‘q va 1-ustun (vaqt) kesilgan; ikkinchisida vergul o‘rniga bo‘sh joy ishlatilgan; uchinchisida esa 2-ustun (manba) kesilgan. To‘g‘ri zanjir: `cat ... | sort > vaqt.log` va `cut -d , -f 3 vaqt.log | sort | uniq`."
:::
