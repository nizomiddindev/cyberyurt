---
id: xss-va-ruxsatlar
title: XSS va kirish ruxsatlari
pathId: veb-xavfsizlik
pathTitle: Veb xavfsizligi
pathOrder: 3
moduleId: veb-himoya
moduleTitle: Veb ilova himoyasi
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - kiritish-tekshiruvi
hasTerminal: true
---

## Senariy

Maktab dasturlash forumida (`forum-klubi.example`) yangi izoh va profil sahifalari ochilgan kunning o‘zida ikki g‘alati holat yuz berdi:

::scene chat
title: Forum sinov guruhi
subtitle: 14 a'zo
time: "17:40"
messages:
  - from: Sardor
    text: "Men yangi mavzuni ochsam, ekranda o‘z-o‘zidan ogohlantirish oynachasi chiqib qoldi!"
  - from: Madina
    text: "Men esa o‘z profilim manzilidagi id=14 ni tasodifan id=15 qilib yozib qo‘ysam, boshqa o‘quvchining shaxsiy qaydlari ochilib ketdi."
  - from: Ustoz Kamol
    text: Ikkala sahifani vaqtincha yopdik. Bugun aynan shu ikki zaiflikni qanday tuzatishni ko‘rib chiqamiz.
  - from: Siz
    me: true
    text: Birinchisi izoh ekranlanmagani (XSS), ikkinchisi esa server egasini tekshirmagani (IDOR).
::end

Veb-ilova xavfsizligi faqat ma'lumotlar bazasini himoyalash bilan tugamaydi. Sayt boshqa foydalanuvchilar ko‘radigan matnni qanday chiqarishi va har bir so‘rovda «bu odamga ushbu ma'lumotni ko‘rish mumkinmi?» degan savolni tekshirishi ham juda muhim. Bu darsda siz [[xss]], [[ekranlash]], [[csp]], [[avtorizatsiya]] va [[idor]] tushunchalarini hamda ularning aniq himoya usullarini o‘rganasiz.

## Vazifa 1: XSS (Cross-Site Scripting) nima va u qanday ishlaydi?

[[xss]] — bu foydalanuvchi kiritgan matn tozalanmasdan va ekranlanmasdan veb-sahifaga chiqarilganda, o‘sha matn ichidagi [[javascript]] kodi boshqa foydalanuvchining [[brauzer|brauzerida]] bajarilib ketish zaifligidir. Boshqacha aytganda, [[sql-inyeksiya]] ma'lumotlar bazasini adashtirsa, XSS foydalanuvchining brauzerini adashtiradi.

Tasavvur qiling, forum izoh qoldirish formasida sizning xabaringizni bazaga saqlaydi va boshqa o‘quvchi sahifani ochganda xuddi shu matnni to‘g‘ridan-to‘g‘ri [[html]] ichiga joylaydi. Agar izoh oddiy `Ajoyib dars!` matni bo‘lsa, muammo yo‘q. Ammo izoh ichida `<script>...</script>` kabi HTML teglari bo‘lsa va sayt ularni zararsizlantirmasa, sahifani ochgan har bir kishining brauzeri bu tegni haqiqiy sahifa kodi deb qabul qilib bajarib yuboradi.

Bunday skript sahifa nomidan ishlaydi: u sahifa ko‘rinishini o‘zgartirishi, foydalanuvchini soxta sahifaga yo‘naltirishi yoki agar [[cookie]] `HttpOnly` bilan himoyalanmagan bo‘lsa, sessiya ma'lumotini o‘qib olishi mumkin. Yangi o‘rganuvchilar ko‘pincha XSS ni faqat kichik ogohlantirish oynachasi (`alert`) chiqarish deb o‘ylashadi; aslida `alert` shunchaki xavfsiz sinov belgisi, haqiqiy xavf esa begona kod sizning brauzeringizda sayt nomidan harakat qila olishidadir.

::diagram flow
- Foydalanuvchi forumga maxsus HTML tegli izoh yuboradi
- Zaif server izohni ekranlamasdan saqlaydi va sahifaga qo‘shadi
- Boshqa o‘quvchi shu forum sahifasini brauzerda ochadi
- Brauzer izohdagi tegni haqiqiy skript deb bajarib yuboradi
::end

:::simpler
XSS — sinf e'lonlar taxtasiga oddiy xabar o‘rniga bajariladigan buyruq ilib qo‘yishga o‘xshaydi. Uni o‘qigan har bir kishining brauzeri buyruqni maktab rahbariyati bergan deb o‘ylab bajarib yuboradi.
:::

:::question
prompt: XSS (Cross-Site Scripting) zaifligida zararli skript aynan qayerda bajariladi?
options:
  - Ma'lumotlar bazasi serverining qattiq diskida
  - DNS serverining domen kesh xotirasida
  - Zaif sahifani ochgan foydalanuvchining brauzerida
  - Uy Wi-Fi marshrutizatorining ichki xotirasida
answer: Zaif sahifani ochgan foydalanuvchining brauzerida
explanation: XSS baza, DNS yoki marshrutizatorda emas, balki aynan zaif sahifani ko‘rayotgan jabrlanuvchining brauzerida bajariladi, chunki brauzer sahifa bilan kelgan JavaScript kodiga ishonadi.
:::

## Vazifa 2: XSS turlari — saqlangan, aks ettirilgan va DOM

XSS bitta shaklda uchramaydi; himoyachilar uni qayerdan kelishiga qarab uch guruhga ajratishadi. Birinchisi — **saqlangan (Stored) XSS**: zararli matn forum izohi, profil tavsifi yoki e'lon sifatida server bazasiga yozilib qoladi. Keyin o‘sha sahifani ochgan har bir foydalanuvchi ta'sirga uchraydi. Dars boshidagi forum voqeasi aynan shu turga misol.

Ikkinchisi — **aks ettirilgan (Reflected) XSS**: bunda zararli matn bazaga saqlanmaydi, balki URL [[parametr|parametri]] orqali keladi (masalan, qidiruv sahifasi `?q=...` qiymatini «Siz ... so‘zini qidirdingiz» deb to‘g‘ridan-to‘g‘ri ekranga chiqarganda). Hujumchi bunday havolani [[fishing]] xati orqali yuboradi va kim uni bossa, o‘sha foydalanuvchining brauzerida skript ishga tushadi.

Uchinchisi — **DOM XSS**: bunda server hatto zararli matnni sahifaga qo‘shmagan bo‘ladi, lekin sahifaning o‘zidagi [[javascript]] kodi URL dagi qiymatni olib, xavfli `innerHTML` orqali sahifaga yozib qo‘yadi. Uchala turda ham ildiz bitta — ishonchsiz matn oddiy matn emas, bajariladigan HTML/JS sifatida ko‘rsatilgan.

::diagram tree
id: xss-types
title: XSS zaifligining uch turi
description: Skript sahifaga qaysi yo‘l bilan kirishiga qarab farqlanadi.
children:
  - id: stored
    title: Saqlangan (Stored XSS)
    description: Izoh yoki profil sifatida bazada saqlanadi va sahifani ochgan hammaga ta'sir qiladi.
  - id: reflected
    title: Aks ettirilgan (Reflected XSS)
    description: URL parametri orqali kelib, darhol javob sahifasida aks etadi.
  - id: dom
    title: DOM XSS
    description: Brauzerdagi JavaScript ishonchsiz qiymatni innerHTML kabi xavfli usul bilan sahifaga yozadi.
::end

:::simpler
Saqlangan XSS — devorga yozib qoldirilgan xavfli yozuv (hamma o‘qiydi). Aks ettirilgan XSS — konvertda yuborilgan va ochgan odamgina ko‘radigan tuzoq. DOM XSS — brauzerning o‘z yordamchisi xatni tekshirmay ekranga yopishtirishi.
:::

:::question
prompt: Forum izohi bazada saqlanib, o‘sha mavzuni ochgan har bir o‘quvchining brauzerida skript ishga tushishiga olib keladigan XSS turi qaysi?
options:
  - Aks ettirilgan (Reflected) XSS
  - Saqlangan (Stored) XSS
  - Faqat DOM (Brauzer) XSS
  - HTTP Sarlavha XSS
answer: Saqlangan (Stored) XSS
explanation: HTTP Sarlavha XSS degan tur yo‘q. Aks ettirilgan va DOM XSS bazada saqlanmaydi, faqat maxsus havola yoki brauzer kodi orqali ishlaydi. Bazaga yozilib, sahifani ochgan barcha foydalanuvchilarga ta'sir qiladigan tur — Saqlangan (Stored) XSS.
:::

## Vazifa 3: XSS dan himoya — ekranlash, xavfsiz API va CSP

XSS ni to‘xtatishning asosiy va eng ishonchli usuli — [[ekranlash]] (Output Escaping). Ekranlash jarayonida matndagi maxsus HTML belgilari xavfsiz kodlarga almashtiriladi: `<` belgisi `&lt;` ga, `>` belgisi `&gt;` ga, `&` esa `&amp;` ga, `"` esa `&quot;` ga aylanadi. Shunda brauzer `<script>` matnini bajariladigan teg sifatida emas, balki ekrandagi oddiy harflar sifatida ko‘rsatadi.

Zamonaviy veb-freymvorklar matnni odatiy holatda avtomatik ekranlaydi; oddiy JavaScript da esa xavfli `element.innerHTML = matn` o‘rniga doim xavfsiz `element.textContent = matn` ishlatish kerak. Bundan tashqari, ikkita qo‘shimcha qalqon ham muhim: birinchisi — server javobida [[csp|Content-Security-Policy]] sarlavhasini yoqish (u noma'lum ichki skriptlarni bloklaydi), ikkinchisi esa sessiya cookiesida `HttpOnly` bayrog‘ini yoqib qo‘yish (skript ishga tushgan taqdirda ham sessiya cookieni o‘qiy olmasin).

Yangi dasturchilar ko‘pincha faqat `<script>` so‘zini o‘chirib tashlash yetarli deb o‘ylashadi. Bu ham qora ro‘yxat xatosi: HTML da rasmlar yoki tugmalar ichida ham kod chaqiruvchi atributlar mavjud. Shuning uchun barcha maxsus belgilarni to‘liq ekranlash va `textContent` dan foydalanish shart.

::compare
leftTitle: Xavfli chiqarish
rightTitle: Xavfsiz chiqarish
rows:
  - label: JavaScript usuli
    left: element.innerHTML = izoh
    right: element.textContent = izoh
    diff: true
  - label: "< belgisi qanday chiqadi"
    left: HTML tegi boshlanishi sifatida
    right: "&lt; — oddiy matn belgisi sifatida"
    diff: true
  - label: Qo‘shimcha qalqon
    left: CSP va HttpOnly yo‘q
    right: CSP sarlavhasi + HttpOnly cookie
    diff: true
  - label: Natija
    left: Skript brauzerda bajariladi
    right: Matn zararsiz harf bo‘lib ko‘rinadi
    diff: true
::end

:::simpler
Ekranlash — qaychini qopqog‘iga solib berishga o‘xshaydi: `<script>` ekranda shunchaki yozuv bo‘lib ko‘rinadi, lekin hech qanday dastur ishga tushmaydi.
:::

:::question
prompt: JavaScript orqali foydalanuvchi kiritgan izohni sahifaga xavfsiz chiqarish uchun qaysi usul to‘g‘ri?
options:
  - element.innerHTML = izoh
  - Izohni Base64 ga o‘tkazib URL ga qo‘yish
  - Izoh ichidan faqat bo‘sh joylarni o‘chirish
  - element.textContent = izoh
answer: element.textContent = izoh
explanation: innerHTML kiritilgan matnni HTML kodi sifatida tahlil qilib XSS ga yo‘l ochadi; Base64 va bo‘sh joy o‘chirish XSS ni to‘xtatmaydi. textContent esa har qanday belgini faqat oddiy matn sifatida ko‘rsatadi.
:::

## Vazifa 4: Autentifikatsiya, avtorizatsiya va IDOR zaifligi

Endi forumdagi ikkinchi voqeaga — `id=14` ni `id=15` ga almashtirganda boshqa o‘quvchining shaxsiy qaydlari ochilib qolganiga o‘tamiz. Bu yerda ikkita o‘xshash, ammo mutlaqo boshqa tushunchani ajratish kerak: [[autentifikatsiya]] va [[avtorizatsiya]]. Autentifikatsiya — «siz kimsiz?» savoliga javob (login va parol orqali kirish). Avtorizatsiya esa — «sizga aynan shu fayl yoki sahifaga ruxsat bormi?» savoliga javobdir.

Ko‘plab yangi dasturchilar foydalanuvchi tizimga kirganini (autentifikatsiyani) tekshiradi-yu, lekin so‘ralgan obyekt haqiqatan o‘sha foydalanuvchiga tegishli ekanini (avtorizatsiyani) tekshirishni unutadi. Natijada [[idor]] (Insecure Direct Object Reference) zaifligi tug‘iladi: URL da `/qaydlar?id=14` yozilgan bo‘lsa, `14` ni `15` ga o‘zgartirish bilan boshqa birovning yopiq qaydiga kirib qolish mumkin bo‘ladi.

Yana bir keng tarqalgan xato — oddiy foydalanuvchilar ko‘radigan sahifada «O‘chirish» tugmasini shunchaki yashirib qo‘yish, lekin serverda «haqiqatan egasimi yoki adminmi?» degan tekshiruvni yozmaslikdir. Himoyaning yagona to‘g‘ri yo‘li: server har bir so‘rovda foydalanuvchi ID sini URL dan emas, ishonchli [[sessiya|sessiyadan]] oladi va so‘ralgan yozuvning `egasi_id === joriy_foydalanuvchi_id` ekanini qat'iy tekshiradi; mos kelmasa `403 Forbidden` qaytaradi.

::steps
- title: 1. Foydalanuvchini sessiyadan aniqlash
  body: Server so‘rov yuboruvchi kimligini URL parametriga emas, faqat imzolangan sessiya cookiesiga qarab oladi.
- title: 2. Yozuv egasini tekshirish
  body: Bazadan olingan 15-qaydning egasi joriy foydalanuvchi ekani yoki ruxsati borligi tekshiriladi.
- title: 3. Mos kelmasa rad etish
  body: Agar 15-qayd boshqa o‘quvchiga tegishli bo‘lsa, server ma'lumotni bermaydi va 403 Forbidden qaytaradi.
- title: 4. Taxmin qilinmas ID ishlatish
  body: Qo‘shimcha chora sifatida ketma-ket 14, 15 o‘rniga tasodifiy uzun UUID identifikatorlardan foydalanish foydali.
::end

:::simpler
Autentifikatsiya — maktabga guvohnoma bilan kirish. Avtorizatsiya — faqat o‘z shkafingizni ochish huquqi. IDOR esa maktabga kirgan har kim qo‘shni shkaf raqamini aytib uni ochib olaverishidir.
:::

:::question
prompt: Foydalanuvchi o‘z hisobiga kirib, `/profil?id=14` manzilini `/profil?id=15` ga o‘zgartirganda boshqa foydalanuvchining shaxsiy qaydlarini ko‘ra olsa, serverda qaysi tekshiruv yetishmayapti?
options:
  - Serverda avtorizatsiya (egasi tekshiruvi)
  - Domen nomini IP ga aylantiruvchi DNS tarjimasi
  - Sahifadagi rasmlarning hajmini kichraytirish
  - Brauzerda sahifa shriftini to‘liq yuklash
answer: Serverda avtorizatsiya (egasi tekshiruvi)
explanation: DNS, rasm hajmi va shriftlar kirish ruxsatiga aloqador emas. Foydalanuvchi tizimga kirgan bo‘lsa ham, server so‘ralgan 15-yozuv unga tegishli ekanini (avtorizatsiyani) tekshirmagani uchun IDOR zaifligi yuzaga kelgan.
:::

## Vazifa 5: Terminalda izoh jurnalidan XSS urinishlarini topish

Endi himoyachi sifatida forum izohlari saqlangan kichik `izohlar.log` faylini tekshirib ko‘ramiz. Sayt ishlab turgan paytda ba'zi foydalanuvchilar yoki avtomatik botlar izoh maydoniga `<script>` kabi [[html]] teglarini yuborib, sayt [[ekranlash]] qilyaptimi-yo‘qmi tekshirishga urinishadi. Agar saytda to‘g‘ri ekranlash va [[csp]] yoqilgan bo‘lsa, bu matn zararsiz harf bo‘lib ko‘rinadi; lekin server [[log]] faylida bunday urinishlar qayd etilganini ko‘rib, sahifani qayta sinovdan o‘tkazish muhimdir.

Yangi o‘rganuvchilar ko‘pincha terminalda `<` va `>` belgilarini qo‘shtirnoqsiz yozib qo‘yishadi (`grep <script> izohlar.log`). Bu jiddiy xato: terminalda `>` belgisi faylga yozish ([[yonaltirish]]) buyrug‘i hisoblanadi. Shuning uchun HTML teglarini `grep` da qidirayotganda ularni albatta qo‘shtirnoq ichiga olib (`grep "<script>" izohlar.log`) yozish shart.

Keling, terminalda `izohlar.log` faylini yaratamiz va qo‘shtirnoq ichidagi `grep "<script>"` yordamida shubhali izoh qatorlarini ajratamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: |-
      echo "17:31 ali: Dars tushunarli ekan" > izohlar.log
    note: oddiy izoh qatori yozildi
  - cmd: |-
      echo "17:33 nomalum: <script>alert(1)</script>" >> izohlar.log
    note: skript tegli shubhali izoh qo‘shildi
  - cmd: |-
      echo "17:36 nomalum: Salom <script>sinov</script>" >> izohlar.log
    note: ikkinchi shubhali izoh qo‘shildi
  - cmd: grep "<script>" izohlar.log
    out: |-
      17:33 nomalum: <script>alert(1)</script>
      17:36 nomalum: Salom <script>sinov</script>
    note: ikkita izohda skript tegi yuborilgani darhol aniqlandi
::end

:::simpler
`grep "<script>"` buyrug‘i yuzlab oddiy izohlar ichidan faqat skript tegi yuborilgan shubhali qatorlarni bir soniyada ko‘rsatadi.
:::

:::terminal-task
instruction: |-
  Terminalda `echo -e "17:31 ali: Dars juda tushunarli ekan\n17:33 nomalum: <script>alert(1)</script>\n17:35 madina: Rahmat ustoz\n17:36 nomalum: Salom <script>sinov</script>" > izohlar.log` buyrug‘i bilan fayl yarating, so‘ng `grep "<script>" izohlar.log` bilan shubhali izohlarni toping.
matchCommand: ^grep\s+['"]?<script>['"]?\s+['"]?izohlar\.log['"]?(?:\s*\|.*)?$
checkFile: ~/izohlar.log
:::

## Vazifa 6: Logda ketma-ket IDOR tekshiruvini payqash

[[idor]] zaifligini izlayotgan shubhali so‘rovlar ham server jurnalida o‘ziga xos aniq iz qoldiradi: oddiy o‘quvchi faqat o‘zining bitta profil sahifasini ochadi, lekin begona ma'lumotlarni yig‘moqchi bo‘lgan skript bitta [[ip-manzil|IP manzildan]] bir necha soniya ichida ketma-ket `/profil?id=101`, `/profil?id=102`, `/profil?id=103` kabi o‘nlab so‘rovlar yuboradi.

Agar serverda [[avtorizatsiya]] to‘g‘ri ishlasa, begona ID larga qilingan barcha so‘rovlar `403` qaytaradi. Ammo jurnalda bitta manzildan ketma-ket turli profil ID lariga `200 OK` qaytganini ko‘rsangiz, bu jiddiy ma'lumot sizishining bevosita dalilidir. Yangi o‘rganuvchilar bu yerda bitta kichik terminal tuzog‘iga tushishadi: `grep` shablonida `?` belgisi maxsus qidiruv belgisi bo‘lgani uchun `grep "/profil?id="` kutilgan natijani bermaydi; shuning uchun `grep "/profil"` deb toza yo‘l bo‘yicha filtrlash ishonchliroq.

Terminalda `profil.log` faylini yaratib, `grep "/profil"` va `wc -l` quvuri bilan profil so‘rovlari sonini hisoblaymiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "203.0.113.45 GET /profil?id=101 200" > profil.log
    note: 101-profil so‘rovi yozildi
  - cmd: echo "203.0.113.45 GET /profil?id=102 200" >> profil.log
    note: 102-profil so‘rovi qo‘shildi
  - cmd: echo "192.0.2.20 GET /bosh-sahifa 200" >> profil.log
    note: oddiy bosh sahifa tashrifi
  - cmd: echo "203.0.113.45 GET /profil?id=103 200" >> profil.log
    note: 103-profil so‘rovi qo‘shildi
  - cmd: grep "/profil" profil.log | wc -l
    out: "3"
    note: bitta manzil 3 ta ketma-ket profil ID sini tekshirgan va barchasi 200 qaytargan
::end

:::simpler
Bir odam qisqa vaqtda `id=101`, `102`, `103` deb ketma-ket barcha profillarni ochib chiqsa va server `200` qaytarsa, bu ruxsat tekshiruvi yo‘qligining aniq dalilidir.
:::

:::terminal-task
instruction: Terminalda `echo -e "203.0.113.45 GET /profil?id=101 200\n203.0.113.45 GET /profil?id=102 200\n192.0.2.20 GET /bosh-sahifa 200\n203.0.113.45 GET /profil?id=103 200" > profil.log` buyrug‘ini bajaring, keyin `grep "/profil" profil.log | wc -l` bilan ketma-ket profil so‘rovlarini sanang.
matchCommand: (?:^|\|\s*)wc\s+-l$
checkFile: ~/profil.log
:::

## Vazifa 7: Kichik ish: Forumdagi ikki zaiflikni yopish rejasi

`forum-klubi.example` saytining dasturchisi sizdan ikkala muammoni tuzatish rejasini tekshirib berishni so‘radi. Dasturchida quyidagi ikkita kod bo‘lagi bor:
1. Izohlarni ko‘rsatishda: `izohQutisi.innerHTML = foydalanuvchiIzohi;` va saytda `Content-Security-Policy` ham, cookieda `HttpOnly` ham yo‘q.
2. Shaxsiy qaydlarni ochishda: server `GET /qayd?id=15` kelganda faqat «foydalanuvchi kirganmi?» deb tekshiradi va bazadan `SELECT matn FROM qaydlar WHERE id = ?` bilan 15-qaydni qaytarib beradi (qayd egasi kim ekanini solishtirmaydi).

E'tibor bering: 2-bo‘lakda parametrli so‘rov (`?`) bor, ya'ni SQL inyeksiya yo‘q, **ammo** IDOR zaifligi bor. Chunki so‘rovda `AND egasi_id = ?` (joriy sessiya egasi) sharti yo‘q. 1-bo‘lakda esa `innerHTML` tufayli saqlangan XSS ochiq turibdi.

To‘liq tuzatish uchun ikki aniq o‘zgarish kerak: birinchidan, `innerHTML` ni `textContent` ga (yoki server tomonida to‘liq HTML ekranlashga) almashtirish, `CSP` va `HttpOnly` ni yoqish; ikkinchidan, qayd so‘roviga `AND egasi_id = ?` shartini qo‘shib, `egasi_id` ni faqat server sessiyasidan olish va mos kelmasa `403` qaytarish.

::compare
leftTitle: Eski (Zaif) kod
rightTitle: Tuzatilgan (Xavfsiz) kod
rows:
  - label: Izohni chiqarish
    left: izohQutisi.innerHTML = izoh
    right: izohQutisi.textContent = izoh (+ CSP)
    diff: true
  - label: Cookie himoyasi
    left: HttpOnly bayrog‘i yo‘q
    right: HttpOnly; Secure; SameSite=Lax
    diff: true
  - label: Qayd so‘rovi
    left: WHERE id = ? (egasi tekshirilmaydi)
    right: WHERE id = ? AND egasi_id = ? (sessiyadan)
    diff: true
  - label: Begona ID so‘ralganda
    left: 200 OK bilan begona qayd chiqadi
    right: 403 Forbidden qaytariladi
    diff: true
::end

:::simpler
Parametrli so‘rov SQL inyeksiyani yopadi, lekin «bu qayd haqiqatan siznikimi?» degan savolni o‘zi tekshirmaydi. Har bir zaiflikning o‘z alohida qulfi bor: XSS uchun ekranlash, IDOR uchun egasini tekshirish.
:::

:::question
prompt: Forumdagi `SELECT matn FROM qaydlar WHERE id = ?` so‘rovi parametrli bo‘lishiga qaramay nima uchun IDOR zaifligini qoldirmoqda?
options:
  - Chunki unda `?` belgisi ikki marta ketma-ket yozilmagan va ustun nomi qisqa
  - Chunki SELECT faqat bitta ustunni o‘qiyapti va qolgan ustunlarni tashlab ketyapti
  - Chunki server qayd joriy foydalanuvchiga tegishli ekanini (`egasi_id`) tekshirmayapti
  - Chunki qaydlar jadvali oddiy SQL o‘rniga HTML formatida saqlab qo‘yilgan
answer: Chunki server qayd joriy foydalanuvchiga tegishli ekanini (`egasi_id`) tekshirmayapti
explanation: Parametrli so‘rov SQL inyeksiyadan himoyalaydi, lekin ruxsat nazoratini almashtirmaydi. Server sessiyadagi foydalanuvchi ID si bilan yozuvning `egasi_id` ustunini solishtirmasa, boshqa foydalanuvchi qaydlari ochilib qolaveradi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Siz «Veb xavfsizligi» yo‘lining barcha besh darsini yakunladingiz. Bu darsda veb-ilovalarni himoyalashning ikki hal qiluvchi yo‘nalishini o‘zlashtirdingiz. Birinchisi — [[xss]] (saqlangan, aks ettirilgan va DOM) zaifligiga qarshi himoya: foydalanuvchi kiritgan hech bir matnni [[ekranlash|ekranlamasdan]] HTML ga joylamang, JavaScript da `innerHTML` o‘rniga doim `textContent` ishlating, hamda [[csp]] sarlavhasi va `HttpOnly` cookie qalqonlarini yoqib qo‘ying.

Ikkinchisi — [[avtorizatsiya]] va [[idor]] ga qarshi himoya: foydalanuvchi hisobga kirgani ([[autentifikatsiya]]) saytdagi hamma yozuvlarni ko‘ra oladi degani emas. Server har bir yopiq yozuv uchun foydalanuvchi ID sini URL dan emas, ishonchli [[sessiya|sessiyadan]] olib, `egasi_id` ustunini solishtirishi va ruxsat bo‘lmasa `403 Forbidden` qaytarishi shart. Endi siz HTTP so‘rovlaridan tortib cookie, DevTools, SQL inyeksiya, XSS va IDOR gacha veb-ilovaning butun himoya xaritasini aniq ko‘ra olasiz.

:::simpler
Veb-ilova himoyasining uch tayanchi: bazada parametrli so‘rov (SQLi ga qarshi), sahifada ekranlash va CSP (XSS ga qarshi), har bir yozuvda egasini tekshirish (IDOR ga qarshi).
:::

:::question
prompt: Qaysi juftlik har bir zaiflik uchun to‘g‘ri asosiy himoya usulini ko‘rsatadi?
options:
  - XSS -> robots.txt fayliga yo‘l yozish; IDOR -> ID ni Base64 da kodlash
  - XSS -> GET usulida parol yuborish; IDOR -> sahifada HTML izohi qoldirish
  - XSS -> HttpOnly bayrog‘ini o‘chirish; IDOR -> 403 kodini 200 ga almashtirish
  - XSS -> ekranlash (textContent) va CSP; IDOR -> serverda egasini tekshirish
answer: XSS -> ekranlash (textContent) va CSP; IDOR -> serverda egasini tekshirish
explanation: robots.txt, Base64, GET da parol yuborish yoki HttpOnly ni o‘chirish himoya emas, aksincha xavf tug‘diradi. XSS ning asosiy yechimi ekranlash va CSP, IDOR ning asosiy yechimi esa server tomonidagi avtorizatsiya tekshiruvidir.
:::
