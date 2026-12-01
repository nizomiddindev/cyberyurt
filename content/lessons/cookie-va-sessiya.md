---
id: cookie-va-sessiya
title: Cookie va sessiya
pathId: veb-xavfsizlik
pathTitle: Veb xavfsizligi
pathOrder: 3
moduleId: veb-asoslari
moduleTitle: Veb qanday ishlaydi
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - http-sorov-va-javob
hasTerminal: true
---

## Senariy

Maktab kompyuter xonasidagi dars tugagach, sport to‘garagi portalida kutilmagan voqea sodir bo‘ldi:

::scene chat
title: Sport to‘garagi
subtitle: 19 a'zo
time: "13:25"
messages:
  - from: Rustam
    text: "Men kompyuter xonasida sport-klub.example saytiga kirgandim, brauzer oynasini yopib ketdim."
  - from: Davron
    text: "Keyingi darsda o‘sha kompyuterni ochsam, sizning hisobingiz hali ham ochiq turibdi! Darhol Chiqish tugmasini bosib qo‘ydim."
  - from: Rustam
    text: "Qanday qilib? Men parolimni saqlash tugmasini bosmagan edim-ku!"
  - from: Siz
    me: true
    text: Parol saqlanmagan bo‘lsa ham, brauzer ichida sessiya cookie qolib ketgan. Umumiy kompyuterda albatta Chiqish tugmasini bosish kerak.
::end

HTTP protokoli tabiatan «xotirasiz» ishlaydi: har bir yangi [[sorov]] server uchun go‘yo birinchi marta kelayotgandek ko‘rinadi. Shunga qaramay, bir marta kirganingizdan keyin sahifadan sahifaga o‘tganingizda sayt sizni tanib turadi. Bu darsda [[cookie]], [[sessiya]] va [[jwt]] qanday ishlashini, qanday bayroqlar ularni o‘g‘irlanishdan himoyalashini hamda terminalda cookie sarlavhalarini tekshirishni o‘rganasiz.

## Vazifa 1: HTTP nima uchun xotirasiz va sessiya nima?

[[http]] protokoli shunday loyihalanganki, server oldingi sahifani kim so‘raganini avtomatik eslab qolmaydi. Agar maxsus mexanizm bo‘lmasa, siz profilga o‘tganingizda ham, dars ochganingizda ham, har bir tugmani bosishda login va parolingizni qayta-qayta kiritishingizga to‘g‘ri kelar edi. Ana shu muammoni hal qilish uchun [[sessiya]] tushunchasi o‘ylab topilgan.

Siz `POST /kirish` orqali login va parolingizni to‘g‘ri yuborganingizda (bu [[autentifikatsiya]] bosqichi), server o‘z xotirasida siz uchun yangi sessiya ochadi va unga tasodifiy, taxmin qilib bo‘lmaydigan uzun identifikator beradi (masalan, `sid=9f3a8c...`). So‘ng server HTTP [[javob]] ichida `Set-Cookie` sarlavhasi bilan shu identifikatorni brauzeringizga yuboradi. [[brauzer]] uni saqlab qo‘yadi va keyingi har bir so‘rovda `Cookie` sarlavhasi ichida serverga qayta uzatib turadi.

Yangi o‘rganuvchilar ko‘pincha brauzer oynasini yopish har doim hisobdan chiqarib yuboradi deb o‘ylashadi. Aslida ko‘plab saytlar cookie fayliga bir necha kunlik muddat (`Max-Age`) berib qo‘yadi, shuning uchun oynani yopib qayta ochsangiz ham hisob ochiq qolaveradi. O‘zingizni himoyalash uchun umumiy yoki maktab kompyuterida ishni tugatgach har doim «Chiqish» (Logout) tugmasini bosing — shunda server o‘sha sessiyani bekor qiladi.

::diagram flow
- Siz login va parol bilan kirish so‘rovini yuborasiz
- Server parolni tekshirib yangi sessiya ID yaratadi
- Server javobda Set-Cookie sarlavhasi bilan ID ni yuboradi
- Brauzer keyingi har bir so‘rovda Cookie sarlavhasini qo‘shib boradi
::end

:::simpler
Sessiya bog‘dagi kirish bilaguzugiga o‘xshaydi. Kiraverishda chiptangizni (parolni) bir marta ko‘rsatasiz, sizga maxsus bilaguzuk (cookie) taqishadi. Ichkaridagi har bir attraksionda chipta emas, faqat shu bilaguzuk ko‘rsatiladi.
:::

:::question
prompt: Foydalanuvchi muvaffaqiyatli kirgandan keyin server brauzerga sessiya cookie saqlashni qaysi HTTP javob sarlavhasi orqali buyuradi?
options:
  - User-Agent
  - Host
  - Set-Cookie
  - Content-Length
answer: Set-Cookie
explanation: User-Agent brauzer nomini bildiradi, Host so‘ralgan domenni ko‘rsatadi, Content-Length esa javob hajmini aytadi. Brauzerga yangi cookie yozib qo‘yishni buyuradigan javob sarlavhasi aynan Set-Cookie hisoblanadi.
:::

## Vazifa 2: Cookie xavfsizlik bayroqlari (HttpOnly, Secure, SameSite)

Oddiy cookie matnli qator bo‘lgani uchun uni himoyasiz qoldirish juda xavfli. Agar hujumchi sizning faol sessiya cookiengizni qo‘lga kiritsa, parolingizni bilmasdan ham hisobingizga kirib oladi — bu sessiyani egallab olish deyiladi. Shuning uchun zamonaviy saytlar `Set-Cookie` qatoriga uchta muhim himoya bayrog‘ini qo‘shadi.

Birinchi bayroq — `HttpOnly`. U sahifadagi [[javascript]] kodiga cookie qiymatini `document.cookie` orqali o‘qishni qat'iy taqiqlaydi. Agar saytda [[xss]] zaifligi bo‘lsa ham, zararli skript `HttpOnly` cookieni o‘g‘irlay olmaydi. Ikkinchi bayroq — `Secure`. U brauzerga «bu cookieni faqat shifrlangan [[https]] ulanishida yubor, oddiy HTTP ga hech qachon qo‘shma» degan qoida qo‘yadi. Uchinchi bayroq — `SameSite=Lax` yoki `SameSite=Strict`. U begona saytdan yuborilgan yashirin so‘rovlarga sizning cookiengiz avtomatik qo‘shilib ketishining (CSRF hujumining) oldini oladi.

Yangi dasturchilar ko‘pincha sinov muhitida `Secure` yoki `HttpOnly` bayrog‘ini vaqtincha olib tashlab, keyin uni qaytarishni unutib qo‘yishadi. Yana bir keng tarqalgan xato — sessiya muddatini (`Max-Age`) yillarga cho‘zib yuborish va foydalanuvchi «Chiqish» tugmasini bosganda sessiyani server xotirasidan o‘chirmaslikdir.

::diagram tree
id: cookie-flags
title: Cookie himoya bayroqlari
description: Har bir bayroq brauzerda alohida hujum yo‘lini yopadi.
children:
  - id: httponly
    title: HttpOnly
    description: JavaScript kodining cookieni o‘qishini taqiqlaydi va XSS xavfini kamaytiradi.
  - id: secure
    title: Secure
    description: Cookie faqat shifrlangan HTTPS aloqasida yuborilishini ta'minlaydi.
  - id: samesite
    title: SameSite (Lax / Strict)
    description: Begona saytdan yuborilgan so‘rovlarga cookie qo‘shilib ketishini cheklaydi.
  - id: maxage
    title: Max-Age / Expires
    description: Cookiening qancha vaqt amal qilishini belgilaydi; keraksiz uzoq muddat xavfli.
::end

:::simpler
Cookie — bu uy kaliti. `HttpOnly` kalitni ko‘rinadigan ilgichdan olib cho‘ntakka solishga, `Secure` uni faqat qorong‘i bo‘lmagan xavfsiz yo‘lda olib yurishga, `SameSite` esa begona odam so‘raganda kalitni bermaslikka o‘xshaydi.
:::

:::question
prompt: Sessiya cookieda HttpOnly bayrog‘i yoqilgan bo‘lsa, bu qaysi harakatni to‘sadi?
options:
  - Sahifadagi JavaScript kodining document.cookie orqali cookieni o‘qishini
  - Brauzerning o‘sha cookieni HTTP so‘rov bilan serverga yuborishini
  - Foydalanuvchining shifrlangan HTTPS aloqasi orqali saytga kirishini
  - Serverning kirish vaqtida yangi sessiya identifikatori yaratishini
answer: Sahifadagi JavaScript kodining document.cookie orqali cookieni o‘qishini
explanation: HttpOnly brauzerning serverga cookie yuborishiga ham, HTTPS ga ham, serverda sessiya ochishga ham xalaqit bermaydi. U faqat sahifa ichidagi JavaScript kodiga cookieni o‘qishni taqiqlaydi.
:::

## Vazifa 3: Terminalda Set-Cookie sarlavhalarini tekshirish

Sayt xavfsizligini tekshirayotganda himoyachilar server qaytargan HTTP javoblardan barcha `Set-Cookie` qatorlarini ajratib, har birida `HttpOnly`, `Secure` va `SameSite` bor-yo‘qligini tekshirishadi. Ayniqsa katta saytlarda bir nechta cookie bo‘ladi: biri til yoki qorong‘i mavzu tanlovini saqlaydi (`theme=dark`), ikkinchisi esa haqiqiy sessiya kaliti (`sid=k8m2`), uchinchisi esa dasturchi sinov paytida unutib qoldirgan qo‘shimcha yozuv (`debug_user=rustam`) bo‘lishi mumkin.

Har bir `Set-Cookie` qatorida avval `nom=qiymat` juftligi keladi, undan keyin nuqtali vergul (`;`) bilan ajratilgan himoya bayroqlari yoziladi. Yangi o‘rganuvchilar ko‘pincha bitta cookieda `HttpOnly` borligini ko‘rib, qolgan barcha cookielar ham avtomatik himoyalangan deb o‘ylashadi. Aslida har bir `Set-Cookie` qatori mustaqil ishlaydi: agar ikkinchi muhim cookieda bayroq tushib qolsa, u ochiq qolaveradi.

Himoya odati sifatida har bir server yangilanishidan keyin kirish javobining barcha `Set-Cookie` satrlarini bir joyda tekshirish kerak. Keling, o‘ng tomondagi terminalda `sport-klub.example` serveridan olingan namuna HTTP javobni faylga yozamiz va `grep "^Set-Cookie:"` buyrug‘i bilan faqat qator boshida kelgan cookie sarlavhalarini ajratib ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "HTTP/1.1 200 OK" > sessiya.http
    note: javob faylini yaratdik
  - cmd: 'echo "Set-Cookie: sid=k8m2; HttpOnly; Secure" >> sessiya.http'
    note: himoyalangan sessiya cookiesi qo‘shildi
  - cmd: 'echo "Set-Cookie: theme=dark" >> sessiya.http'
    note: oddiy mavzu cookiesi qo‘shildi
  - cmd: 'echo "Set-Cookie: debug_user=rustam" >> sessiya.http'
    note: himoya bayrog‘isiz sinov cookiesi qo‘shildi
  - cmd: grep "^Set-Cookie:" sessiya.http
    out: |-
      Set-Cookie: sid=k8m2; HttpOnly; Secure
      Set-Cookie: theme=dark
      Set-Cookie: debug_user=rustam
    note: barcha cookie qatorlari solishtirish uchun chiqdi
::end

:::simpler
`grep "^Set-Cookie:"` buyrug‘i butun javob faylidan faqat cookie berilgan qatorlarni ajratib ko‘rsatadi, shunda qaysi birida himoya qulfi yetishmayotganini tez ko‘rasiz.
:::

:::terminal-task
instruction: |-
  Terminalda `echo -e "HTTP/1.1 200 OK\nSet-Cookie: sid=k8m2; HttpOnly; Secure\nSet-Cookie: theme=dark\nSet-Cookie: debug_user=rustam" > sessiya.http` buyrug‘i bilan fayl yarating, so‘ng `grep "^Set-Cookie:" sessiya.http` bilan cookie qatorlarini chiqaring.
matchCommand: ^grep\s+['"]?\^Set-Cookie:['"]?\s+['"]?sessiya\.http['"]?(?:\s*\|.*)?$
checkFile: ~/sessiya.http
:::

## Vazifa 4: Oddiy sessiya ID va JWT farqi

Hamma saytlar ham sessiyani bir xil saqlamaydi. An'anaviy usulda brauzerga faqat tasodifiy raqam (`session_id=k8m2p9`) beriladi, foydalanuvchi nomi va roli esa faqat server bazasida saqlanadi. Bu usul qulay, chunki server istalgan soniyada o‘sha yozuvni bazadan o‘chirib, sessiyani darhol to‘xtata oladi.

Ikkinchi keng tarqalgan usul — [[jwt]] (JSON Web Token). JWT nuqtalar bilan ajratilgan uchta qismdan iborat: `sarlavha.yuklama.imzo` (`header.payload.signature`). Uning o‘rta qismida (payload) foydalanuvchi nomi, roli va muddati kabi ma'lumotlar [[base64]] (aniqrog‘i Base64URL) ko‘rinishida yoziladi. Oxirgi qismda esa serverning maxfiy kaliti bilan qo‘yilgan raqamli imzo turadi.

Bu yerda yangi boshlovchilar eng ko‘p tushadigan tuzoq bor: ko‘pchilik JWT ni shifrlangan deb o‘ylaydi. Aslida esa [[kodlash]] (Base64) [[shifrlash]] emas — JWT ning birinchi va ikkinchi qismini istalgan odam bir soniyada ochib o‘qiy oladi. Imzo faqat ma'lumotni o‘zgartirib soxtalashtirishdan himoyalaydi. Shuning uchun JWT yuklamasiga hech qachon parol, shaxsiy telefon raqami yoki maxfiy kalit joylashtirmaslik kerak.

::compare
leftTitle: Oddiy sessiya ID
rightTitle: JWT token
rows:
  - label: Cookie ichida nima turadi
    left: Faqat tasodifiy identifikator
    right: Sarlavha, yuklama (Base64) va imzo
    diff: true
  - label: Ma'lumot qayerda saqlanadi
    left: Server xotirasi yoki bazasida
    right: Tokenning o‘zida (imzolangan holda)
    diff: true
  - label: Darhol bekor qilish
    left: Oson (server bazadan o‘chiradi)
    right: Qiyinroq (muddati tugaguncha yoki maxsus ro‘yxat kerak)
    diff: true
  - label: Brauzer egasi o‘qiy oladimi
    left: Ma'nosiz tasodifiy satr ko‘radi
    right: Yuklamani Base64 dan bemalol o‘qiy oladi
    diff: true
::end

:::simpler
Oddiy sessiya ID — garderobdagi raqamli jeton (kiyim garderobda qoladi). JWT esa shaffof plastikdagi muhrlangan guvohnoma: ichidagi yozuvni hamma o‘qiydi, lekin muhr tufayli uni o‘zgartira olmaydi.
:::

:::question
prompt: JWT tokenning ikkinchi qismi (payload) haqida qaysi fikr to‘g‘ri?
options:
  - U kuchli kalit bilan shifrlangan bo‘ladi va uni hech kim ochib o‘qiy olmaydi
  - Unda foydalanuvchi paroli va maxfiy kalitlarni saqlash mutlaqo xavfsiz
  - U faqat tasodifiy butun raqamlardan iborat bo‘lib, matn saqlay olmaydi
  - U Base64URL bilan kodlangan bo‘ladi va istalgan kishi uni dekodlab o‘qiy oladi
answer: U Base64URL bilan kodlangan bo‘ladi va istalgan kishi uni dekodlab o‘qiy oladi
explanation: JWT payload shifrlanmagan, balki Base64URL da kodlangan bo‘ladi, shuning uchun uni o‘qish oson. Aynan shu sababli unga parol yoki maxfiy ma'lumot qo‘yish xavfli; shuningdek u matnli JSON tuzilmasidir, faqat raqam emas.
:::

## Vazifa 5: Terminalda JWT yuklamasini ochib tekshirish

Endi [[jwt]] haqiqatan ham shifrlanmaganini amalda ko‘ramiz. Tasavvur qiling, dasturchi sinov uchun yaratgan JWT token `token.txt` faylida saqlangan: uning nuqtalar (`.`) bilan ajratilgan uchta qismi bor — birinchi qism algoritm sarlavhasi, ikkinchi qism foydalanuvchi ma'lumotlari (payload), uchinchi qism esa raqamli imzo.

Terminalda `cut -d . -f 2 token.txt` buyrug‘ini bersangiz, u nuqta bo‘yicha aynan 2-ustunni (yuklama qismini) kesib oladi. Keyin bu satrni [[quvur]] (`|`) orqali `base64 -d` buyrug‘iga uzatganingizda, kompyuter hech qanday parol yoki maxfiy kalitsiz uning ichidagi JSON matnni ekranga chiqaradi. Ko‘pchilik yangi boshlovchilar Base64 satridagi harflar aralashmasini ko‘rib, uni sirli shifr deb adashadi va token ichiga parol, telefon raqami yoki yopiq ichki ma'lumotlarni yozib qo‘yadi.

Xavfsizlik tekshiruvida bu ko‘nikma juda foydali: himoyachilar sayt tarqatayotgan tokenlarni aynan shunday ochib tekshiradi va yuklama ichida faqat minimal ochiq maydonlar (masalan, foydalanuvchi ID si va muddati) qolganiga ishonch hosil qiladi. Agar ortiqcha maxfiy maydon chiqib qolsa, dasturchi uni darhol olib tashlashi lozim. Terminalda o‘quv misolimizni tekshirib ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "h.eyJ1c2VyIjoiYWxpIiwicm9sZSI6Im9xdXZjaGkifQ==.s" > token.txt
    note: uch qismli o‘quv JWT tokeni saqlandi
  - cmd: cut -d . -f 2 token.txt | base64 -d
    out: '{"user":"ali","role":"oquvchi"}'
    note: ikkinchi qism shifrlanmagan JSON matn ekani ko‘rindi
::end

:::simpler
Nuqta bo‘yicha 2-bo‘lakni kesib (`cut -d . -f 2`), `base64 -d` ga bersangiz, JWT ichidagi yozuv shundoqqina ko‘rinadi. Demak unga sir yozish mumkin emas.
:::

:::terminal-task
instruction: Terminalda `echo "h.eyJ1c2VyIjoiYWxpIiwicm9sZSI6Im9xdXZjaGkifQ==.s" > token.txt` buyrug‘ini bajaring, so‘ng `cut -d . -f 2 token.txt | base64 -d` bilan token yuklamasini oching.
matchCommand: (?:^|\|\s*)base64\s+-d$
checkFile: ~/token.txt
:::

## Vazifa 6: Himoyasiz cookie qatorlarini topish

Endi oldingi `sessiya.http` faylimizga qaytamiz. Katta ilovalarda o‘nlab `Set-Cookie` qatori bo‘lishi mumkin va ularning hammasini ko‘z bilan birma-bir o‘qib chiqishda xatoga yo‘l qo‘yish oson. Qaysi qatorda `HttpOnly` bayrog‘i yetishmayotganini tez topish uchun `grep -v` (teskari filtr — berilgan so‘z **qatnashmagan** qatorlarni chiqarish) juda qo‘l keladi.

Bu ikki bosqichli zanjirda ishlaydi: avval `grep "^Set-Cookie:" sessiya.http` faqat cookie berilgan satrlarni ajratadi (aks holda `HTTP/1.1 200 OK` qatori ham `HttpOnly` so‘zi yo‘qligi uchun chiqib ketar edi — bu yangi boshlovchilar tez-tez qiladigan kichik xatodir). Keyin `|` orqali natija `grep -v HttpOnly` ga uzatiladi va faqat `HttpOnly` bayrog‘isiz cookielar qoladi.

Bunday tekshiruvni har bir yangilanishdan oldin o‘tkazish foydali. Chunki ba'zan dasturchi yangi funksiya qo‘shayotganda qo‘shimcha cookie yaratib, unda himoya bayroqlarini unutib qoldiradi. Albatta, `theme=dark` kabi faqat tashqi ko‘rinishga oid cookie uchun `HttpOnly` shart bo‘lmasligi mumkin, lekin foydalanuvchi nomi yoki kirish holatini saqlaydigan har qanday cookie albatta `HttpOnly` va `Secure` bilan himoyalangan bo‘lishi kerak.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep "^Set-Cookie:" sessiya.http | grep -v HttpOnly
    out: |-
      Set-Cookie: theme=dark
      Set-Cookie: debug_user=rustam
    note: HttpOnly bayrog‘isiz ikkita cookie darhol ajralib chiqdi
::end

:::simpler
`grep -v HttpOnly` «ichida HttpOnly so‘zi yo‘q qatorlarni ko‘rsat» degani. Shu yo‘l bilan himoya bayrog‘i unutilgan cookielarni bir zumda topasiz.
:::

:::terminal-task
instruction: Avvalgi `sessiya.http` faylida `grep "^Set-Cookie:" sessiya.http | grep -v HttpOnly` buyrug‘ini ishga tushirib, `HttpOnly` bayrog‘i yo‘q cookie qatorlarini toping.
matchCommand: (?:^|\|\s*)grep\s+-v\s+['"]?HttpOnly['"]?$
checkFile: ~/sessiya.http
:::

## Vazifa 7: Kichik ish: Umumiy kompyuterdagi sessiya xatosi

Keling, dars boshidagi sport to‘garagi portalini (`sport-klub.example`) chuqurroq tekshiramiz. Tahlil paytida siz uchta dalil topdingiz:
1. Server yuborgan sarlavha: `Set-Cookie: klub_sid=4102; Max-Age=2592000; SameSite=Lax` (ya'ni 30 kunlik muddat, `HttpOnly` ham, `Secure` ham yo‘q).
2. `klub_sid` qiymati ketma-ket raqamdan iborat (`4101`, `4102`, `4103`).
3. Rustam kompyuter xonasida «Chiqish» tugmasini bosmasdan brauzerni yopib ketgan.

Bu uchta dalil birlashganda jiddiy xavf yuzaga keladi. Birinchidan, `4102` kabi oddiy ketma-ket raqamni istalgan odam osongina `4103` ga o‘zgartirib, boshqa o‘quvchining sessiyasini taxmin qilishi mumkin. Ikkinchidan, `HttpOnly` va `Secure` yo‘qligi sababli cookie ham skriptlar, ham ochiq tarmoq orqali xavf ostida qoladi. Uchinchidan, 30 kunlik muddat va «Chiqish» bosilmagani tufayli keyingi o‘quvchi Rustamning hisobiga kirib qoldi.

To‘g‘ri himoya rejasi ikki tomonlama bo‘ladi: dasturchi sessiya ID ni uzun tasodifiy satrga almashtirib, `HttpOnly; Secure; SameSite=Lax` qo‘shishi va muddatni qisqartirishi kerak; foydalanuvchi esa umumiy kompyuterda har doim «Chiqish» tugmasini bosishi yoki mehmon/maxfiy (incognito) oynadan foydalanishi lozim.

::steps
- title: 1. Tasodifiy uzun sessiya ID
  body: Ketma-ket 4101, 4102 raqamlari o‘rniga kriptografik tasodifiy uzun identifikator yaratish.
- title: 2. Uchta bayroqni yoqish
  body: Sessiya cookiesiga albatta HttpOnly, Secure va SameSite=Lax bayroqlarini qo‘shish.
- title: 3. Serverda bekor qilish
  body: Foydalanuvchi Chiqish tugmasini bosganda sessiyani server bazasidan darhol o‘chirish.
- title: 4. Umumiy kompyuter odobi
  body: Maktab yoki kutubxona kompyuterida ishni tugatgach hisobdan chiqish va brauzerda parol saqlamaslik.
::end

:::simpler
Ketma-ket raqamli sessiya (4101, 4102) qo‘shni qutining kalitini bir ko‘rishda topib olishga o‘xshaydi. Sessiya kaliti uzun va tasodifiy bo‘lishi, umumiy joyda esa hisobdan albatta chiqish kerak.
:::

:::question
prompt: "Sport klubi saytidagi Set-Cookie: klub_sid=4102 sarlavhasida eng jiddiy kamchiliklar qaysilar?"
options:
  - Cookie nomi ingliz tilida emas, balki o‘zbekcha so‘z bilan yozilgani
  - ID taxmin qilinadigan ketma-ket raqam ekani hamda HttpOnly va Secure yo‘qligi
  - Sarlavha ichida bayroqlar vergul o‘rniga nuqtali vergul bilan ajratilgani
  - Cookie faqat bitta asosiy domen doirasida yuboriladigan qilib cheklangani
answer: ID taxmin qilinadigan ketma-ket raqam ekani hamda HttpOnly va Secure yo‘qligi
explanation: Cookie nomi tili, nuqtali vergul ajratuvchisi va bitta domen bilan cheklanishi normal holat. Haqiqiy zaiflik — taxmin qilinadigan 4102 identifikatori hamda HttpOnly va Secure himoya bayroqlarining yo‘qligidir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz veb-saytlar foydalanuvchini sahifadan sahifaga o‘tganda qanday eslab qolishini to‘liq tushunasiz. [[http]] xotirasiz protokol bo‘lgani uchun server sizni tanib turish maqsadida `Set-Cookie` sarlavhasi orqali brauzerga [[cookie]] ichida [[sessiya]] identifikatori beradi. Har bir xavfsiz sessiya cookieda uzun tasodifiy qiymat va uchta tayanch bayroq turishi shart: `HttpOnly` (JavaScript o‘qiy olmasligi uchun), `Secure` (faqat [[https]] orqali ketishi uchun) hamda `SameSite` (begona saytdan yashirin so‘rov bilan cookie jo‘natilib ketmasligi uchun).

Agar sayt [[jwt]] tokenidan foydalansa, uning o‘rta qismi (payload) shifrlanmagan, shunchaki [[base64]] bilan kodlanganini unutmang — uni `cut` va `base64 -d` bilan har kim ochib o‘qiy oladi, shuning uchun yuklamaga hech qachon parol yoki maxfiy sir yozilmaydi. O‘zingiz esa maktab yoki kutubxonadagi umumiy kompyuterlardan foydalanganda brauzer oynasini shunchaki yopib ketmang — har doim «Chiqish» (Logout) tugmasini bosing. Keyingi darsda brauzerning ichki ishlab chiquvchi vositalari orqali sahifa kodini va tarmoq so‘rovlarini tekshirishni o‘rganasiz.

:::simpler
Cookie — kirgan hisobingizning vaqtinchalik guvohnomasi. Uni tasodifiy va uzun qiling, HttpOnly/Secure/SameSite bilan qulflang, JWT ga sir yozmang va umumiy kompyuterda albatta Chiqish bosing.
:::

:::question
prompt: Umumiy kompyuterda saytdan foydalanib bo‘lgach, hisobingizni himoya qilish uchun qaysi amal eng to‘g‘ri?
options:
  - Faqat brauzer yorlig‘ini (tab) yopib chiqib ketish
  - Sahifani bir marta yangilab (Refresh) qoldirish
  - Saytdagi Chiqish (Logout) tugmasini bosib, sessiyani yopish
  - Manzil satridan https:// so‘zini o‘chirib qo‘yish
answer: Saytdagi Chiqish (Logout) tugmasini bosib, sessiyani yopish
explanation: Yorliqni yopish yoki sahifani yangilash uzoq muddatli sessiya cookieni o‘chirmaydi, https:// ni o‘chirish esa aloqani xavfli qiladi. Chiqish tugmasi serverdagi sessiyani bekor qiladi va cookieni tozalaydi.
:::
