---
id: xavfsiz-wifi
title: Xavfsiz Wi-Fi va mahalliy tarmoq
pathId: tarmoq-asoslari
pathTitle: Tarmoq asoslari
pathOrder: 4
moduleId: tarmoq-himoya
moduleTitle: Tarmoq himoyasi va tahlil
moduleOrder: 2
lessonOrder: 1
prerequisites:
  - tcp-va-paketlar
hasTerminal: true
---

## Senariy

Darsdan so‘ng kutubxona yonidagi qahvaxonada topshiriq yuklamoqchi bo‘lgan o‘quvchilar telefonlarida ikkita o‘xshash Wi-Fi tarmog‘ini ko‘rib qolishdi:

::scene chat
title: Loyiha jamoasi
subtitle: 6 a'zo
time: "16:30"
messages:
  - from: Shahzod
    text: "Wi-Fi ro‘yxatida ikkita tarmoq chiqyapti: Kitob_Kafe_5G (qulfli) va Kitob_Kafe_FREE (ochiq, parolsiz)."
  - from: Lola
    text: "Parol so‘rab o‘tirmaylik, Kitob_Kafe_FREE ga ulanib ketaveraylikmi?"
  - from: Shahzod
    text: "Hozir ofitsiantdan so‘radim — ularning parolsiz tarmog‘i umuman yo‘q ekan!"
  - from: Siz
    me: true
    text: Yaxshiyam so‘rabsiz! Parolsiz o‘xshash nomli tarmoq soxta nuqta (Evil Twin) bo‘lishi mumkin. Unga ulanmang.
::end

Simsiz [[wi-fi]] to‘lqinlari devor va xona bo‘ylab havo orqali tarqaladi — kabeldan farqli o‘laroq, yaqin atrofdagi har qanday qurilma bu signallarni tuta oladi. Bu darsda ochiq Wi-Fi va soxta ulanish nuqtasi xavflarini, [[wpa3|WPA2/WPA3]] shifrlashini, [[mahalliy-tarmoq]] ichidagi [[arp]] va [[mac-manzil]] tushunchasini, [[ortadagi-hujum]] hamda [[vpn]] va uy [[marshrutizator|marshrutizatorini]] himoyalash qoidalarini o‘rganasiz.

## Vazifa 1: Ochiq Wi-Fi va WPA2 / WPA3 shifrlashi farqi

Parolsiz ochiq [[wi-fi]] tarmog‘iga ulanganingizda, telefoningiz va ulanish nuqtasi o‘rtasidagi radio to‘lqinlar shifrlanmagan bo‘ladi. Bu degani, yaqin stolda o‘tirgan begona odam shifrlanmagan [[http]] trafikingizni, qaysi saytlarga kirayotganingizni va hatto himoyasiz formalarga yozgan ma'lumotlaringizni kuzatishi mumkin.

Zamonaviy himoyalangan tarmoqlar [[wpa3|WPA2 yoki WPA3]] standartidan foydalanadi. Ular sizning qurilmangiz va marshrutizator o‘rtasidagi simsiz trafikni kuchli shifrlaydi. Ayniqsa **WPA3** eng zamonaviy standart bo‘lib, parolni oflayn taxmin qilishga ([[brute-force]]) qarshi ancha chidamli va har bir qurilma uchun alohida shifrlash kalitini yaratadi. Eski **WEP** va **WPA** standartlari esa allaqachon eskirgan va ular bir necha daqiqada buzilishi mumkin, shuning uchun ulardan hech qachon foydalanmaslik kerak.

Yangi o‘rganuvchilar ko‘pincha «kafedagi Wi-Fi da parol bor ekan, demak u yerda hamma narsa 100% xavfsiz» deb o‘ylashadi. Aslida umumiy kafe paroli hamma mehmonlarga ma'lum bo‘lgani uchun, xuddi shu tarmoq ichidagi boshqa qurilma baribir tarmoq darajasida xavf tug‘dirishi mumkin. Shuning uchun jamoat joyida ham har doim [[https]] ([[tls]]) ga e'tibor bering.

::compare
leftTitle: Ochiq (parolsiz) Wi-Fi
rightTitle: WPA2 / WPA3 Wi-Fi
rows:
  - label: Simsiz to‘lqin shifrlanishi
    left: Yo‘q (ochiq holda tarqaladi)
    right: Ha, kuchli shifrlangan
    diff: true
  - label: Soxta nuqta (Evil Twin) xavfi
    left: Juda yuqori, har kim bir xil nomda ocha oladi
    right: Parol va rasmiy nom tekshirilganda ancha past
    diff: true
  - label: Ochiq HTTP saytlari
    left: Yaqin atrofdagilar bemalol o‘qiydi
    right: Umumiy tarmoq ichidagi begona hamon xavf tug‘dirishi mumkin
    diff: true
  - label: Tavsiya
    left: Imkon qadar ulanmang, muhim hisobga kirmang
    right: Uy tarmog‘i uchun WPA3 (yoki WPA2-AES) majburiy
    diff: true
::end

:::simpler
Ochiq Wi-Fi — gavjum zalda baland ovozda gaplashishga o‘xshaydi, yaqindagilar hamma so‘zingizni eshitadi. WPA3 esa har bir qurilma uchun alohida yopiq kabina beradi.
:::

:::question
prompt: Uy Wi-Fi marshrutizatorini sozlashda quyidagi himoya standartlaridan qaysi biri eng ishonchli hisoblanadi?
options:
  - Ochiq (parolsiz) tarmoq
  - WEP
  - WPA3 (yoki WPA2/WPA3 aralash rejimi)
  - Faqat tarmoq nomini qisqartirish
answer: WPA3 (yoki WPA2/WPA3 aralash rejimi)
explanation: Parolsiz tarmoq trafikingizni shifrlamaydi, WEP esa eskirgan va oson buziladi, tarmoq nomini qisqartirish esa shifrlash bermaydi. Eng zamonaviy va ishonchli standart WPA3 hisoblanadi.
:::

## Vazifa 2: Soxta Wi-Fi nuqtasi (Evil Twin) va O‘rtadagi hujum (MITM)

Dars boshidagi qahvaxona voqeasiga qaytaylik: `Kitob_Kafe_FREE` nima edi? Kiberxavfsizlikda bunday tuzoq **Evil Twin** («yovuz egizak») deb ataladi. Hujumchi noutbuk yoki kichik qurilma orqali mashhur kafe, aeroport yoki maktab Wi-Fi nomiga o‘xshash parolsiz tarmoq ochib qo‘yadi.

Agar foydalanuvchi bilmasdan shu soxta nuqtaga ulansa, uning barcha trafigi hujumchining qurilmasi orqali o‘tadi — mana shu [[ortadagi-hujum]] (Man-in-the-Middle, MITM) deyiladi. Hujumchi ochiq [[http]] sahifalarni o‘qishi, soxta «Wi-Fi ga kirish uchun parolingizni tasdiqlang» sahifasini chiqarishi yoki shifrlanmagan [[dns]] so‘rovlarini boshqa manzilga burib yuborishi mumkin.

Yangi o‘rganuvchilar ko‘pincha telefonda «Avtomatik ulanish» (Auto-connect) yoqiq turgani uchun telefon oldingi ochiq kafe tarmog‘iga o‘zi ulanib qolganini sezmay qolishadi. Himoyalanish juda oson: birinchidan, Wi-Fi nomini xodimdan aniq so‘rang; ikkinchidan, telefonda ochiq tarmoqlarga avtomatik ulanishni o‘chiring; uchinchidan, agar brauzer «Ulanish xavfsiz emas / Sertifikat noto‘g‘ri» deb qizil ogohlantirish chiqarsa, hech qachon «Baribir davom etish» tugmasini bosmang!

::diagram flow
- Foydalanuvchi telefonini soxta parolsiz Wi-Fi nuqtasiga ulaydi
- Barcha trafik avval hujumchining qurilmasi orqali o‘tadi (MITM)
- Shifrlanmagan HTTP trafik o‘qilishi yoki soxta sahifa ko‘rsatilishi mumkin
- HTTPS sertifikat ogohlantirishi yoki VPN bu tuzoqni fosh etadi va to‘sadi
::end

:::simpler
O‘rtadagi hujum — xatingizni pochta bo‘limi o‘rniga pochta kiyimini kiyib olgan begona odamga berib yuborishga o‘xshaydi. U ochiq otkritkani (HTTP) o‘qiydi, lekin muhrlangan seyf-konvertni (HTTPS) ocha olmaydi.
:::

:::question
prompt: Jamoat Wi-Fi tarmog‘iga ulanganingizda brauzer tanish saytda «Ulanish xavfsiz emas — sertifikat tasdiqlanmadi» degan ogohlantirish chiqarsa, nima qilishingiz kerak?
options:
  - Darhol «Baribir davom etish» tugmasini bosib, parol kiritish
  - Sahifaga kirmasdan, o‘sha Wi-Fi tarmog‘idan uzilish va parol kiritmaslik
  - Brauzer tilini o‘zgartirib qayta urinish
  - Telefon yorqinligini pasaytirish
answer: Sahifaga kirmasdan, o‘sha Wi-Fi tarmog‘idan uzilish va parol kiritmaslik
explanation: Brauzer tili yoki ekran yorqinligi sertifikat xatosiga aloqador emas; «Baribir davom etish» esa sizni to‘g‘ridan-to‘g‘ri MITM tuzog‘iga tushiradi. Bunday ogohlantirishda darhol tarmoqdan uzilish eng xavfsiz qarordir.
:::

## Vazifa 3: Mahalliy tarmoqda MAC manzil va ARP qanday ishlaydi?

Bir xil [[mahalliy-tarmoq]] (LAN) ichidagi qurilmalar bir-birini topishda faqat IP manzilga emas, balki [[mac-manzil|MAC manziliga]] ham tayanadi. MAC manzil — har bir tarmoq kartasining `aa:bb:cc:11:22:33` ko‘rinishidagi apparat manzilidir.

Kompyuteringiz uy [[marshrutizator|marshrutizatoriga]] (`192.168.1.1`) paket yubormoqchi bo‘lganda, uning MAC manzilini bilish uchun [[arp]] (Address Resolution Protocol) so‘rovini butun mahalliy tarmoqqa yuboradi: «`192.168.1.1` kim? Menga MAC manzilingizni ayting!» Haqiqiy marshrutizator javob beradi va kompyuteringiz bu juftlikni o‘zining **ARP jadvaliga** yozib qo‘yadi.

Muammo shundaki, klassik ARP protokoli javobning haqiqiyligini tekshirmaydi. Agar o‘sha Wi-Fi ga ulangan g‘arazli qurilma «`192.168.1.1` — bu MENMAN!» deb soxta ARP javobi yuborsa (ARP soxtalashtirish), boshqa qurilmalar trafikni marshrutizator o‘rniga unga yo‘naltira boshlaydi. Buning eng yaqqol izi ARP jadvalida paydo bo‘ladi: **ikki xil IP manzil bitta bir xil MAC manzilga bog‘lanib qoladi**!

::steps
- title: 1. Oddiy ARP so‘rovi
  body: "Kompyuter mahalliy tarmoqdan so‘raydi: «192.168.1.1 (marshrutizator) ning MAC manzili qaysi?»"
- title: 2. ARP jadvaliga yozish
  body: Har bir IP o‘zining alohida noyob MAC manziliga moslashtirilib saqlanadi.
- title: 3. ARP soxtalashtirish belgisi
  body: Agar ikki xil IP (masalan, marshrutizator va begona qurilma) bitta MAC manzilga yozilib qolsa, bu hujum dalilidir.
- title: 4. Himoya
  body: Brauzerda HTTPS/TLS har doim ma'lumotni shifrlaydi; tarmoq boshqaruvchisi esa ARP jadvalini kuzatadi.
::end

:::simpler
ARP — qorong‘i sinfxonada «Sardor kim?» deb so‘rashga o‘xshaydi. Agar ikki xil ism aytilganda ham bitta ovoz «menman!» deb javob bersa, demak kimdir o‘zini boshqa birov qilib ko‘rsatyapti.
:::

:::question
prompt: Mahalliy tarmoqdagi ARP jadvalida marshrutizator (`192.168.1.1`) ham, boshqa qurilma (`192.168.1.44`) ham bir xil MAC manzilga bog‘lanib qolgani nimadan darak beradi?
options:
  - Internet tezligi ikki barobar oshganidan
  - Tarmoqda ARP soxtalashtirish (kimdir o‘zini marshrutizator qilib ko‘rsatish) urinishi borligidan
  - DNS keshi muvaffaqiyatli tozalanganidan
  - Barcha qurilmalar IPv6 ga o‘tganidan
answer: Tarmoqda ARP soxtalashtirish (kimdir o‘zini marshrutizator qilib ko‘rsatish) urinishi borligidan
explanation: Har bir alohida tarmoq qurilmasining o‘z noyob MAC manzili bo‘ladi. Marshrutizator IP si boshqa qurilmaning MAC manzili bilan bir xil bo‘lib qolishi ARP soxtalashtirish orqali trafikni o‘zi orqali o‘tkazish urinishining tipik belgisidir.
:::

## Vazifa 4: Terminalda ARP jadvalidan takrorlangan MAC ni topish

Keling, haqiqiy tarmoq himoyachisi kabi [[arp]] jadvali (`arp_jadval.txt`) ichidan takrorlangan [[mac-manzil|MAC manzilni]] terminalda bitta quvur bilan topamiz! Normal mahalliy tarmoqda har bir qurilmaning o‘z alohida MAC manzili bo‘ladi, shuning uchun bitta MAC manzil ikki xil IP qarshisida chiqib qolishi ARP soxtalashtirishning bevosita izidir.

`arp_jadval.txt` faylida 1-ustun — IP manzil (`192.168.1.1`), 2-ustun — MAC manzil (`aa:bb:cc:11:22:33`). Bu yerda `uniq -d` (faqat 2 marta va undan ko‘p takrorlangan qatorlarni chiqarish) bayrog‘i ayni muddao. Yangi o‘rganuvchilar ko‘pincha `uniq -u` (yagona qatorlar) bilan `uniq -d` (takrorlangan qatorlar) ni adashtirib yuborishadi va `sort` ni tushirib qoldirishadi.

To‘g‘ri zanjir: `cut -d ' ' -f 2 arp_jadval.txt | sort | uniq -d`. U avval faqat MAC ustunini kesadi, alifbo bo‘yicha yonma-yon tizadi va faqat takrorlangan shubhali MAC manzilni ko‘rsatib beradi:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "192.168.1.1 aa:bb:cc:11:22:33" > arp_jadval.txt
    note: marshrutizator IP si va MAC yozuvi
  - cmd: echo "192.168.1.12 10:20:30:40:50:60" >> arp_jadval.txt
    note: oddiy o‘quvchi noutbuki
  - cmd: echo "192.168.1.44 aa:bb:cc:11:22:33" >> arp_jadval.txt
    note: begona qurilma xuddi o‘sha MAC bilan qayd etilgan
  - cmd: cut -d ' ' -f 2 arp_jadval.txt | sort | uniq -d
    out: aa:bb:cc:11:22:33
    note: takrorlangan MAC manzil bir soniyada topildi
::end

:::simpler
`uniq -d` («duplicates» — takrorlar) faqat ikki yoki undan ko‘p marta uchragan MAC manzilni ko‘rsatadi. Oddiy jadvalda bu buyruq bo‘sh chiqishi kerak; nimadir chiqsa — darhol tekshiring!
:::

:::terminal-task
instruction: |-
  Terminalda `echo -e "192.168.1.1 aa:bb:cc:11:22:33\n192.168.1.12 10:20:30:40:50:60\n192.168.1.44 aa:bb:cc:11:22:33" > arp_jadval.txt` buyrug‘i bilan ARP jadvalini yarating, so‘ng `cut -d ' ' -f 2 arp_jadval.txt | sort | uniq -d` bilan takrorlangan MAC manzilni toping.
matchCommand: (?:^|\|\s*)uniq\s+-d$
checkFile: ~/arp_jadval.txt
:::

## Vazifa 5: Takrorlangan MAC ga bog‘langan barcha IP larni chiqarish

Takrorlangan MAC manzilni (`aa:bb:cc:11:22:33`) topganimizdan so‘ng, tekshiruv hali tugamaydi — endi aynan qaysi IP manzillar shu bitta apparat manziliga bog‘lanib qolganini aniqlashimiz kerak. Buning uchun `grep "aa:bb:cc:11:22:33" arp_jadval.txt` buyrug‘ini ishga tushiramiz.

Natijada ikki qator chiqadi: birinchisi tarmoq darvozasi bo‘lgan [[marshrutizator]] (`192.168.1.1`), ikkinchisi esa o‘zini marshrutizator qilib ko‘rsatishga urinayotgan begona qurilma (`192.168.1.44`). Yangi o‘rganuvchilar ba'zan ikkala IP ni ham adashib bloklab qo‘yishadi — aslida `192.168.1.1` asosiy marshrutizator, muammoli manba esa aynan `192.168.1.44` dir.

Bu dalil asosida tarmoq boshqaruvchisi `192.168.1.44` qurilmasini mahalliy tarmoqdan uzadi va boshqariladigan svitchlarda ARP tekshiruvini (Dynamic ARP Inspection) yoqadi. Oddiy foydalanuvchi sifatida esa siz shunday jamoat tarmoqlarida hech qachon shifrlanmagan `http://` saytlarga parol kiritmasligingiz va HTTPS sertifikat ogohlantirishlariga hushyor bo‘lishingiz lozim.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep "aa:bb:cc:11:22:33" arp_jadval.txt
    out: |-
      192.168.1.1 aa:bb:cc:11:22:33
      192.168.1.44 aa:bb:cc:11:22:33
    note: 192.168.1.1 va 192.168.1.44 bitta MAC da turgani isbotlandi
::end

:::simpler
Takrorlangan MAC manzilni `grep` bilan jadvaldan qidirsangiz, qaysi qurilma marshrutizator qiyofasiga kirgani darhol ko‘rinadi.
:::

:::terminal-task
instruction: Avvalgi `arp_jadval.txt` faylida `grep "aa:bb:cc:11:22:33" arp_jadval.txt` buyrug‘ini bajarib, o‘sha MAC manzilga bog‘langan barcha IP qatorlarini chiqaring.
matchCommand: ^grep\s+['"]?aa:bb:cc:11:22:33['"]?\s+['"]?arp_jadval\.txt['"]?$
checkFile: ~/arp_jadval.txt
:::

## Vazifa 6: Uy marshrutizatori, HTTPS va VPN himoyasi

Uy tarmog‘ingizni ham, jamoat joyidagi aloqangizni ham xavfsiz qilish uchun to‘rtta amaliy qoida yetarli. Birinchidan, uy [[marshrutizator|marshrutizatoringizda]] zavoddan kelgan standart admin parolini (`admin/admin`) albatta kuchli [[parol]] bilan almashtiring va Wi-Fi shifrlashini **WPA3** (yoki WPA2-AES) ga qo‘ying. Ikkinchidan, marshrutizator dasturiy ta'minotini (firmware) muntazam [[yangilanish|yangilab]] turing va keraksiz «tashqi boshqaruv» (Remote Management) funksiyasini o‘chirib qo‘ying.

Uchinchidan, jamoat Wi-Fi da har bir saytda [[https]] borligini tekshiring; agar shoshilinch bank yoki muhim hisobga kirish kerak bo‘lsa, notanish Wi-Fi o‘rniga telefoningizning mobil internetidan (4G/5G) foydalaning. To‘rtinchidan, ishonchli [[vpn]] (Virtual Private Network) qurilmangiz bilan VPN serveri o‘rtasida shifrlangan tunel yaratadi, shuning uchun kafe Wi-Fi egasi yoki tarmoqni tinglayotgan begona sizning DNS so‘rovlaringiz va trafikingizni ko‘ra olmaydi. Lekin ehtiyot bo‘ling: noma'lum «bepul» shubhali VPN ilovalarini o‘rnatmang, chunki ularning o‘zi trafikingizni kuzatishi mumkin!

::diagram tree
id: wifi-defense
title: Wi-Fi va tarmoq himoyasi
description: Uy marshrutizatori va jamoat tarmog‘i uchun asosiy himoya qoidalari.
children:
  - id: home-router
    title: Uy marshrutizatori
    description: WPA3 shifrlash, kuchli Wi-Fi va admin paroli, dasturiy yangilanishlar.
  - id: public-wifi
    title: Jamoat Wi-Fi odobi
    description: Rasmiy nomni so‘rash, avto-ulanishni o‘chirish, muhim ishda mobil internet ishlatish.
  - id: encryption
    title: Shifrlash qatlamlari
    description: Har doim HTTPS (TLS) va zarur bo‘lganda faqat ishonchli VPN tuneli.
::end

:::simpler
Uy eshigiga mustahkam qulf qo‘yish — WPA3 va kuchli admin paroli. Ko‘chada xavfsiz yurish esa — begona parolsiz Wi-Fi ga ulanmaslik, HTTPS ni tekshirish va zarurda mobil internet yoki ishonchli VPN ishlatishdir.
:::

:::question
prompt: Jamoat kafe Wi-Fi tarmog‘ida ishonchli VPN yoqilganda u sizga qanday himoya beradi?
options:
  - Kompyuteringizdagi barcha viruslarni o‘zi topib o‘chiradi
  - Qurilmangiz va VPN serveri o‘rtasida shifrlangan tunel yaratib, mahalliy Wi-Fi dagi begonalardan trafikingizni yashiradi
  - Har qanday fishing saytini avtomatik haqiqiy saytga aylantiradi
  - Wi-Fi parolini butunlay o‘chirib yuboradi
answer: Qurilmangiz va VPN serveri o‘rtasida shifrlangan tunel yaratib, mahalliy Wi-Fi dagi begonalardan trafikingizni yashiradi
explanation: VPN antivirus emas va fishing havolasidan o‘zi qutqarmaydi, Wi-Fi parolini ham o‘chirmaydi. U qurilmangizdan chiqadigan trafikni shifrlangan tunel orqali o‘tkazib, mahalliy tarmoqdagi kuzatuvchilardan himoyalaydi.
:::

## Vazifa 7: Kichik ish: Qahvaxonadagi topshiriqni xavfsiz topshirish

Shahzod va Lola qahvaxonada maktab portaliga (`portal.maktab.example`) kirib, loyiha faylini topshirishlari kerak. Ularning oldida quyidagi holat turibdi:
1. Ro‘yxatda ikkita tarmoq bor: `Kitob_Kafe_5G` (WPA2, ofitsiant parolini berdi) va `Kitob_Kafe_FREE` (parolsiz, xodim bu tarmoq ularniki emasligini aytdi).
2. Lolaning telefoni avvalgi tashriflardan qolgan parolsiz tarmoqlarga avtomatik ulanishga sozlangan.
3. Agar ular `Kitob_Kafe_5G` ga ulanganda ham, portal sahifasi `https://portal.maktab.example` bilan ochilishi va brauzerda sertifikat xatosi chiqmasligi kerak.

Eng xavfsiz harakatlar ketma-ketligi aniq: birinchidan, `Kitob_Kafe_FREE` soxta nuqtasiga umuman ulanmaslik va telefonda ochiq tarmoqlarga avtomatik ulanishni o‘chirish; ikkinchidan, agar imkon bo‘lsa muhim parol kiritish uchun mobil internetdan foydalanish, yoki rasmiy `Kitob_Kafe_5G` da albatta `https://` va sertifikat to‘g‘riligini tekshirish (imkon bo‘lsa ishonchli VPN bilan); uchinchidan, ish tugagach portalda «Chiqish» tugmasini bosish.

::steps
- title: 1. Soxta nuqtani chetlab o‘tish
  body: Ofitsiant tasdiqlamagan parolsiz Kitob_Kafe_FREE tarmog‘iga ulanmaslik.
- title: 2. Avto-ulanishni o‘chirish
  body: Telefon sozlamasida notanish ochiq Wi-Fi larga avtomatik ulanishni bekor qilish.
- title: 3. HTTPS va mobil internet
  body: Muhim hisobga kirishda mobil internetni tanlash yoki rasmiy tarmoqda https:// ni qat'iy tekshirish.
- title: 4. Sertifikatga e'tibor
  body: Agar brauzer sertifikat xatosi ko‘rsatsa, darhol to‘xtash va parol kiritmaslik.
::end

:::simpler
Begona parolsiz Wi-Fi ga ulanmang, mobil internet bor joyda muhim parolni o‘shanda kiriting, va brauzerning qizil sertifikat ogohlantirishini hech qachon e'tiborsiz qoldirmang.
:::

:::question
prompt: Qahvaxonada maktab portaliga login va parol bilan kirish uchun quyidagi variantlardan qaysi biri ENG xavfsiz?
options:
  - Parolsiz Kitob_Kafe_FREE tarmog‘iga ulanib, http:// orqali kirish
  - O‘z telefonining mobil internetidan (4G/5G) foydalanib, https://portal.maktab.example manziliga kirish
  - Sertifikat ogohlantirishini o‘tkazib yuborib, parolni kiritish
  - Boshqa mijozning noutbukida hisobga kirib, Chiqish bosmasdan ketish
answer: O‘z telefonining mobil internetidan (4G/5G) foydalanib, https://portal.maktab.example manziliga kirish
explanation: Parolsiz soxta nuqta, sertifikat ogohlantirishini e'tiborsiz qoldirish va begona qurilmada hisobni ochiq qoldirish katta xavf tug‘diradi. Shaxsiy mobil internet va rasmiy HTTPS manzil umumiy Wi-Fi xavflarini butunlay chetlab o‘tadi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz simsiz va [[mahalliy-tarmoq|mahalliy tarmoqlarni]] himoyalash asoslarini o‘rgandingiz. Parolsiz ochiq [[wi-fi]] va o‘xshash nomli soxta nuqtalar (Evil Twin) [[ortadagi-hujum]] (MITM) xavfini tug‘diradi; umumiy mahalliy tarmoq ichida esa [[arp]] soxtalashtirish orqali ikki xil IP bitta [[mac-manzil|MAC manzilga]] bog‘lanib qolishi mumkin va siz uni `cut | sort | uniq -d` hamda `grep` yordamida topishni mashq qildingiz.

Uy [[marshrutizator|marshrutizatoringizda]] zamonaviy [[wpa3|WPA3]] shifrlashini, kuchli Wi-Fi va admin parolini hamda muntazam dasturiy yangilanishlarni yoqing. Jamoat joylarida esa Wi-Fi nomini xodimdan tekshiring, avtomatik ulanishni o‘chiring, har doim [[https]] ([[tls]]) dan foydalaning, sertifikat ogohlantirishlarini e'tiborsiz qoldirmang va muhim hisoblar uchun shaxsiy mobil internet yoki ishonchli [[vpn]] ni tanlang. Keyingi yakuniy darsda barcha tarmoq bilimlarimizni jamlab, haqiqiy matnli trafik jurnallarini tahlil qilamiz.

:::simpler
Uyda WPA3 va kuchli admin paroli; ko‘chada soxta parolsiz Wi-Fi dan uzoq turing, HTTPS va sertifikatni tekshiring, kerak bo‘lsa mobil internet yoki ishonchli VPN ishlating.
:::

:::question
prompt: Uy Wi-Fi marshrutizatorini xavfsiz qilishda qaysi amallar to‘plami to‘g‘ri?
options:
  - WEP yoqish, zavod admin parolini qoldirish va yangilanishlarni o‘chirish
  - WPA3 yoqish, zavod admin parolini kuchli parolga almashtirish va dasturiy ta'minotni yangilab turish
  - Parolni butunlay olib tashlab, barcha portlarni tashqi internetga ochish
  - Faqat marshrutizator ustiga qog‘oz yopib qo‘yish
answer: WPA3 yoqish, zavod admin parolini kuchli parolga almashtirish va dasturiy ta'minotni yangilab turish
explanation: WEP eskirgan, parolsiz tarmoq va zavod admin paroli esa himoyani yo‘qqa chiqaradi. Zamonaviy WPA3 shifrlash, noyob kuchli parol va muntazam firmware yangilanishlari uy tarmog‘ini ishonchli himoyalaydi.
:::
