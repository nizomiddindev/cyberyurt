---
id: tcp-va-paketlar
title: TCP, UDP va paketlar
pathId: tarmoq-asoslari
pathTitle: Tarmoq asoslari
pathOrder: 4
moduleId: tarmoq-tili
moduleTitle: Tarmoq qanday gaplashadi
moduleOrder: 1
lessonOrder: 3
prerequisites:
  - dns-qanday-ishlaydi
hasTerminal: true
---

## Senariy

Onlayn shaxmat musobaqasi va video dars bir vaqtda ketayotganda, sinfdoshlar o‘rtasida qiziqarli savol tug‘ildi:

::scene chat
title: Shaxmat va IT klubi
subtitle: 21 a'zo
time: "18:15"
messages:
  - from: Umar
    text: "Internetim bir soniya uzilib qoldi — video darsdagi ovoz bir oz sakrab ketdi, lekin yuklab olayotgan darslik PDF fayli bitta harfi ham buzilmay tushdi!"
  - from: Gulnoza
    text: "Nega video kadrini o‘tkazib yubordi-yu, PDF faylni to‘liq qayta tiklab oldi?"
  - from: Umar
    text: "Axir ikkalasi ham bitta Wi-Fi va bitta kabeldan kelayapti-ku!"
  - from: Siz
    me: true
    text: Chunki PDF fayl ishonchli TCP orqali, jonli ovoz va video esa tezkor UDP orqali uzatiladi.
::end

Internet bo‘ylab birorta katta fayl yoki video bitta yaxlit bo‘lakda ketmaydi — hamma narsa mayda [[paket|paketlarga]] bo‘linib, o‘nlab [[marshrutizator|marshrutizatorlardan]] o‘tib manzilga yetib boradi. Bu darsda paketning ichida qanday maydonlar turishini, [[tcp]] ning [[uch-bosqichli-ulanish]] jarayonini, [[udp]] bilan farqini, [[ttl]] hisoblagichi qanday ishlashini va terminalda SYN paketlari jurnalini tekshirishni o‘rganasiz.

## Vazifa 1: Tarmoq paketi qaysi qismlardan iborat?

Siz 5 megabaytli rasmni do‘stingizga yuborganingizda, tarmoq kartangiz uni minglab kichik [[paket|paketlarga]] bo‘ladi (odatda bitta paket taxminan 1500 baytgacha bo‘ladi). Har bir paket ikkita asosiy qismdan iborat: **sarlavha (header)** va **yuklama (payload)**.

Yuklama — bu siz yuborayotgan haqiqiy ma'lumotning bir bo‘lagi (masalan, rasmning 14-qismi yoki shifrlangan [[tls]] baytlari). Sarlavhada esa paketni manzilga yetkazish uchun zarur texnik yozuvlar turadi: jo‘natuvchi [[ip-manzil]] (`SRC`), qabul qiluvchi IP manzil (`DST`), jo‘natuvchi va qabul qiluvchi [[port|portlar]], protokol turi ([[tcp]] yoki [[udp]]) hamda [[ttl]] hisoblagichi.

Yangi o‘rganuvchilar ko‘pincha barcha paketlar bir xil yo‘ldan saf tortib ketadi deb o‘ylashadi. Aslida internetdagi marshrutizatorlar tirbandlikka qarab 1-paketni bir yo‘ldan, 2-paketni boshqa yo‘ldan yuborishi mumkin; qabul qiluvchi tomonda esa protokol ularni tartib raqami bo‘yicha qayta yig‘ib oladi. Muhim xavfsizlik eslatmasi: hatto [[https]] yoqilgan bo‘lsa ham, faqat **yuklama** shifrlanadi — paket sarlavhasidagi IP manzillar va portlar marshrutizatorlar yo‘l topishi uchun ochiq qoladi.

::diagram tree
id: packet-parts
title: Tarmoq paketining tuzilishi
description: Har bir paket yo‘l ko‘rsatuvchi sarlavha va ma'lumot bo‘lagidan (yuklamadan) tashkil topadi.
children:
  - id: ip-hdr
    title: IP sarlavhasi
    description: Manba IP (SRC), manzil IP (DST) va marshrutizatorlar cheklovi (TTL).
  - id: trans-hdr
    title: Transport sarlavhasi (TCP / UDP)
    description: Manba va manzil porti, TCP da tartib raqami hamda SYN/ACK bayroqlari.
  - id: payload
    title: Yuklama (Payload)
    description: Haqiqiy ma'lumot bo‘lagi; HTTPS/TLS da aynan shu qism shifrlanadi.
::end

:::simpler
Paket — pochta posilkasiga o‘xshaydi. Qutining tashqarisida manzil va raqami (sarlavha — ochiq ko‘rinadi), ichida esa qulflangan xat (yuklama — TLS bilan shifrlangan) turadi.
:::

:::question
prompt: HTTPS orqali sayt ochganingizda tarmoq paketining qaysi qismi shifrlangan va qaysi qismi marshrutizatorlar uchun ochiq bo‘ladi?
options:
  - IP manzil va portlar shifrlanadi, lekin sahifa matni hamda parollar ochiq ketadi
  - Paketning birorta qismi shifrlanmaydi, faqat serverda parol bilan qulflanadi
  - Yuklama (sahifa, parollar) shifrlanadi; IP manzil va port sarlavhasi ochiq qoladi
  - Faqat marshrutizatorlar sanaydigan TTL qadami shifrlanib, yuklama ochiq qoladi
answer: Yuklama (sahifa, parollar) shifrlanadi; IP manzil va port sarlavhasi ochiq qoladi
explanation: Marshrutizatorlar paketni qayerga yuborishni bilishi uchun manzil IP va port ko‘rinib turishi shart. HTTPS/TLS esa paket ichidagi yuklamani (so‘rov, parol, sahifa matnini) ishonchli shifrlaydi.
:::

## Vazifa 2: TCP va uch bosqichli ulanish (3-Way Handshake)

[[tcp]] (Transmission Control Protocol) — ishonchlilik birinchi o‘rinda turadigan joylar (veb-sahifalar, fayl yuklash, elektron pochta) uchun yaratilgan protokol. U ma'lumot yuborishdan oldin ikkala tomon tayyor ekaniga ishonch hosil qiladi. Bu jarayon [[uch-bosqichli-ulanish]] (Three-Way Handshake) deb ataladi va uchta qisqa xabardan iborat:
1. **SYN** (Synchronize): sizning kompyuteringiz serverga «ulanishni boshlamoqchiman, tayyormisiz?» deb xabar yuboradi.
2. **SYN-ACK** (Synchronize-Acknowledge): server «ha, tayyorman, sizning so‘rovingizni oldim, endi siz ham tasdiqlang» deb javob qaytaradi.
3. **ACK** (Acknowledge): sizning kompyuteringiz «tasdiqladim, ma'lumot almashishni boshlaymiz» deydi.

Shundan keyingina haqiqiy ma'lumot uzatiladi. TCP har bir paketga tartib raqami qo‘yadi; agar yo‘lda 42-paket yo‘qolib qolsa, qabul qiluvchi uni olmaganini bildiradi va jo‘natuvchi 42-paketni qayta yuboradi. Shu sababli dars boshidagi PDF fayl internet qisqa uzilganda ham bitta bayt yo‘qotmasdan to‘liq yuklandi.

Xavfsizlik jihatidan bu mexanizmni bilish juda foydali: **SYN flood** deb ataladigan hujumda hujumchi serverga minglab `SYN` yuboradi-yu, lekin oxirgi `ACK` ni ataylab jo‘natmaydi. Natijada server yarim-ochiq ulanishlarni kutib xotirasi to‘lib qolishi mumkin. Zamonaviy tizimlar bunga qarshi `SYN cookies` va tarmoq devori cheklovlari bilan himoyalanadi.

::steps
- title: 1. Mijoz -> Server (SYN)
  body: Brauzer serverning 443-portiga yangi ulanish so‘rovi va boshlang‘ich raqam yuboradi.
- title: 2. Server -> Mijoz (SYN-ACK)
  body: Server so‘rovni qabul qilganini tasdiqlaydi va o‘zining boshlang‘ich raqamini qaytaradi.
- title: 3. Mijoz -> Server (ACK)
  body: Brauzer tasdiq yuboradi — ishonchli TCP kanali ochildi, endi TLS va HTTP boshlanadi.
::end

:::simpler
TCP uch bosqichli ulanishi telefon qo‘ng‘irog‘iga o‘xshaydi: «Alo, eshityapsizmi?» (SYN) — «Ha, eshityapman, siz-chi?» (SYN-ACK) — «Men ham, gaplashamiz» (ACK).
:::

:::question
prompt: TCP uch bosqichli ulanishida (3-Way Handshake) paket bayroqlarining to‘g‘ri ketma-ketligi qaysi?
options:
  - SYN -> SYN-ACK -> ACK
  - ACK -> SYN -> SYN-ACK
  - GET -> 200 OK -> POST
  - DNS -> TTL -> SYN
answer: SYN -> SYN-ACK -> ACK
explanation: GET/200/POST bu HTTP qismi, DNS va TTL esa boshqa qatlam tushunchalari. TCP ulanishi har doim mijozdan SYN, serverdan SYN-ACK va mijozdan yakuniy ACK tartibida o‘rnatiladi.
:::

## Vazifa 3: TCP va UDP qachon qaysi biri ishlatiladi?

Agar TCP shunchalik ishonchli bo‘lsa, nega [[udp]] (User Datagram Protocol) kerak? Chunki ishonchlilikning o‘z narxi bor: uch bosqichli kutish, har bir paketga tasdiq yuborish va yo‘qolgan paketni qayta kutish vaqt oladi. Jonli video darsda yoki onlayn o‘yinda 2 soniya oldingi yo‘qolgan ovoz bo‘lagini qayta kutib o‘tirishdan foyda yo‘q — eng muhimi hozirgi soniyani kechikmasdan eshitishdir.

[[udp]] oldindan ulanish o‘rnatmaydi (`SYN/ACK` yo‘q) va yetib borganini tekshirmaydi: u paketlarni eng yengil sarlavha bilan to‘g‘ridan-to‘g‘ri yuboraveradi. Shuning uchun jonli ovoz, video qo‘ng‘iroqlar, ko‘p o‘yinlar hamda tezkor [[dns]] so‘rovlari UDP dan foydalanadi. Fayl yuklash, sayt ochish, xabar yozish va bank amallari esa albatta [[tcp]] orqali boradi.

Yangi o‘rganuvchilar ko‘pincha «UDP yomon va xavfli, TCP esa doim xavfsiz» deb o‘ylashadi. Aslida ikkalasi ham oddiy transport qoidasi: xavfsizlikni ularning o‘zi emas, ustidagi shifrlash qatlami (masalan, [[tls]] yoki QUIC) ta'minlaydi.

::compare
leftTitle: TCP
rightTitle: UDP
rows:
  - label: Oldindan ulanish
    left: Ha (SYN -> SYN-ACK -> ACK)
    right: Yo‘q, darhol yuboriladi
    diff: true
  - label: Yo‘qolgan paket
    left: Qayta yuboriladi, tartib saqlanadi
    right: Qayta so‘ralmaydi, o‘tkazib yuboriladi
    diff: true
  - label: Tezlik va yuklama
    left: Biroz sekinroq, lekin to‘liq aniq
    right: Juda tez va yengil
    diff: true
  - label: Qayerda ishlatiladi
    left: HTTPS, fayl yuklash, SSH, pochta
    right: Jonli video/ovoz, DNS, onlayn o‘yinlar
    diff: true
::end

:::simpler
TCP — imzo qo‘ydirib topshiriladigan buyurtma pochta (hech narsa yo‘qolmaydi). UDP — jonli radio efir (tez yetadi, bir soniya shitirlasa ham orqaga qaytmaydi).
:::

:::question
prompt: Jonli video dars va ovozli qo‘ng‘iroqlarda nima uchun odatda TCP o‘rniga UDP afzal ko‘riladi?
options:
  - UDP video tasvir sifatini tarmoqda avtomatik 4K darajaga oshirib beradi
  - TCP faqat matnli fayllarni emas, faqat statik rasmlarni uzatishga mo‘ljallangan
  - UDP parolsiz umumiy Wi-Fi tarmoqlarida avtomatik ulanib ishlay oladi
  - UDP yo‘qolgan eski kadrni kutib o‘tirmay, minimal kechikish bilan uzatadi
answer: UDP yo‘qolgan eski kadrni kutib o‘tirmay, minimal kechikish bilan uzatadi
explanation: UDP tasvir sifatini sun'iy oshirmaydi, TCP esa har qanday baytni (video ham, matn ham) uzata oladi. Jonli muloqotda kechikishni kamaytirish muhim bo‘lgani uchun yo‘qolgan kadrni qayta kutmaydigan UDP qulayroqdir.
:::

## Vazifa 4: Terminalda SYN paketlari jurnalini tekshirish

Endi tarmoq devori yozib olgan kichik paket jurnalini (`paket.log`) terminalda ko‘ramiz. Oddiy [[tcp]] ulanishida avval `FLAG=SYN` (boshlash), serverdan `SYN-ACK`, so‘ng mijozdan `FLAG=ACK` (tasdiqlash) qatorlari ketma-ket keladi. Agar bitta tashqi IP manzildan faqat `FLAG=SYN` paketlari yog‘ilib, birorta ham `FLAG=ACK` ko‘rinmasa, bu yarim-ochiq ulanish ([[port-skanerlash]] yoki SYN toshqini urinishi) belgisidir.

Yangi o‘rganuvchilar terminalda ko‘pincha shunchaki `grep SYN paket.log` deb yozib qo‘yishadi. Agar jurnalda `FLAG=SYN-ACK` qatorlari ham bo‘lsa, oddiy `grep SYN` ularni ham aralashtirib chiqarib yuboradi. Aynan toza `SYN` qatorlarini ajratish uchun qator oxirini bildiruvchi `$` belgisidan foydalanamiz: `grep "FLAG=SYN$" paket.log`.

Bu usul tahlilchiga faqat boshlangan, lekin yakunlanmagan ulanish urinishlarini aniq ko‘rish imkonini beradi. Keling, `paket.log` faylini yaratib, toza `FLAG=SYN` qatorlarini ajratib ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "18:20 SRC=192.0.2.15 PROTO=TCP FLAG=SYN" > paket.log
    note: oddiy mijozning SYN paketi
  - cmd: echo "18:20 SRC=192.0.2.15 PROTO=TCP FLAG=ACK" >> paket.log
    note: oddiy mijoz ulanishni ACK bilan yakunladi
  - cmd: echo "18:21 SRC=203.0.113.99 PROTO=TCP FLAG=SYN" >> paket.log
    note: noma'lum manzildan birinchi SYN
  - cmd: echo "18:21 SRC=203.0.113.99 PROTO=TCP FLAG=SYN" >> paket.log
    note: ikkinchi SYN (ACK yo‘q)
  - cmd: grep "FLAG=SYN$" paket.log
    out: |-
      18:20 SRC=192.0.2.15 PROTO=TCP FLAG=SYN
      18:21 SRC=203.0.113.99 PROTO=TCP FLAG=SYN
      18:21 SRC=203.0.113.99 PROTO=TCP FLAG=SYN
    note: faqat toza SYN paketlari ajraldi
::end

:::simpler
`grep "FLAG=SYN$"` oxiri aynan `FLAG=SYN` bilan tugaydigan qatorlarni topadi, shuning uchun `SYN-ACK` bilan adashib ketmaydi.
:::

:::terminal-task
instruction: Terminalda `echo -e "18:20 SRC=192.0.2.15 PROTO=TCP FLAG=SYN\n18:20 SRC=192.0.2.15 PROTO=TCP FLAG=ACK\n18:21 SRC=203.0.113.99 PROTO=TCP FLAG=SYN\n18:21 SRC=203.0.113.99 PROTO=TCP FLAG=SYN" > paket.log` buyrug‘ini bajaring, so‘ng `grep "FLAG=SYN$" paket.log` bilan SYN qatorlarini chiqaring.
matchCommand: ^grep\s+['"]?FLAG=SYN\$['"]?\s+['"]?paket\.log['"]?(?:\s*\|.*)?$
checkFile: ~/paket.log
:::

## Vazifa 5: Marshrutizatorlar va IP paketidagi TTL hisoblagichi

Oldingi darsda DNS dagi TTL ni (soniyalarda) ko‘rdingiz. IP paketida ham [[ttl]] (Time To Live) maydoni bor, lekin u yerda soniyalar emas, **qadamlar (marshrutizatorlar) soni** sanaladi. Masalan, Linux kompyuteri odatda yangi paketni `TTL=64` bilan, Windows esa `TTL=128` bilan chiqaradi.

Paket sizning kompyuteringizdan chiqib serverga borguncha bir nechta [[marshrutizator|marshrutizatordan]] (hop) o‘tadi. Har bir marshrutizator paketni keyingisiga uzatishdan oldin uning TTL qiymatini `1` ga kamaytiradi (`64 -> 63 -> 62 ...`). Nima uchun bu kerak? Agar tarmoqdagi ikkita marshrutizator noto‘g‘ri sozlanib, paketni bir-biriga qayta-qayta o‘tkazib yuborsa (tarmoq halqasi), TTL nolga yetgach paket to‘xtatiladi va tarmoq abadiy tiqilib qolmaydi.

Tarmoq muhandislari aynan shu TTL mexanizmidan `traceroute` (yo‘lni kuzatish) vositasida foydalanib, paket qaysi oraliq tugunlardan o‘tayotganini aniqlashadi. Tahlilchi uchun ham TTL foydali ko‘rsatkichdir: paket kelganda uning qolgan TTL qiymati manba qurilma necha marshrutizator uzoqlikda ekanini taxminan ko‘rsatib beradi.

::diagram flow
- Kompyuter paketni TTL=64 bilan chiqaradi
- 1-marshrutizator TTL ni 63 qilib keyingi tugunga uzatadi
- 2-marshrutizator TTL ni 62 qilib server tarmog‘iga beradi
- Agar TTL 0 ga tushsa paket to‘xtatiladi (cheksiz aylanish bo‘lmaydi)
::end

:::simpler
IP paketidagi TTL — metro chiptasidagi ruxsat etilgan bekatlar soniga o‘xshaydi. Har bir bekatda (marshrutizatorda) bittaga kamayadi; nolga tushsa paket tushiriladi va tarmoqda abadiy aylanib yurmaydi.
:::

:::question
prompt: IP paketidagi TTL (Time To Live) hisoblagichining asosiy vazifasi nima?
options:
  - Paket ichidagi yuklamani tarmoqda o‘qilmasligi uchun shifrlab borish
  - Har marshrutizatorda 1 ga kamayib, paketning abadiy aylanishini to‘xtatish
  - Saytning HTML sahifa kodini va uslublarini brauzerda chizib ko‘rsatish
  - Foydalanuvchi parolini serverdagi ma'lumotlar bazasiga xavfsiz saqlash
answer: Har marshrutizatorda 1 ga kamayib, paketning abadiy aylanishini to‘xtatish
explanation: IP paketidagi TTL shifrlash, HTML chizish yoki parol saqlash bilan shug‘ullanmaydi. U har bir marshrutizatordan o‘tganda 1 ga kamayadi va 0 bo‘lganda paketni bekor qilib, cheksiz tarmoq halqalarini to‘xtatadi.
:::

## Vazifa 6: Eng ko‘p SYN yuborgan manzilni quvur bilan topish

Endi 4-vazifada yaratgan `paket.log` faylimizdan foydalanib, qaysi IP manzil eng ko‘p `FLAG=SYN` paketi yuborganini sanaymiz. Buning uchun to‘rtta buyruqni [[quvur]] bilan zanjirlaymiz: avval `grep "FLAG=SYN$" paket.log` faqat toza SYN qatorlarini oladi, keyin `cut -d ' ' -f 2` 2-ustundagi manba IP ni (`SRC=...`) kesib chiqaradi, `sort` bir xil manzillarni yonma-yon tizadi va `uniq -c` har birining sonini hisoblaydi.

Yangi o‘rganuvchilar ba'zan bir-ikkita `SYN` paketi ko‘rib, oddiy foydalanuvchini ham hujumchi deb adashishadi. Esda tuting: har bir oddiy tashrif ham bitta `SYN` dan boshlanadi (masalan, `192.0.2.15` da bitta `SYN` va darhol `ACK` bor). Haqiqiy muammo bitta manzildan ko‘plab `SYN` kelib, `ACK` umuman kelmaganda paydo bo‘ladi. Katta serverda shunday manzil aniqlansa, uni tarmoq devorida cheklash va `SYN cookies` himoyasi yoqilganini tekshirish kerak. Quyidagi buyruqni sinab ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep "SYN$" paket.log | cut -d ' ' -f 2 | sort | uniq -c
    out: |-
      1 SRC=192.0.2.15
            2 SRC=203.0.113.99
    note: 203.0.113.99 manzilidan takroriy SYN oqimi kelayotgani ko‘rindi
::end

:::simpler
Avval faqat `SYN` qatorlarini ajratib, keyin `cut`, `sort` va `uniq -c` bilan sanasangiz, yarim-ochiq ulanish yuborayotgan manzil darhol ko‘rinadi.
:::

:::terminal-task
instruction: Avvalgi `paket.log` faylida `grep "FLAG=SYN$" paket.log | cut -d ' ' -f 2 | sort | uniq -c` quvurini bajarib, har bir IP yuborgan SYN paketlari sonini aniqlang.
matchCommand: (?:^|\|\s*)uniq\s+-c$
checkFile: ~/paket.log
:::

## Vazifa 7: Kichik ish: Ikki xil trafikning sababini topish

Maktab tarmog‘i monitorida soat 19:00 da ikki xil trafik qayd etildi:
- **Oqim A**: `192.168.1.10` (o‘qituvchi kompyuteri) onlayn dars serveriga `UDP 443/3478` orqali ko‘p kichik paketlar almashyapti — o‘qituvchi jonli video dars o‘tyapti, aloqa barqaror.
- **Oqim B**: tashqi `203.0.113.99` manzilidan maktab veb-serverining `443`-portiga 10 soniyada 900 ta `TCP FLAG=SYN` paketi keldi, lekin `203.0.113.99` birorta ham `FLAG=ACK` yubormadi; shu bilan birga oddiy o‘quvchilar saytga kirishda sekinlashuv sezdi.

Oqim A — butunlay normal jonli video dars trafigi (UDP tez va kichik paketlar bilan ishlaydi). Oqim B esa yarim-ochiq ulanishlar oqimi — SYN toshqini (SYN flood) urinishi: hujumchi uch bosqichli ulanishni ataylab tugatmay, serverning ulanish navbatini band qilmoqda.

Himoyachi sifatida Oqim A ga tegmaysiz (aks holda dars uzilib qoladi); Oqim B bo‘yicha esa tarmoq devorida `203.0.113.99` manzilini cheklaysiz va serverda `SYN cookies` hamda ulanish tezligi cheklovini (rate limit) tekshirasiz.

::compare
leftTitle: Oqim A (UDP video dars)
rightTitle: Oqim B (TCP SYN oqimi)
rows:
  - label: Protokol va bayroq
    left: UDP (jonli video/ovoz)
    right: TCP — 900 ta SYN, 0 ta ACK
    diff: true
  - label: Manba
    left: Ichki o‘qituvchi kompyuteri (192.168.1.10)
    right: Noma'lum tashqi manzil (203.0.113.99)
    diff: true
  - label: Xulosa
    left: Oddiy foydali dars trafigi
    right: SYN toshqini (serverni band qilish urinishi)
    diff: true
  - label: Chora
    left: Ruxsat beriladi, uzilmaydi
    right: IP cheklanadi va SYN cookies tekshiriladi
    diff: true
::end

:::simpler
Ko‘p UDP paketi har doim hujum degani emas — jonli video dars shunday ishlaydi. Ammo yuzlab `SYN` kelib, birorta ham `ACK` qaytmasa, bu server eshigini ataylab band qilib turishdir.
:::

:::question
prompt: Yuqoridagi kichik ishda Oqim B (900 ta SYN va 0 ta ACK) nima uchun hujum belgisi hisoblanadi?
options:
  - Ulanishlar ACK bilan tugatilmay, serverning ulanish navbatini band qilmoqda
  - Veb-serverning 443-portida TCP protokolidan foydalanish qat'iy taqiqlangan
  - Barcha xavfsiz TCP paketlari hajmi 1 baytdan kichik bo‘lishi talab qilinadi
  - O‘qituvchi kompyuteri bir vaqtda UDP video dars trafigi yuborayotgani uchun
answer: Ulanishlar ACK bilan tugatilmay, serverning ulanish navbatini band qilmoqda
explanation: 443-port aynan TCP/HTTPS uchun ishlatiladi va o‘qituvchining video darsi bunga aloqador emas. Bitta manzildan yuzlab SYN kelib, birorta ACK kelmasligi server resursini band qiluvchi SYN toshqinining odatiy belgisidir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz internetdagi ma'lumotlar [[paket|paketlarga]] bo‘linib qanday uzatilishini chuqur o‘rgandingiz. Har bir paketda marshrutizatorlar yo‘l topishi uchun ochiq ko‘rinadigan sarlavha (manba va manzil IP, portlar, protokol, [[ttl]]) hamda asosiy ma'lumot bo‘lagi (yuklama — [[tls]]/[[https]] da shifrlangan qism) mavjud.

[[tcp]] ishonchli va bitta bayt ham yo‘qotmasdan yetkazish uchun `SYN -> SYN-ACK -> ACK` [[uch-bosqichli-ulanish|uch bosqichli ulanishidan]] foydalanadi hamda yo‘qolgan paketlarni tartib raqami bo‘yicha qayta so‘raydi. [[udp]] esa kutib o‘tirmay minimal kechikish bilan uzatadi, shuning uchun jonli ovoz, video dars va DNS so‘rovlarida qulay. IP paketidagi [[ttl]] hisoblagichi har bir marshrutizatorda 1 ga kamayib, cheksiz tarmoq halqalarining oldini oladi. Keyingi modulda uy va jamoat Wi-Fi tarmoqlarida o‘zingizni himoyalash hamda katta trafik jurnallarini tahlil qilishni mashq qilasiz.

:::simpler
TCP — ishonchli yetkazish (SYN, SYN-ACK, ACK), UDP — tezkor oqim, TTL — marshrutizatorlar hisoblagichi. HTTPS yuklamani shifrlaydi, lekin IP va port yo‘l topish uchun ochiq qoladi.
:::

:::question
prompt: Fayl yuklab olish va jonli ovozli suhbat uchun qaysi protokol juftligi eng mos keladi?
options:
  - Fayl yuklash -> UDP (tezroq bo‘lsin); jonli ovoz -> HTTP GET (sahifa kabi)
  - Ikkala vazifa uchun ham faqat mahalliy tarmoq ARP protokoli ishlatiladi
  - Fayl yuklash -> TCP (bayt yo‘qolmasin); jonli ovoz -> UDP (past kechikish)
  - Ikkala vazifa uchun ham faqat DNS tizimidagi TXT yozuvi ishlatiladi
answer: Fayl yuklash -> TCP (bayt yo‘qolmasin); jonli ovoz -> UDP (past kechikish)
explanation: ARP mahalliy tarmoqda MAC topish uchun, TXT esa DNS yozuvi uchun xizmat qiladi. Fayl yuklashda har bir baytning to‘liqligi muhim (TCP), jonli ovozda esa tezkorlik va past kechikish muhim (UDP).
:::
