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

Siz `dasturlash-klubi.example` manzilini terdingiz va sahifa bir soniyada ekranga chiqdi. Aslida shu bir soniya ichida qurilmangiz uzoqdagi server bilan bir necha bosqichli aniq suhbat o‘tkazadi. Bu darsda so‘rov serverga qanday yetib borishi, IP manzil, DNS, portlar, HTTP holat kodlari, HTTPS himoyasi va tarmoq trafikini kuzatish qanday ishlashini qadamma-qadam bilib olasiz.

## Vazifa 1: Brauzer va server suhbati

Internet — bu butun dunyo bo‘ylab kabellar, marshrutizatorlar (router) va simsiz aloqa orqali bir-biriga ulangan milliardlab qurilmalar tarmog‘idir. Siz biror saytni ochish uchun telefon yoki kompyuteringizdagi [[brauzer]] dasturidan foydalanasiz. Brauzer tarmoqda **mijoz (client)** vazifasini bajaradi — ya'ni ma'lumot so‘raydi.

Manzil satriga `dasturlash-klubi.example` deb yozib Enter bossangiz, brauzer tarmoq orqali o‘sha sayt fayllari saqlanadigan [[server|serverga]] maxsus so‘rov yuboradi. Server — bu kecha-kunduz ishlab turadigan va kelgan so‘rovlarga javob qaytaradigan kompyuterdir. Server so‘rovni tekshiradi, kerakli HTML, rasm yoki skript fayllarini tayyorlaydi va javob qilib ortga yuboradi. Brauzer esa bu kodni o‘qib, siz ko‘radigan chiroyli sahifaga aylantiradi.

Yangi o‘rganuvchilar ko‘pincha «sayt mening kompyuterim ichida turadi» yoki «internet qandaydir bitta katta bulutda osilib turadi» deb o‘ylashadi. Aslida har bir sayt aniq bir joydagi haqiqiy kompyuterda (serverda) ishlaydi. Xavfsizlik nuqtayi nazaridan bu juda muhim: siz saytga parol yoki shaxsiy ma'lumot kiritganingizda, u sizning qurilmangizdan chiqib, o‘sha uzoqdagi serverga yuboriladi — shuning uchun kimga ulanayotganingizni doimo bilishingiz kerak.

::diagram flow
- Brauzer manzil bo‘yicha so‘rov yuboradi
- Tarmoq so‘rovni serverga yetkazadi
- Server sahifa fayllarini tayyorlaydi
- Brauzer javobni ekranda ko‘rsatadi
::end

:::simpler
Brauzer kafedagi mijozga, server esa oshxonadagi oshpazga o‘xshaydi. Siz menyudan taom so‘raysiz, oshpaz uni tayyorlab yuboradi va dasturxoningizda ko‘rasiz.
:::

:::question
prompt: Sayt fayllarini saqlab, brauzer so‘rovi kelganda ularni yuborib beradigan kompyuter nima deyiladi?
options:
  - Brauzer
  - Server
  - Monitor
  - Klaviatura
answer: Server
explanation: Brauzer sahifani so‘rab ekranda ko‘rsatadigan dastur, monitor tasvir chiqaruvchi ekran, klaviatura esa kiritish qurilmasidir. Sayt fayllarini saqlab so‘rovlarga javob qaytaradigan kompyuter server deyiladi.
:::

## Vazifa 2: IP manzil va DNS tarjimoni

Tarmoqdagi har bir qurilma va server bir-birini topishi uchun uning noyob raqamli manzili — [[ip-manzil|IP manzili]] bo‘ladi. Eng ko‘p uchraydigan IPv4 ko‘rinishi nuqta bilan ajratilgan to‘rtta sondan iborat, masalan: `192.0.2.15` (har bir son 0 dan 255 gacha bo‘ladi). Zamonaviy tarmoqlarda yanada ko‘proq qurilma sig‘ishi uchun uzunroq IPv6 manzillari ham ishlatiladi.

Odamlar uchun o‘nlab saytlarning raqamli IP manzilini yodlab yurish juda qiyin. Shuning uchun saytlarga esda qoladigan matnli [[domen]] nomi beriladi, masalan `dasturlash-klubi.example`. Siz brauzerga domen nomini yozganingizda, kompyuter avval [[dns]] (Domain Name System) serveriga murojaat qiladi. DNS bu nomga qaysi IP manzil mos kelishini qidirib topadi va brauzerga `192.0.2.15` javobini qaytaradi. Shundan keyingina brauzer to‘g‘ridan-to‘g‘ri o‘sha serverga ulanadi.

Yangi o‘rganuvchilar ba'zan «domen nomi bilan IP manzil bitta narsa» deb adashtirishadi. Aslida bitta domen nomi vaqt o‘tib boshqa serverning IP manziliga ko‘chirilishi mumkin. Yana bir muhim xavfsizlik jihati: agar noma'lum umumiy [[wi-fi|Wi-Fi]] tarmog‘ida DNS javobi soxtalashtirilsa, foydalanuvchi bilmasdan soxta serverga yo‘naltirilishi mumkin. Shu sababli muhim ishlarda ishonchli tarmoq va [[https]] tekshiruvi zarur.

::steps
- title: 1. Domen kiritiladi
  body: Siz brauzerga `dasturlash-klubi.example` deb yozasiz.
- title: 2. DNS manzilni topadi
  body: DNS tizimi bu nom `192.0.2.15` IP manziliga tegishli ekanini aytadi.
- title: 3. Serverga ulanadi
  body: Brauzer aynan `192.0.2.15` manzilidagi serverdan sahifani oladi.
::end

:::simpler
DNS telefon kontaktlar kitobiga o‘xshaydi. Siz do‘stingiz ismini bosasiz, telefon esa unga biriktirilgan raqamni topib qo‘ng‘iroq qiladi.
:::

:::question
prompt: DNS tizimining asosiy vazifasi nima?
options:
  - Kompyuterdagi keraksiz fayllarni o‘chirish
  - Foydalanuvchi uchun yangi parol yaratish
  - Domen nomini IP manzilga aylantirish
  - Rasmlar sifatini yuqorilatish
answer: Domen nomini IP manzilga aylantirish
explanation: DNS fayl o‘chirmaydi, parol yaratmaydi va rasm sifatiga ham ta'sir qilmaydi. Uning asosiy vazifasi inson o‘qiydigan domen nomini tarmoq tushunadigan IP manzilga tarjima qilishdir.
:::

## Vazifa 3: Paketlar va xavfsiz kanal

Internet orqali yuboriladigan katta sahifa, video yoki hujjat tarmoq simidan bitta yaxlit bo‘lak bo‘lib o‘tmaydi. Avval u kichik-kichik qismlarga — [[paket|paketlarga]] bo‘linadi. Har bir paketda jo‘natuvchi IP manzili, qabul qiluvchi IP manzili, tartib raqami va ma'lumotning bir bo‘lagi yoziladi. Paketlar tarmoq bo‘ylab turli marshrutizatorlardan o‘tib boradi va qabul qiluvchi qurilmada tartib raqami bo‘yicha yana yaxlit holga yig‘iladi.

Bu paketlar qanday ko‘rinishda ketishi sizning xavfsizligingizni belgilaydi. Oddiy [[http]] protokoli ma'lumotlarni [[ochiq-matn|ochiq matn]] holida yuboradi. Agar siz kafe, vokzal yoki aeroportdagi ochiq [[wi-fi|Wi-Fi]] tarmog‘ida HTTP saytga parol yozsangiz, o‘sha tarmoqdagi boshqa odam maxsus dastur bilan paketlarni tutib, parolingizni bemalol o‘qib olishi mumkin.

[[https]] esa HTTP ustiga [[shifrlash]] (TLS) qatlamini qo‘shadi. Brauzer va server avval maxfiy shifrlash kalitini kelishib oladi, keyin barcha paketlar shifrlangan holda uzatiladi. Keng tarqalgan xato — umumiy Wi-Fi da manzil satriga qaramasdan hisobga kirishdir. Himoya qoidasi: parol yoki shaxsiy ma'lumot kiritishdan oldin manzil `https://` bilan boshlanganiga ishonch hosil qiling.

::compare
leftTitle: Oddiy HTTP
rightTitle: Xavfsiz HTTPS
rows:
  - label: Ma'lumot ko‘rinishi
    left: Ochiq matn holida ketadi
    right: Shifrlangan holatda ketadi
    diff: true
  - label: Umumiy Wi-Fi da
    left: Begonalar parol va xabarni o‘qishi mumkin
    right: Begonalar faqat tushunarsiz shifrlangan baytlarni ko‘radi
    diff: true
  - label: Manzil boshi
    left: http://
    right: https://
    diff: true
::end

:::simpler
HTTP orqali xabar yuborish ochiq otkritkaga o‘xshaydi — pochta yo‘lidagi har bir odam uni o‘qiy oladi. HTTPS esa mustahkam qulflangan konvertga o‘xshaydi, uni faqat haqiqiy qabul qiluvchi ochadi.
:::

:::question
prompt: Kafe Wi-Fi tarmog‘ida hisobga kirayotganda nima uchun HTTPS muhim?
options:
  - Internet tezligi va yuklash darajasi keskin oshib ketadi
  - Telefon batareyasi odatdagidan ancha uzoq vaqtga yetadi
  - Saytdagi barcha reklamalar brauzerda avtomatik o‘chiriladi
  - Ma'lumot yo‘lda shifrlanadi va begonalar o‘qiy olmaydi
answer: Ma'lumot yo‘lda shifrlanadi va begonalar o‘qiy olmaydi
explanation: HTTPS internet tezligini keskin oshirmaydi, batareya quvvatiga ham, reklamalarga ham ta'sir qilmaydi. U brauzer va server orasidagi paketlarni shifrlab, umumiy tarmoqdagi tinglovchilardan himoya qiladi.
:::

## Vazifa 4: Tarmoqdagi g‘alati trafikni payqash

Har bir [[server]] o‘ziga kelgan so‘rovlarni — qachon, qaysi IP manzildan va qaysi sahifa so‘ralganini — [[log]] fayliga yozib boradi. Tarmoq bo‘ylab oqib o‘tayotgan barcha so‘rov va javoblar oqimi [[trafik]] deb ataladi. Oddiy kunda dasturlash klubi saytiga soniyasiga 10–15 ta so‘rov kelishi tabiiy holatdir.

Ammo ba'zan hujumchilar saytni ishdan chiqarish yoki parol tanlash ([[brute-force]]) uchun bitta yoki ko‘plab IP manzildan bir soniyada minglab so‘rov yuborishadi. Bunday haddan tashqari oqim server resurslarini to‘ldirib yuboradi va haqiqiy o‘quvchilar saytga kira olmay qoladi.

Bunday paytda tarmoq himoya tizimi va [[soc]] xodimlari keskin sakrashni darhol payqaydi. Yangi o‘rganuvchilar ba'zan «hujum bo‘lsa, serverni butunlay o‘chirib qo‘yish yoki hamma foydalanuvchini bloklash kerak» deb o‘ylashadi. Aslida to‘g‘ri mudofaa — g‘alati trafik yuborayotgan aynan shubhali IP manzilni vaqtincha cheklash (rate limiting) va qolgan halol foydalanuvchilar uchun xizmatni uzluksiz saqlab qolishdir.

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
Kichik do‘kon eshigiga bir soniyada minglab odam tiqilib qolsa, qorovul hamma mijozni haydamaydi — faqat tartib buzganni cheklab, halol xaridorlarni kiritishda davom etadi.
:::

:::question
prompt: Bitta IP manzildan bir soniyada minglab so‘rov kelayotganini ko‘rgan himoya tizimi nima qiladi?
options:
  - Saytdagi barcha o‘quvchilar hisobini o‘chirib yuboradi
  - Shubhali IP manzilni vaqtincha cheklaydi
  - Barcha foydalanuvchilarning parolini ekranga chiqaradi
  - Serverdagi barcha log fayllarini o‘chirib tashlaydi
answer: Shubhali IP manzilni vaqtincha cheklaydi
explanation: O‘quvchilar hisobini o‘chirish saytning o‘ziga zarar yetkazadi, parollarni chiqarish xavfsizlikni buzadi, loglarni o‘chirish esa dalillarni yo‘qotadi. To‘g‘ri chora — faqat haddan tashqari so‘rov yuborayotgan shubhali IP manzilni cheklashdir.
:::

## Vazifa 5: Ichki va tashqi IP manzillar hamda portlar

Uyingizdagi [[wi-fi|Wi-Fi]] tarmog‘iga telefon, noutbuk va televizor bir vaqtda ulangan bo‘ladi. Ularning har biriga uy marshrutizatori (router) **ichki (mahalliy) IP manzil** beradi — masalan, `192.168.1.10`, `192.168.1.11` yoki `10.0.0.5`. Bu manzillar faqat uyingiz tarmog‘i ichida ishlaydi. Internetga chiqqanda esa provayderingiz routerga bitta **tashqi (ommaviy) IP manzil** (masalan, `203.0.113.25`) ajratadi va router barcha qurilmalarning so‘rovlarini shu yagona tashqi manzil orqali o‘tkazadi.

Ammo bitta serverda bir vaqtning o‘zida bir nechta xizmat ishlashi mumkin: veb-sayt, elektron pochta, masofaviy terminal. So‘rov aynan qaysi dasturga mo‘ljallanganini ajratish uchun **port** raqami ishlatiladi (0 dan 65535 gacha). Masalan, oddiy [[http]] odatda `80`-portda, xavfsiz [[https]] esa `443`-portda ishlaydi.

Yangi boshlovchilar ko‘pincha `192.168.1.5` kabi ichki IP manzilni ko‘rib «endi meni butun internet topib oladi» deb qo‘rqishadi yoki aksincha, uy routerining boshqaruv panelida oddiy standart parolni (`admin/admin`) o‘zgartirmay qoldirishadi. Ichki IP manzil tashqi internetdan to‘g‘ridan-to‘g‘ri ko‘rinmaydi, ammo uy routerining parolini kuchli qilib o‘zgartirish va keraksiz portlarni ochiq qoldirmaslik tarmog‘ingizni begona ulanishlardan himoya qiladi.

::compare
leftTitle: Ichki (mahalliy) IP
rightTitle: Tashqi (ommaviy) IP
rows:
  - label: Namuna manzillar
    left: 192.168.1.10 yoki 10.0.0.5
    right: 203.0.113.25 (provayder beradi)
    diff: true
  - label: Qayerda ishlaydi
    left: Faqat uy yoki maktab ichki tarmog‘ida
    right: Butun internet bo‘ylab ko‘rinadi
    diff: true
  - label: Port bilan bog‘lanishi
    left: Qurilma ichidagi aniq xizmatni tanlaydi
    right: 80 (HTTP) yoki 443 (HTTPS) kabi ochiq xizmatlarga yo‘naltiradi
    diff: false
::end

:::simpler
IP manzil — ko‘p qavatli uyning ko‘cha manzili. Port esa o‘sha uy ichidagi aniq xonadon raqami: 80-xonadonda HTTP, 443-xonadonda esa HTTPS xizmati kutib turadi.
:::

:::question
prompt: Bitta serverda ishlayotgan veb-sayt (HTTPS) va boshqa tarmoq xizmatlarini bir-biridan ajratib, so‘rovni to‘g‘ri dasturga yetkazish uchun nima ishlatiladi?
options:
  - Monitorning piksellar o‘lchami
  - Port raqami (HTTPS uchun 443)
  - Faylning kengaytmasi (.txt)
  - Foydalanuvchi taxallusi
answer: Port raqami (HTTPS uchun 443)
explanation: Monitor o‘lchami va taxallus tarmoq marshrutiga aloqador emas, fayl kengaytmasi esa diskdagi hujjat turini bildiradi. Server ichidagi aniq tarmoq dasturiga ulanish uchun port raqami ishlatiladi.
:::

## Vazifa 6: HTTP so‘rov va javob holat kodlari

Brauzer va server o‘rtasidagi suhbat qat'iy [[protokol]] qoidalari bo‘yicha ketadi. Brauzer serverga so‘rov yuborganda uning ichida **usul (method)** bo‘ladi: sahifani olish uchun odatda `GET`, shakl (masalan, izoh yoki kirish ma'lumoti) yuborish uchun esa `POST` ishlatiladi.

Server javob qaytarganda esa eng boshida uch xonali **holat kodi** turadi. Bu kod so‘rov qanday natija bilan tugaganini bir zumda bildiradi. Masalan, `200 OK` — sahifa muvaffaqiyatli topildi va yuborildi. `301` yoki `302` — sahifa boshqa manzilga ko‘chirilgan, brauzer yangi manzilga o‘tishi kerak (qayta yo‘naltirish). `403 Forbidden` — bu sahifaga kirishga ruxsatingiz yo‘q. `404 Not Found` — so‘ralgan sahifa serverda mavjud emas. `500 Internal Server Error` — server ichida texnik xatolik yuz berdi.

Nega bu kodlar kiberxavfsizlikda muhim? Chunki [[log]] fayllarida bitta IP manzildan bir daqiqada yuzlab `404` yoki `403` javoblari ko‘rinsa, bu kimdir saytning yashirin admin sahifalarini avtomatik qidirayotganidan darak berishi mumkin. Yangi o‘rganuvchilar ko‘pincha `404` xatosini «kompyuterim buzildi» deb o‘ylashadi — aslida bu shunchaki kiritilgan manzil yo‘li serverda topilmaganini anglatadi. Har doim manzil satrida kutilmagan `301/302` yo‘naltirish bo‘lib, sizni boshqa domenga olib ketmaganini tekshirib turing.

::diagram tree
id: http-kodlar
title: HTTP holat kodlari
description: Server javobining birinchi raqami natija qaysi guruhga kirishini darhol aytadi.
children:
  - id: 2xx
    title: 200 — Muvaffaqiyat
    description: So‘rov muvaffaqiyatli bajarildi va server kerakli sahifani yubordi.
  - id: 3xx
    title: 301 / 302 — Qayta yo‘naltirish
    description: Brauzer boshqa URL manzilga o‘tkazildi (yangi domenni doim tekshiring).
  - id: 4xx
    title: 403 / 404 — Mijoz xatosi
    description: 403 — kirish taqiqlangan; 404 — bunday sahifa topilmadi.
  - id: 5xx
    title: 500 — Server xatosi
    description: Server dasturida ichki texnik nosozlik yuz berdi.
::end

:::simpler
HTTP holat kodlari pochta xizmatining qisqa muhrlariga o‘xshaydi: 200 — «yetkazildi», 302 — «boshqa manzilga ko‘chgan», 404 — «bunday xonadon yo‘q», 403 — «kirish taqiqlangan».
:::

:::question
prompt: Server jurnalida (logida) bitta begona IP manzildan 1 daqiqa ichida `/admin`, `/backup`, `/secret` kabi sahifalarga yuzlab `404` va `403` javoblari qayd etildi. Bu nimani anglatishi mumkin?
options:
  - Barcha foydalanuvchilarning telefon batareyasi bir paytda tugab qolganini
  - DNS serveri tarmoqdagi barcha domen nomlarini vaqtincha o‘chirib yuborganini
  - Kimdir avtomatik dastur bilan saytda yashirin sahifalarni qidirayotganini
  - Saytdagi HTTPS shifrlash kalitlari avtomatik ikki barobar uzayganini
answer: Kimdir avtomatik dastur bilan saytda yashirin sahifalarni qidirayotganini
explanation: Telefon batareyasi, DNS o‘chishi yoki HTTPS kalitlari bunday 404/403 ketma-ketligini keltirib chiqarmaydi. Qisqa vaqtda ko‘plab mavjud bo‘lmagan yoki yopiq manzillarga so‘rov yuborish — skanerlash (yashirin sahifa qidirish) belgisidir.
:::

## Vazifa 7: Kichik ish: Umumiy Wi-Fi da shubhali ulanishni tekshirish

Tasavvur qiling, siz kutubxonadagi bepul [[wi-fi|Wi-Fi]] tarmog‘iga ulandingiz va maktabingizning `dasturlash-klubi.example` saytiga kirmoqchisiz. Biroq brauzerda uchta g‘alati holatni sezdingiz:

Birinchidan, sahifa `https://dasturlash-klubi.example` o‘rniga kutilmaganda `http://198.51.100.77/kirish` manziliga yo‘naltirildi (`302`). Ikkinchidan, brauzer satrida `http://` yozilgan va «Himoyalanmagan» ogohlantirishi chiqib turibdi. Uchinchidan, sahifa sizdan darhol login va [[parol|parolingizni]] qayta kiritishni so‘rayapti.

Keling, dalillarni birlashtirib xulosa chiqaramiz: rasmiy domen o‘rniga noma'lum IP manzil (`198.51.100.77`) chiqishi — DNS soxtalashtirilgani yoki tarmoqda noto‘g‘ri yo‘naltirish bo‘layotganidan darak beradi. Aloqa `http://` bo‘lgani uchun kiritilgan har qanday parol ochiq matnda ketadi. Yangi boshlovchilar «baribir dizayni o‘xshash ekan, kirib qo‘yay» deb katta xato qilishadi. To‘g‘ri qaror: hech qanday parol kiritmasdan sahifani darhol yopish, shubhali Wi-Fi dan uzilish va saytga faqat ishonchli tarmoqda `https://` orqali kirishdir.

::steps
- title: 1. Manzil satrini tekshiring
  body: "`dasturlash-klubi.example` o‘rniga `http://198.51.100.77/kirish` chiqqani jiddiy xavf belgisi."
- title: 2. Shifrlash yo‘qligini payqang
  body: "`http://` orqali yuborilgan parol ochiq paketlarda ketadi va umumiy tarmoqda ko‘rinadi."
- title: 3. Darhol to‘xtang va uziling
  body: Parol yozmang, oynani yoping va shubhali bepul Wi-Fi tarmog‘idan chiqib keting.
::end

:::simpler
Do‘konga bordingiz, lekin eshik sizni boshqa qorong‘i xonaga olib kirib, kalitingizni so‘rayapti. Darhol chiqib ketasiz — tarmoqda ham shubhali `http://` va begona IP ko‘rinsa, parol kiritmay sahifani yoping.
:::

:::question
prompt: Kutubxona Wi-Fi tarmog‘ida tanish sayt sizni `http://198.51.100.77/kirish` sahifasiga o‘tkazib, parolingizni so‘rasa nima qilasiz?
options:
  - Parol kiritmasdan sahifani yopasiz va shubhali Wi-Fi tarmog‘idan uzilasiz
  - Sahifa dizayni tanish ko‘rinsa, parolni kiritib tizimni sinab ko‘rasiz
  - IP manzilni sinf guruhiga yuborib, boshqalardan ham kirib ko‘rishni so‘raysiz
  - Manzil oldiga qo‘lda `www.` qo‘shib parol yozishda davom etasiz
answer: Parol kiritmasdan sahifani yopasiz va shubhali Wi-Fi tarmog‘idan uzilasiz
explanation: Dizaynni soxtalashtirish juda oson, havolani guruhga tarqatish boshqalarni ham xavfga qo‘yadi, `www.` qo‘shish esa xavfsizlikni ta'minlamaydi. Begona IP va shifrlanmagan `http://` sahifada parol kiritmay darhol uzilish eng xavfsiz qarordir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz brauzerga sayt nomini yozganingizda parda ortida qanday aniq zanjir ishlashini bilasiz: avval [[dns]] [[domen]] nomini [[ip-manzil|IP manzilga]] aylantiradi, keyin [[brauzer]] kerakli port (masalan, HTTPS uchun `443`) orqali [[server|serverga]] ulanadi. Ma'lumotlar [[paket|paketlarga]] bo‘linib, [[https]] yordamida [[shifrlash|shifrlangan]] holda borib-keladi va server javobni `200`, `302`, `404` kabi holat kodlari bilan qaytaradi.

Tarmoq qanday ishlashini bilish sizga xavfsiz odatlar beradi: umumiy [[wi-fi|Wi-Fi]] tarmoqlarida `http://` sahifalarga parol kiritmaslik, kutilmagan yo‘naltirishlarni sezish va serverdagi g‘alati [[trafik]] hamda [[log]] yozuvlarining ma'nosini tushunish.

Kundalik internet foydalanishida yodda tuting:
- Parol yoki shaxsiy ma'lumot kiritishdan oldin brauzer satrida `https://` borligini va domen nomi to‘g‘ri yozilganini ko‘zdan kechiring.
- Sahifa kutilmaganda `302` orqali siz kutmagan boshqa domenga yo‘naltirsa, to‘xtang va manzilni qayta tekshiring.
- `404` (topilmadi) yoki `403` (ruxsat yo‘q) kabi holat kodlari xatolik sababini ko‘rsatadi; tarmoqda muammo chiqqanda avval manzil va ulanishni tekshiring.

Keyingi darsda brauzer satridagi havolalarni (URL) sinchiklab o‘qishni o‘rganasiz.

::diagram flow
- Domen nomi kiritiladi -> DNS uni IP manzilga aylantiradi
- Brauzer 443-port orqali HTTPS shifrlangan kanal ochadi
- So‘rov paketlarga bo‘linib serverga yetib boradi
- Server holat kodi (masalan, 200 OK) va sahifani qaytaradi
::end

:::simpler
Internet sehr emas, aniq ketma-ketlik: DNS manzilni topadi, paketlar HTTPS konvertida server portiga boradi va server holat kodi bilan javob qaytaradi.
:::

:::question
prompt: Siz brauzerga `https://dasturlash-klubi.example` deb yozganingizda voqealar qaysi to‘g‘ri tartibda sodir bo‘ladi?
options:
  - Server avval brauzerga parol yuboradi -> keyin DNS faylni o‘chiradi -> so‘ng monitor IP manzil yaratadi
  - Brauzer avval barcha paketlarni ochiq HTTP da yuboradi -> sahifa ochilgandan keyin DNS ishga tushadi
  - Router domen nomini `.exe` faylga aylantiradi -> brauzer uni shifrsiz ishga tushirib sahifa ochadi
  - DNS domenni IP manzilga aylantiradi -> brauzer 443-portga HTTPS ulanish ochadi -> server javob qaytaradi
answer: DNS domenni IP manzilga aylantiradi -> brauzer 443-portga HTTPS ulanish ochadi -> server javob qaytaradi
explanation: "DNS ulanishdan oldin ishlaydi (undan keyin emas), monitor IP yaratmaydi, router esa domenni `.exe` ga aylantirmaydi. To‘g‘ri zanjir: DNS tarjimasi -> 443-port orqali HTTPS shifrlangan ulanish -> server javobi."
:::
