---
id: kiritish-tekshiruvi
title: Kiritish tekshiruvi va SQL inyeksiya
pathId: veb-xavfsizlik
pathTitle: Veb xavfsizligi
pathOrder: 3
moduleId: veb-himoya
moduleTitle: Veb ilova himoyasi
moduleOrder: 2
lessonOrder: 1
prerequisites:
  - brauzer-vositalari
hasTerminal: true
---

## Senariy

Maktab elektron kutubxonasining (`kutubxona.example`) kitob qidirish sahifasida kechqurun noodatiy xatolar ko‘payib ketdi va navbatchi tahlilchi monitorda ogohlantirish ko‘rdi:

::scene monitor
title: Kutubxona qidiruv serveri
time: "20:15"
metric: Ma'lumotlar bazasi xatolari (500)
from: 1
to: 64
alert: "Ogohlantirish: qidiruv parametrida maxsus SQL belgilari aniqlandi"
action: Shubhali so‘rovlar bloklandi, dasturchi kodni parametrli so‘rovga o‘tkazdi
result: Baza xatolari to‘xtadi va qidiruv xavfsiz ishlashda davom etdi.
::end

Foydalanuvchi saytdagi qidiruv oynasiga, kirish formasiga yoki URL [[parametr|parametriga]] yozgan har bir belgi serverga yetib boradi. Agar server bu matnni tekshirmasdan ma'lumotlar bazasi buyrug‘iga ulab yuborsa, [[sql-inyeksiya]] deb ataladigan eng mashhur veb zaifliklardan biri paydo bo‘ladi. Bu darsda zararsiz o‘quv misollarida bu zaiflik nima uchun yuzaga kelishini, uni loglarda qanday payqashni va [[parametrli-sorov]] orqali butunlay yopishni o‘rganasiz.

## Vazifa 1: Ma'lumotlar bazasi va SQL qanday ishlaydi?

Deyarli har bir zamonaviy sayt foydalanuvchilar, kitoblar, baholar yoki izohlarni tartibli jadvallarda — ma'lumotlar bazasida saqlaydi. Server bu jadvallar bilan gaplashish uchun [[sql]] (Structured Query Language) tilidan foydalanadi. Masalan, siz kutubxona saytida «Alpomish» kitobini qidirsangiz, server bazaga shunday buyruq yuboradi: `SELECT nomi, muallif FROM kitoblar WHERE nomi = 'Alpomish';`.

Bu yerda `SELECT`, `FROM` va `WHERE` — bu SQL tilining **buyruqlari** (kod qismi), `'Alpomish'` esa siz qidiruv oynasiga yozgan **ma'lumot** (qiymat qismi). Baza `kitoblar` jadvalidan nomi aynan `Alpomish` ga teng qatorni topib, serverga qaytaradi; server esa uni [[html]] sahifaga joylab sizning brauzeringizga yuboradi.

Yangi o‘rganuvchilar ko‘pincha SQL faqat yirik banklarda ishlatiladi deb o‘ylashadi. Aslida kichik maktab portallari, bloglar va o‘yin saytlari ham orqa fonda aynan shunday so‘rovlar bilan ishlaydi. Xavfsizlikning butun siri bitta chegarada yotadi: baza **buyruq** qayerda tugab, foydalanuvchi kiritgan **ma'lumot** qayerda boshlanishini hech qachon adashtirmasligi kerak.

::diagram flow
- Foydalanuvchi qidiruv katagiga "Alpomish" deb yozadi
- Veb-server bu qiymatni bazaga so‘rov sifatida uzatadi
- Ma'lumotlar bazasi kitoblar jadvalidan mos satrni topadi
- Server faqat topilgan kitob nomini foydalanuvchiga ko‘rsatadi
::end

:::simpler
Ma'lumotlar bazasi — minglab kartochkali kutubxona javoni, SQL esa kutubxonachiga beriladigan aniq so‘rov: «Kitoblar javonidan nomi Alpomish bo‘lgan kartochkani olib bering».
:::

:::question
prompt: "`SELECT nomi FROM kitoblar WHERE sinf = 9;` ko‘rinishidagi SQL so‘rovida `SELECT` va `WHERE` nima vazifani bajaradi?"
options:
  - Sahifadagi rasm rangini o‘zgartiradi
  - Bazadan qaysi ustunni va qaysi shart bo‘yicha olishni ko‘rsatuvchi SQL buyruqlari hisoblanadi
  - Foydalanuvchining Wi-Fi parolini shifrlaydi
  - Brauzerdagi barcha cookielarni o‘chirib tashlaydi
answer: Bazadan qaysi ustunni va qaysi shart bo‘yicha olishni ko‘rsatuvchi SQL buyruqlari hisoblanadi
explanation: SQL rasmlar rangi, Wi-Fi shifrlashi yoki brauzer cookielari bilan ishlamaydi. SELECT qaysi ma'lumot kerakligini, WHERE esa qaysi shartga mos qatorlarni tanlashni ko‘rsatadi.
:::

## Vazifa 2: Kod va ma'lumot aralashib ketganda nima bo‘ladi?

Endi xato qayerdan chiqishini oddiy o‘quv misolida ko‘raylik. Tasavvur qiling, tajribasiz dasturchi qidiruv so‘rovini matnlarni oddiy `+` belgisi bilan ulab (string concatenation) yozib qo‘ygan:
`"SELECT nomi FROM kitoblar WHERE muallif = '" + kiritilganMatn + "'"`

Agar o‘quvchi `Navoiy` deb yozsa, so‘rov to‘g‘ri chiqadi: `WHERE muallif = 'Navoiy'`. Endi tasavvur qiling, foydalanuvchi qidiruvga bitta yakka tirnoq belgisi bor ism yozdi (masalan, `Sa'dulla`) — natijada SQL tirnoqlari buzilib, baza xato (`500`) qaytaradi! Yanada yomoni, agar kimdir ataylab tirnoqni yopib, davomidan mantiqiy shart qo‘shsa (masalan, zararsiz o‘quv misoli: `' OR 1=1 --`), yig‘ilgan buyruq shunday ko‘rinish oladi: `WHERE muallif = '' OR 1=1 --'`.

Baza uchun `1=1` sharti har doim rost, `--` esa qolgan qismni izohga aylantiradi. Natijada baza bitta kitob o‘rniga jadvaldagi barcha yozuvlarni chiqarib yuborishi mumkin. Mana shu — [[sql-inyeksiya]] tushunchasi: foydalanuvchi kiritgan oddiy matn tekshirilmagani sababli **ma'lumot** bo‘lishdan chiqib, bazaning **buyrug‘iga** aylanib qoldi. Eslatma: bunday sinovlarni begona saytlarda o‘tkazish qonunga zid va zararli; bu tushuncha faqat zaif kodni tanib tuzatish uchun o‘rganiladi.

::compare
leftTitle: Xavfli (matnni ulash)
rightTitle: Xavfsiz (parametrli so‘rov)
rows:
  - label: Kod ko‘rinishi
    left: "\"...WHERE muallif = '\" + matn + \"'\""
    right: "\"...WHERE muallif = ?\", [matn]"
    diff: true
  - label: Tirnoq (') kiritilsa
    left: SQL buyruq tuzilishini buzadi
    right: Oddiy harf sifatida qidiriladi
    diff: true
  - label: Kod va ma'lumot chegarasi
    left: Aralashib ketadi
    right: Qat'iy ajratilgan
    diff: true
  - label: SQL inyeksiya xavfi
    left: Juda yuqori
    right: Yopilgan
    diff: true
::end

:::simpler
Xavfli usul — xat matnini yozib bo‘lmay turib begona odamga ruchka berib qo‘yish: u ism o‘rniga «hamma narsani ber» deb qo‘shimcha buyruq yozib ketadi. Xavfsiz usul esa ismni muhrlangan alohida katakka joylashdir.
:::

:::question
prompt: Nima uchun SQL so‘rovini matnlarni `+` bilan ulab tuzish SQL inyeksiya zaifligiga olib keladi?
options:
  - Chunki `+` belgisi faqat sonlarni qo‘shishda ishlaydi va matnni qabul qilmaydi
  - Chunki foydalanuvchi kiritgan maxsus belgilar SQL buyrug‘ining bir qismi sifatida talqin qilinib ketishi mumkin
  - Chunki SQL tili bo‘sh joylarni o‘qiy olmaydi
  - Chunki ma'lumotlar bazasi faqat inglizcha so‘zlarni saqlaydi
answer: Chunki foydalanuvchi kiritgan maxsus belgilar SQL buyrug‘ining bir qismi sifatida talqin qilinib ketishi mumkin
explanation: Dasturlash tillarida `+` bilan matn ulash texnik jihatdan ishlaydi, ammo xavfsizlik jihatdan xatodir. Sababi — kiritilgan tirnoq yoki shartlar ma'lumot emas, SQL buyrug‘i sifatida bajarilib ketadi.
:::

## Vazifa 3: Asosiy yechim — parametrli so‘rov (Prepared Statement)

SQL inyeksiyani to‘xtatishning yagona ishonchli va standart usuli — [[parametrli-sorov]] (Prepared Statement). Bu usulda dasturchi avval bazaga bo‘sh o‘rinli (`?` yoki `$1`) tayyor SQL qolipini yuboradi:
`SELECT nomi, muallif FROM kitoblar WHERE muallif = ?`

Ma'lumotlar bazasi avval shu qolipni tahlil qilib, uning tuzilishini qat'iy belgilab oladi. Shundan keyingina foydalanuvchi kiritgan matn alohida kanal orqali `?` o‘rniga **faqat qiymat** sifatida uzatiladi. Endi o‘sha katakka kimdir `Sa'dulla` deb yozsa ham, hattoki `' OR 1=1 --` deb yozsa ham, baza uni hech qachon SQL buyrug‘i sifatida bajarmaydi — shunchaki nomi aynan shunday bo‘lgan muallifni qidiradi va topilmasa bo‘sh ro‘yxat qaytaradi.

Yangi dasturchilar ko‘pincha «shunchaki `SELECT` yoki `OR` so‘zlarini matndan o‘chirib tashlasam yetarli-ku?» deb o‘ylashadi. Bu noto‘g‘ri yondashuv (qora ro‘yxat xatosi): birinchidan, `Orif` yoki `Sardor` kabi oddiy ismlarda ham `or` harflari bor; ikkinchidan, hujumchilar katta-kichik harf yoki boshqa yozuvlar bilan oddiy filtrni chetlab o‘tishi mumkin. Parametrli so‘rov esa muammoni ildizidan hal qiladi.

::steps
- title: 1. Qolipni oldindan tayyorlash
  body: "Server bazaga `?` belgili aniq SQL shablonini yuboradi: `WHERE muallif = ?`."
- title: 2. Tuzilishni qulflash
  body: Baza bu shablonni tahlil qilib, qaysi qism buyruq ekanini qat'iy muhrlaydi.
- title: 3. Qiymatni alohida uzatish
  body: Foydalanuvchi kiritgan matn alohida parametr sifatida beriladi va kodga aylanmaydi.
- title: 4. Xavfsiz natija olish
  body: Tirnoq va maxsus belgilar bazani buzmaydi; faqat mos yozuvlar qaytadi.
::end

:::simpler
Parametrli so‘rov — tayyor savol varaqasidagi «Muallif nomi: [____]» katagi. Katak ichiga nima yozilmasin, u baribir faqat qidirilayotgan ism sifatida o‘qiladi, buyruqqa aylanmaydi.
:::

:::question
prompt: Dasturchi SQL inyeksiyadan himoyalanish uchun `OR` so‘zini matndan o‘chirib tashlashni o‘ylayapti. Nima uchun bu usul o‘rniga parametrli so‘rov ishlatish kerak?
options:
  - Chunki parametrli so‘rov kod va ma'lumotni to‘liq ajratadi, so‘z o‘chirish esa oddiy ismlarni buzadi va oson chetlab o‘tiladi
  - Chunki parametrli so‘rov ma'lumotlar bazasini o‘chirib, oddiy matn fayliga o‘tkazadi
  - Chunki SQL tilida `OR` so‘zi umuman mavjud emas
  - Chunki parametrli so‘rov internet tezligini ikki barobar oshiradi
answer: Chunki parametrli so‘rov kod va ma'lumotni to‘liq ajratadi, so‘z o‘chirish esa oddiy ismlarni buzadi va oson chetlab o‘tiladi
explanation: Parametrli so‘rov bazani matn fayliga aylantirmaydi va tezlikni sun'iy oshirmaydi; SQL da esa OR mavjud. Uning kuchi shundaki, foydalanuvchi kiritgan matn hech qachon buyruq sifatida talqin qilinmaydi.
:::

## Vazifa 4: Qatlamli kiritish tekshiruvi (Defense in Depth)

Parametrli so‘rov — eng asosiy qalqon, ammo tajribali himoyachilar bitta chora bilan cheklanmaydi. Saytga kelayotgan har bir maydon uchun bir nechta himoya qatlami qo‘yiladi. Birinchi qatlam — **tur va uzunlik tekshiruvi**: agar maydon yoshni bildirsa, server faqat butun son (`13..17`) qabul qilishi, qidiruv satri esa masalan 100 ta belgidan oshmasligi kerak.

Ikkinchi qatlam — **ruxsat ro‘yxati (allowlist)**: agar saralash turi faqat `nomi` yoki `sana` bo‘lishi mumkin bo‘lsa, server boshqa har qanday qiymatni darhol rad etadi (`400 Bad Request`). Uchinchi qatlam — **xato xabarlarini yashirish**: agar bazada nosozlik chiqsa, foydalanuvchiga baza jadval nomi va ichki SQL xatosi emas, balki «Qidiruvda xatolik yuz berdi» degan umumiy xabar ko‘rsatiladi. To‘rtinchi qatlam — **eng kam huquq qoidasi**: kitob qidiruvchi sahifa bazaga faqat o‘qish (`SELECT`) huquqi bilan ulanadi, jadval o‘chirish huquqiga ega bo‘lmaydi.

::diagram tree
id: input-defense
title: Kiritish tekshiruvi qatlamlari
description: Bir nechta oddiy qoida birgalikda ilovani mustahkam himoyalaydi.
children:
  - id: param
    title: Parametrli so‘rov
    description: Kod va qiymatni qat'iy ajratuvchi asosiy himoya.
  - id: allowlist
    title: Ruxsat ro‘yxati va tur tekshiruvi
    description: Faqat kutilgan format, uzunlik va qiymatlarni qabul qilish.
  - id: errors
    title: Umumiy xato xabari
    description: Ichki SQL xatosi va jadval nomlarini ekranga chiqarmaslik.
  - id: privilege
    title: Eng kam huquq
    description: Ilova bazada faqat o‘ziga zarur amallargagina ruxsat olishi.
::end

:::simpler
Kiritish tekshiruvi aeroport nazoratiga o‘xshaydi: chipta tekshiriladi (ruxsat ro‘yxati), yuk o‘lchami qaraladi (uzunlik), xodim faqat o‘z bo‘limiga kiradi (eng kam huquq) va qoida qat'iy ishlaydi.
:::

:::question
prompt: Nima uchun ma'lumotlar bazasida xato yuz berganda server foydalanuvchi ekraniga to‘liq SQL xato matnini chiqarmasligi kerak?
options:
  - Chunki uzun xato matni monitorni kuydirib qo‘yadi
  - Chunki ichki SQL xatosi jadval nomlari va baza tuzilishini oshkor qilib qo‘yishi mumkin
  - Chunki brauzer inglizcha xato xabarlarini ko‘rsata olmaydi
  - Chunki xato chiqsa parollar avtomatik o‘zgarib ketadi
answer: Chunki ichki SQL xatosi jadval nomlari va baza tuzilishini oshkor qilib qo‘yishi mumkin
explanation: SQL xatosi monitorni kuydirmaydi, parolni o‘zgartirmaydi va brauzer uni ko‘rsata oladi. Muammo shundaki, batafsil baza xatosi hujumchiga qaysi baza dasturi va qaysi jadvallar ishlatilayotganini aytib beradi.
:::

## Vazifa 5: Server loglarida SQL inyeksiya izlarini topish

Himoyachilar (masalan, [[soc]] tahlilchilari) [[sql-inyeksiya]] urinishlarini ko‘pincha serverning `access.log` jurnalidan payqashadi. Oddiy qidiruv so‘rovi `/qidiruv?q=fizika 200` ko‘rinishida bo‘ladi va hech qanday baza xatosi chiqarmaydi. Shubhali urinishlarda esa URL ichida `UNION`, `SELECT`, `--` yoki `%27` (URL kodlangan yakka tirnoq belgisi `'`) kabi noodatiy belgilar paydo bo‘ladi; agar server zaif bo‘lsa va so‘rov sintaksisi buzilsa, ko‘pincha `500` (server ichki xatosi) holat kodi qayd etiladi.

Yangi o‘rganuvchilar ko‘pincha `500` xatosini shunchaki «internet uzilib qoldi» deb e'tiborsiz qoldirishadi. Aslida esa qidiruv yoki kirish sahifasida ketma-ket `500` xatolari chiqishi baza so‘rovi sinayotganidan va kimdir kiritish maydonini tekshirayotganidan jiddiy signal beradi. Terminalda `grep " 500"` buyrug‘i yordamida minglab oddiy `200` qatorlari orasidan aynan xato chiqargan shubhali so‘rovlarni bir zumda ajratib olishingiz mumkin.

Agar bunday qatorlarni ko‘rsangiz, darhol o‘sha `/qidiruv` sahifasining server kodini tekshirib, unda [[parametrli-sorov]] ishlatilganiga ishonch hosil qilish kerak. Keling, kutubxona qidiruv serveridan olingan namuna `qidiruv.log` faylini yaratib tekshiramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "192.0.2.14 GET /qidiruv?q=fizika 200" > qidiruv.log
    note: oddiy qidiruv yozuvi
  - cmd: echo "198.51.100.88 GET /qidiruv?q=a%27+OR+1=1 500" >> qidiruv.log
    note: birinchi shubhali urinish (500 xato)
  - cmd: echo "198.51.100.88 GET /qidiruv?q=UNION+SELECT 500" >> qidiruv.log
    note: ikkinchi shubhali urinish (500 xato)
  - cmd: grep " 500" qidiruv.log
    out: |-
      198.51.100.88 GET /qidiruv?q=a%27+OR+1=1 500
      198.51.100.88 GET /qidiruv?q=UNION+SELECT 500
    note: barcha 500 xatoli shubhali urinishlar alohida ko‘rindi
::end

:::simpler
Logdagi `%27` belgisi tirnoq (`'`) ning URL ko‘rinishidir. `grep " 500"` bilan xato bergan qatorlarni ajratsangiz, qaysi manzildan g‘alati qidiruvlar kelayotganini darhol ko‘rasiz.
:::

:::terminal-task
instruction: Terminalda `echo -e "192.0.2.14 GET /qidiruv?q=fizika 200\n198.51.100.88 GET /qidiruv?q=a%27+OR+1=1 500\n198.51.100.88 GET /qidiruv?q=UNION+SELECT 500" > qidiruv.log` buyrug‘ini bajaring, so‘ng `grep " 500" qidiruv.log` bilan xato qatorlarini chiqaring.
matchCommand: ^grep\s+['"]?\s*500['"]?\s+['"]?qidiruv\.log['"]?(?:\s*\|.*)?$
checkFile: ~/qidiruv.log
:::

## Vazifa 6: Shubhali manzilni quvur bilan hisoblash

Katta jurnalda bir nechta foydalanuvchi va tashqi IP manzillar aralashib keladi. Shunchaki `grep " 500"` natijasiga qarab qaysi manzil eng ko‘p xato keltirib chiqarayotganini ko‘z bilan sanash qiyin. Shuning uchun tahlilchilar to‘rtta buyruqni [[quvur]] (`|`) bilan zanjirlab, bir soniyada aniq hisobot olishadi:
1. `grep " 500" qidiruv.log` — faqat 500 xatoli shubhali qatorlarni ajratadi.
2. `cut -d ' ' -f 1` — har qatordan bo‘sh joy bo‘yicha 1-ustunni (IP manzilni) kesib oladi.
3. `sort` — bir xil IP manzillarni yonma-yon tizadi (bu qadamsiz `uniq -c` tarqoq qatorlarni qo‘sha olmaydi).
4. `uniq -c` — har bir IP manzil necha marta uchraganini aniq sanab beradi.

Yangi o‘rganuvchilar ba'zan shubhali IP ni bloklash bilan muammo butunlay hal bo‘ldi deb o‘ylashadi. Aslida IP ni cheklash faqat vaqtinchalik yordam beradi, chunki hujumchi boshqa manzildan yana urinishi mumkin; haqiqiy yakuniy himoya esa dasturchiga xabar berib, zaif sahifani [[parametrli-sorov|parametrli so‘rovga]] o‘tkazishdir. Quyidagi misolni sinab ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep " 500" qidiruv.log | cut -d ' ' -f 1 | sort | uniq -c
    out: "2 198.51.100.88"
    note: bitta manzildan 2 ta baza xatosi chiqqani aniqlandi
::end

:::simpler
`grep` kerakli xatoni oladi, `cut` faqat IP manzilni qoldiradi, `sort | uniq -c` esa har bir IP necha marta xato chiqarganini sanab beradi.
:::

:::terminal-task
instruction: Avvalgi `qidiruv.log` faylida `grep " 500" qidiruv.log | cut -d ' ' -f 1 | sort | uniq -c` quvurini bajarib, xato keltirib chiqargan IP manzilni sanang.
matchCommand: (?:^|\|\s*)uniq\s+-c$
checkFile: ~/qidiruv.log
:::

## Vazifa 7: Kichik ish: Kutubxona qidiruv kodini tekshirish

Dasturchi sizga kutubxona qidiruv funksiyasining ikkita variantini ko‘rsatib, qaysi biri xavfsiz ekanini so‘radi.

- **A variant**: Dasturchi qidiruv satridan `SELECT` so‘zini olib tashlaydi, keyin esa `"SELECT nomi FROM kitoblar WHERE nomi = '" + qidiruv + "'"` ko‘rinishida matnni to‘g‘ridan-to‘g‘ri SQL ga ulaydi; xato chiqsa to‘liq baza xatosini ekranga chiqaradi.
- **B variant**: Dasturchi qidiruv matni uzunligini 80 belgigacha cheklaydi, so‘rovni `SELECT nomi FROM kitoblar WHERE nomi = ?` shablonida parametrli usulda bajaradi, bazaga faqat o‘qish huquqli hisobdan ulanadi va xato chiqsa foydalanuvchiga umumiy xabar ko‘rsatib, texnik tafsilotni faqat server logiga yozadi.

A variant bir qarashda himoyaga o‘xshasa ham zaif: `select` kichik harfda yozilsa yoki `OR` sharti ishlatilsa filtr ishlamaydi, ustiga-ustak ekranga chiqqan baza xatosi ichki ma'lumotni oshkor qiladi. B variant esa barcha qatlamlarni to‘g‘ri birlashtirgan: parametrli so‘rov inyeksiyani yopadi, uzunlik cheklovi ortiqcha yuklamani to‘sadi, eng kam huquq va umumiy xato xabari esa qo‘shimcha xavfsizlik yaratadi.

::compare
leftTitle: A variant (Zaif)
rightTitle: B variant (Xavfsiz)
rows:
  - label: SQL tuzilishi
    left: Matnni + bilan ulaydi
    right: Parametrli so‘rov (?) ishlatadi
    diff: true
  - label: Filtrlash usuli
    left: Faqat bitta so‘zni o‘chiradi (qora ro‘yxat)
    right: Uzunlik va tur tekshiruvi bilan cheklaydi
    diff: true
  - label: Xato xabari
    left: Ichki SQL xatosini ekranga chiqaradi
    right: Umumiy xabar berib, tafsilotni logga yozadi
    diff: true
  - label: Baza huquqi
    left: Cheklanmagan
    right: Faqat o‘qish (eng kam huquq)
    diff: true
::end

:::simpler
Bir nechta yomon so‘zni taqiqlash yirtiq devorga qog‘oz yopishtirishga o‘xshaydi. Parametrli so‘rov esa devorni mustahkam g‘ishtdan qayta qurishdir.
:::

:::question
prompt: Kutubxona qidiruv sahifasi uchun nima sababdan B variant xavfsiz, A variant esa zaif hisoblanadi?
options:
  - Chunki B variant parametrli so‘rov, uzunlik cheklovi, eng kam huquq va umumiy xato xabaridan foydalanadi
  - Chunki A variantda kitoblar jadvali mavjud emas
  - Chunki B variant foydalanuvchidan qidiruv matnini qabul qilmaydi
  - Chunki A variant HTTPS dan foydalanishni taqiqlaydi
answer: Chunki B variant parametrli so‘rov, uzunlik cheklovi, eng kam huquq va umumiy xato xabaridan foydalanadi
explanation: Ikkala variant ham kitoblar jadvalidan qidiruv qiladi va HTTPS ga to‘g‘ridan-to‘g‘ri bog‘liq emas. B variant parametrli so‘rov orqali kod va ma'lumotni ajratgani hamda qo‘shimcha himoya qatlamlarini qo‘llagani uchun xavfsizdir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz [[sql-inyeksiya]] qanday paydo bo‘lishini va uni qanday to‘xtatishni o‘rgandingiz. Muammoning ildizi doim bitta: foydalanuvchi kiritgan matnni tekshirmasdan `+` belgisi bilan to‘g‘ridan-to‘g‘ri [[sql]] buyrug‘iga ulash, natijada oddiy ma'lumot baza buyrug‘iga aylanib ketadi. Asosiy va yagona ishonchli yechim ham aniq — [[parametrli-sorov]] (Prepared Statement), chunki u buyruq qolipini oldindan muhrlab, foydalanuvchi qiymatini alohida uzatadi.

Bitta so‘zni (`SELECT` yoki `OR` ni) matndan o‘chirib tashlash (qora ro‘yxat) ishonchli himoya bermaydi, aksincha oddiy ismlarni ham buzadi. Parametrli so‘rovga qo‘shimcha ravishda kiritilgan ma'lumotning turi va uzunligini tekshirish, ruxsat ro‘yxatidan (allowlist) foydalanish, ichki baza xatolarini foydalanuvchi ekraniga chiqarmaslik, bazaga eng kam huquq bilan ulanish va server loglarini `grep`/`cut`/`sort`/`uniq` yordamida kuzatish ilovani har tomonlama mustahkamlaydi. Keyingi darsda foydalanuvchi kiritgan matn bazaga emas, boshqa foydalanuvchining brauzeriga yetib borganda yuzaga keladigan XSS hamda ruxsat nazorati (IDOR) muammolarini o‘rganasiz.

:::simpler
Hech qachon foydalanuvchi matnini SQL buyrug‘iga `+` bilan ulamang. Har doim parametrli so‘rov ishlating va kiruvchi ma'lumot formatini serverda tekshiring.
:::

:::question
prompt: Serverda SQL inyeksiya zaifligining oldini olish uchun eng ishonchli dasturlash usuli qaysi?
options:
  - Foydalanuvchi kiritgan matndan faqat `SELECT` so‘zini olib tashlash
  - Parametrli so‘rov (Prepared Statement) dan foydalanish
  - Qidiruv oynasini HTML da `hidden` qilib qo‘yish
  - Barcha foydalanuvchilarga bazani tahrirlash huquqini berish
answer: Parametrli so‘rov (Prepared Statement) dan foydalanish
explanation: Bitta so‘zni olib tashlash oson chetlab o‘tiladi, maydonni yashirish himoya bermaydi, ortiqcha huquq berish esa xavfni kuchaytiradi. Faqat parametrli so‘rov SQL buyrug‘i va foydalanuvchi ma'lumotini ishonchli ajratadi.
:::
