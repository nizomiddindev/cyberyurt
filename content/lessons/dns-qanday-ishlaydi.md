---
id: dns-qanday-ishlaydi
title: DNS qanday ishlaydi?
pathId: tarmoq-asoslari
pathTitle: Tarmoq asoslari
pathOrder: 4
moduleId: tarmoq-tili
moduleTitle: Tarmoq qanday gaplashadi
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - ip-va-port
hasTerminal: true
---

## Senariy

Maktab fizika to‘garagi sayti (`fizika-klubi.example`) yangi tezroq serverga ko‘chirildi, ammo tushdan keyin sinf chatida g‘alati holat yuz berdi:

::scene chat
title: Fizika to‘garagi
subtitle: 18 a'zo
time: "15:45"
messages:
  - from: Jasur
    text: "Men fizika-klubi.example saytini ochdim — yangi dizayn va yangi topshiriqlar turibdi!"
  - from: Dilshod
    text: "Menda esa hali ham kechagi eski sahifa ochilyapti. Kompyuterim buzildimi?"
  - from: Jasur
    text: "Nega bitta manzil ikkalamizda ikki xil serverni ochyapti?"
  - from: Siz
    me: true
    text: Kompyuteringiz buzilmagan. DNS keshi eski IP manzilni TTL muddati tugaguncha eslab turibdi.
::end

Siz brauzerga `fizika-klubi.example` deb yozganingizda, [[dns]] tizimi bir necha millisoniya ichida bu nomga mos [[ip-manzil|IP manzilni]] topib beradi. Lekin DNS faqat bitta jadval emas — u butun dunyo bo‘ylab tarqalgan ierarxik tizim, turli [[dns-yozuv|DNS yozuvlari]], [[kesh]] va [[ttl]] qoidalari asosida ishlaydi. Bu darsda DNS zanjirini, yozuv turlarini, DNS xavflarini (soxtalashtirish va DNS tuneli) hamda terminalda DNS loglarini tahlil qilishni o‘rganasiz.

## Vazifa 1: DNS qidiruv zanjiri qanday ishlaydi?

Siz brauzerga `fizika-klubi.example` nomini kiritganingizda, kompyuteringiz darhol butun internetga murojaat qilmaydi. Avval o‘zining mahalliy [[kesh]] xotirasiga qaraydi: «yaqinda bu saytga kirgan edimmi?» Agar javob keshda bo‘lmasa, so‘rov internet provayderingiz yoki tanlangan **DNS resolver** (hal qiluvchi server) ga yuboriladi. Odatda DNS so‘rovlari [[udp]] orqali **53-portga** ketadi.

Resolver ham keshida topa olmasa, u uch bosqichli rasmiy daraxtdan so‘rab chiqadi:
1. **Ildiz (Root) server**: `.example` kabi yuqori darajali domen zonasini (TLD) kim boshqarishini aytadi.
2. **TLD server**: `fizika-klubi.example` domeniga qaysi vakolatli server javobgarligini ko‘rsatadi.
3. **Vakolatli (Authoritative) server**: aynan `fizika-klubi.example` ning haqiqiy IP manzilini (`198.51.100.42`) qaytaradi.

Resolver bu javobni sizning kompyuteringizga beradi va keyingi so‘rovlar tezroq bo‘lishi uchun o‘z keshiga ham saqlab qo‘yadi. Yangi o‘rganuvchilar ko‘pincha bitta yagona DNS kompyuteri butun dunyodagi hamma sayt nomini saqlaydi deb o‘ylashadi; aslida esa tizim minglab mustaqil serverlarga bo‘lingan, shuning uchun bitta server ishdan chiqsa ham internet to‘xtab qolmaydi.

::diagram flow
- Brauzer avval mahalliy DNS keshini tekshiradi
- Keshda yo‘q bo‘lsa so‘rov DNS resolverga (53-port) boradi
- Resolver Root -> TLD -> Vakolatli serverdan IP ni oladi
- IP manzil brauzerga qaytadi va keshda vaqtincha saqlanadi
::end

:::simpler
DNS qidiruvi kutubxonada kitob izlashga o‘xshaydi: avval o‘z stoldagi qog‘ozga (kesh) qaraysiz; yo‘q bo‘lsa, yordamchi (resolver) avval qavatni (Root), keyin bo‘limni (TLD), oxirida aniq javonni (Vakolatli server) topib manzilni keltiradi.
:::

:::question
prompt: Kompyuteringizning keshida ham, resolver keshida ham yo‘q bo‘lgan yangi domen nomining haqiqiy IP manzilini oxirgi bo‘lib qaysi server aniq aytib beradi?
options:
  - Vakolatli (Authoritative) DNS server
  - Ildiz (Root) DNS server
  - Yuqori darajali (TLD) DNS server
  - Mahalliy tarmoqdagi Wi-Fi router
answer: Vakolatli (Authoritative) DNS server
explanation: Ildiz (Root) va TLD serverlar faqat keyingi bosqichga yo‘l ko‘rsatadi, router esa so‘rovni resolverga uzatadi. Domenning yakuniy haqiqiy IP manzilini o‘sha domenga mas'ul Vakolatli (Authoritative) DNS server beradi.
:::

## Vazifa 2: Asosiy DNS yozuvlari (A, AAAA, CNAME, MX, TXT)

[[dns]] faqat bitta turdagi javob bermaydi — har bir [[domen]] uchun turli maqsadli [[dns-yozuv|DNS yozuvlari]] saqlanadi. Xavfsizlik tahlilida beshta eng asosiy yozuv turini bilish juda muhim:
- **A yozuvi**: domenni IPv4 manzilga bog‘laydi (masalan, `fizika-klubi.example -> 198.51.100.42`).
- **AAAA yozuvi**: domenni IPv6 manzilga bog‘laydi (`2001:db8::42`).
- **CNAME yozuvi**: bitta domenni boshqa domenning taxallusi (yo‘naltirmasi) qiladi (masalan, `www.fizika-klubi.example -> fizika-klubi.example`).
- **MX yozuvi**: bu domenga kelgan elektron pochtani qaysi pochta serveri qabul qilishini ko‘rsatadi.
- **TXT yozuvi**: ixtiyoriy matnli eslatma saqlaydi; ko‘pincha domenga egalikni tasdiqlash hamda [[fishing]] va soxta xatlarga qarshi SPF/DMARC qoidalarini yozish uchun ishlatiladi.

Yangi o‘rganuvchilar ko‘pincha `MX` va `TXT` yozuvlarini keraksiz deb hisoblashadi. Aslida aynan `TXT` yozuvidagi SPF va DMARC qoidalari begona serverlarga sizning maktabingiz nomidan soxta elektron xat yuborishni to‘sishga yordam beradi.

::diagram tree
id: dns-records
title: Asosiy DNS yozuv turlari
description: Har bir yozuv domen haqida alohida texnik ma'lumotni saqlaydi.
children:
  - id: rec-a
    title: A va AAAA
    description: Domen nomini IPv4 (A) yoki IPv6 (AAAA) manziliga bog‘laydi.
  - id: rec-cname
    title: CNAME
    description: Bitta nomni boshqa asosiy domen nomiga taxallus qilib ulaydi.
  - id: rec-mx
    title: MX
    description: Shu domenning elektron pochtasini qabul qiluvchi pochta serverini ko‘rsatadi.
  - id: rec-txt
    title: TXT
    description: Domen egaligini tasdiqlash va SPF/DMARC pochta himoyasi qoidalarini saqlaydi.
::end

:::simpler
Domen pasportida har bir ma'lumot o‘z qatorida turadi: `A` — uy manzili, `CNAME` — ikkinchi nomi, `MX` — xat qutisi qayerdaligi, `TXT` — rasmiy himoya muhri.
:::

:::question
prompt: Domen nomidan soxta elektron xat yuborilishining oldini oluvchi SPF va DMARC kabi matnli himoya qoidalari qaysi DNS yozuvida saqlanadi?
options:
  - A yozuvida
  - MX yozuvida
  - TXT yozuvida
  - CNAME yozuvida
answer: TXT yozuvida
explanation: A yozuvi IPv4 manzilini, MX pochta serveri manzilini, CNAME esa domen taxallusini ko‘rsatadi. SPF, DKIM va DMARC kabi matnli tasdiqlash qoidalari aynan TXT yozuvida joylashadi.
:::

## Vazifa 3: DNS keshi va TTL qanday ishlaydi?

Endi dars boshidagi savolga aniq javob topamiz: nega Jasurda yangi sayt, Dilshodda esa eski sayt ochildi? Sababi — [[kesh]] va [[ttl]] (Time To Live, yashash muddati). Har bir DNS yozuvining yonida soniyalarda ifodalangan TTL qiymati turadi (masalan, `3600` soniya — ya'ni 1 soat).

Dilshodning kompyuteri yoki provayderi sayt ko‘chirilishidan 20 daqiqa oldin `fizika-klubi.example` ni so‘rab, eski IP manzilni (`192.0.2.10`) keshga yozib qo‘ygan. TTL muddati hali tugamagani uchun Dilshodning qurilmasi yangi so‘rov yubormay, keshdagi eski manzilga ulanyapti. Jasurda esa kesh bo‘sh bo‘lgani uchun resolver yangi IP (`198.51.100.42`) ni olib kelgan.

Tizim administratorlari saytni yangi serverga ko‘chirishdan bir kun oldin TTL qiymatini kichraytirib qo‘yishadi (masalan, `3600` dan `300` soniyaga — 5 daqiqaga). Shunda ko‘chirish paytida barcha foydalanuvchilar tezda yangi serverga o‘tadi. Xavfsizlik tomonidan esa eski yoki buzilgan kesh ma'lumoti (DNS keshini zaharlash) xavfli: agar begona tarmoq sizga soxta DNS javobini berib, unga katta TTL qo‘ysa, brauzeringiz soxta serverga yo‘naltirilishi mumkin. Shuning uchun zamonaviy brauzerlar shifrlangan DNS (DoH — DNS over HTTPS) ni qo‘llab-quvvatlaydi va HTTPS sertifikati soxta serverni darhol fosh etadi.

::steps
- title: 1. Birinchi so‘rov va keshga yozish
  body: Resolver vakolatli serverdan IP va TTL=3600 qiymatini oladi hamda vaqtincha saqlaydi.
- title: 2. Teskari sanash
  body: Har bir soniyada TTL qiymati kamayib boradi; shu paytgacha javob keshdan tez qaytadi.
- title: 3. Muddat tugashi (TTL=0)
  body: Hisoblagich nolga yetgach, keshdagi yozuv o‘chiriladi va resolver yana yangi javob so‘raydi.
- title: 4. Xavfsiz kanal (DoH + HTTPS)
  body: Shifrlangan DNS va HTTPS sertifikat tekshiruvi yo‘lda soxta IP berilishidan himoyalaydi.
::end

:::simpler
TTL — sut qutisidagi yaroqlilik muddati. Muddati tugamaguncha muzlatkichdagidan (keshdan) foydalanasiz; muddati tugagach do‘kondan (vakolatli serverdan) yangisini olib kelasiz.
:::

:::question
prompt: Sayt yangi IP manzilga ko‘chirilgandan keyin ba'zi foydalanuvchilarda bir muddat eski sayt ochilib turishining asosiy sababi nima?
options:
  - Yangi server faqat IPv6 manzillaridan kelgan ulanishlarni qabul qiladi
  - Eski domen nomi 53-port o‘rniga boshqa portga avtomatik ko‘chib qoladi
  - Brauzer yangi HTTPS sertifikatini bir kun davomida ochmay ushlab turadi
  - DNS keshi eski IP manzilni TTL muddati tugaguncha saqlab turadi
answer: DNS keshi eski IP manzilni TTL muddati tugaguncha saqlab turadi
explanation: Bu IPv6, port almashishi yoki HTTPS sertifikati bilan bog‘liq emas. DNS resolver va qurilmalar eski IP javobini belgilangan TTL soniyasi tugamaguncha keshda ushlab turadi.
:::

## Vazifa 4: Terminalda DNS yozuvlarini o‘qish

Amaliyotda himoyachilar va tizim administratorlari biror domenning DNS sozlamalari to‘g‘ri ekanini tekshirish uchun uning eksport qilingan [[dns-yozuv|DNS yozuvlari]] jadvalini o‘qishadi. Har bir qatorda uchta asosiy qism turadi: domen nomi (`fizika-klubi.example`), yozuv turi (`A`, `MX`, `TXT`) va uning qiymati (`198.51.100.42` yoki `v=spf1 -all`).

Ayniqsa `TXT` yozuvi muhim: unda maktab yoki tashkilot nomidan aynan qaysi pochta serveri xat yubora olishini belgilovchi SPF qoidasi turadi. Agar bu yozuv yo‘q bo‘lsa, hujumchilar o‘sha domen nomidan soxta [[fishing]] xatlari jo‘natishi ancha osonlashadi. Yangi o‘rganuvchilar terminalda `grep TXT dns_yozuv.txt` deb bo‘sh joysiz yozib, tasodifan domen nomi ichida `txt` harflari bor boshqa satrlarni ham chiqarib yuborishi mumkin; shuning uchun `grep " TXT "` deb ikki yonidan bo‘sh joy qo‘yib qidirish aniqroq natija beradi.

Keling, terminalda `fizika-klubi.example` domenining `dns_yozuv.txt` faylini yaratamiz va undan aynan `TXT` himoya yozuvini ajratib olamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "fizika-klubi.example A 198.51.100.42" > dns_yozuv.txt
    note: IPv4 manzilini ko‘rsatuvchi A yozuvi
  - cmd: echo "fizika-klubi.example MX mx.pochta.example" >> dns_yozuv.txt
    note: pochta serveri uchun MX yozuvi
  - cmd: echo "fizika-klubi.example TXT v=spf1 -all" >> dns_yozuv.txt
    note: soxta pochta himoyasi uchun TXT yozuvi
  - cmd: grep " TXT " dns_yozuv.txt
    out: fizika-klubi.example TXT v=spf1 -all
    note: domenning TXT himoya yozuvi aniq ajraldi
::end

:::simpler
`grep " TXT "` buyrug‘i domenning barcha DNS qatorlari ichidan aynan tasdiqlash va pochta himoyasi yozilgan TXT satrini topib beradi.
:::

:::terminal-task
instruction: Terminalda `echo -e "fizika-klubi.example A 198.51.100.42\nfizika-klubi.example MX mx.pochta.example\nfizika-klubi.example TXT v=spf1 -all" > dns_yozuv.txt` buyrug‘ini bajaring, keyin `grep " TXT " dns_yozuv.txt` bilan TXT yozuvini chiqaring.
matchCommand: ^grep\s+['"]?\s*TXT\s*['"]?\s+['"]?dns_yozuv\.txt['"]?(?:\s*\|.*)?$
checkFile: ~/dns_yozuv.txt
:::

## Vazifa 5: DNS xavflari va DNS tunelini payqash

Ko‘pchilik [[firewall]] sozlamalari 53-portdagi DNS so‘rovlarini ochiq qoldiradi, chunki DNS siz hech bir sayt ishlamaydi. Aynan shu sababli ayrim murakkab [[zararli-dastur|zararli dasturlar]] **DNS tuneli** deb ataladigan usuldan foydalanadi: ular o‘g‘irlangan ma'lumotni kichik [[hex-korinish|hex]] bo‘laklariga bo‘lib, noma'lum domenning [[subdomen|subdomeni]] sifatida DNS so‘rovi yuboradi (masalan, `01.73616c6f6d.exfil.example`).

Oddiy foydalanuvchining DNS jurnali juda tushunarli ko‘rinadi: `maktab.example`, `fizika-klubi.example`, `kutubxona.example` — qisqa nomlar va kam miqdorda so‘rov. DNS tunelida esa bitta noma'lum asosiy domenga ketma-ket juda uzun, tasodifiy ko‘rinishdagi subdomenlar bilan o‘nlab so‘rovlar ketadi.

Himoyachilar DNS jurnalini kuzatib, bunday g‘alati uzun subdomenlarni tezda payqashadi va o‘sha noma'lum domenni DNS darajasida bloklab qo‘yishadi. Keling, terminalda `dns_soz.log` jurnalini yaratib, shubhali `exfil.example` qatorlarini ajratamiz:

::compare
leftTitle: Oddiy DNS so‘rovi
rightTitle: Shubhali DNS tuneli
rows:
  - label: Subdomen ko‘rinishi
    left: www.fizika-klubi.example
    right: 01.73616c6f6d.exfil.example
    diff: true
  - label: So‘rovlar soni
    left: Kam, keshdan foydalanadi
    right: Har safar yangi noyob subdomen (keshni chetlab o‘tadi)
    diff: true
  - label: Maqsadi
    left: Saytning IP manzilini topish
    right: Ma'lumotni bo‘laklab tashqariga chiqarish
    diff: true
::end

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "16:01 192.168.1.12 fizika-klubi.example" > dns_soz.log
    note: oddiy dars saytiga so‘rov
  - cmd: echo "16:02 192.168.1.19 01.616263.exfil.example" >> dns_soz.log
    note: birinchi shubhali hex subdomen
  - cmd: echo "16:02 192.168.1.19 02.646566.exfil.example" >> dns_soz.log
    note: ikkinchi shubhali hex subdomen
  - cmd: grep "exfil.example" dns_soz.log
    out: |-
      16:02 192.168.1.19 01.616263.exfil.example
      16:02 192.168.1.19 02.646566.exfil.example
    note: ikkala g‘alati DNS so‘rovi bitta qurilmadan (192.168.1.19) chiqqan
::end

:::simpler
DNS tuneli — «telefon raqamingiz necha?» degan savol ichiga maxfiy so‘zlarni yashirib aytib yuborishga o‘xshaydi. Har safar g‘alati uzun subdomen yuborilayotgani logda darhol bilinadi.
:::

:::terminal-task
instruction: Terminalda `echo -e "16:01 192.168.1.12 fizika-klubi.example\n16:02 192.168.1.19 01.616263.exfil.example\n16:02 192.168.1.19 02.646566.exfil.example" > dns_soz.log` buyrug‘ini bajaring, keyin `grep "exfil.example" dns_soz.log` bilan shubhali so‘rovlarni ajrating.
matchCommand: ^grep\s+['"]?exfil\.example['"]?\s+['"]?dns_soz\.log['"]?(?:\s*\|.*)?$
checkFile: ~/dns_soz.log
:::

## Vazifa 6: Qaysi ichki qurilma eng ko‘p DNS so‘rovi yuborganini sanash

DNS tuneli yoki zararlangan kompyuterni aniqlashda navbatdagi qadam — mahalliy tarmoqdagi aynan qaysi ichki IP manzil eng ko‘p shubhali DNS so‘rovi yuborayotganini topishdir. Oldingi vazifada yaratgan `dns_soz.log` faylimizga qarang: 1-ustunda vaqt (`16:02`), 2-ustunda so‘rov yuborgan mahalliy qurilmaning IP manzili (`192.168.1.19`), 3-ustunda esa so‘ralgan domen turibdi.

Yangi o‘rganuvchilar ko‘pincha faqat shubhali domenni (`exfil.example`) bloklash bilan cheklanib, o‘sha so‘rovni yuborayotgan ichki kompyuterni tekshirishni unutib qo‘yishadi. Vaholanki zararli dastur kompyuterda qolsa, ertaga boshqa yangi domen orqali yana ulanishga urinishi mumkin. Shuning uchun `cut -d ' ' -f 2 dns_soz.log | sort | uniq -c` buyrug‘i bilan har bir ichki IP ning faolligini sanab, muammoli qurilmani aniq topish shart.

Natijani olgach, tarmoq administratori `192.168.1.19` qurilmasini tarmoqdan vaqtincha ajratadi, undagi ishlayotgan dasturlarni tekshiradi va tizimni tozalaydi. Quyidagi buyruqni bajarib ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cut -d ' ' -f 2 dns_soz.log | sort | uniq -c
    out: |-
      1 192.168.1.12
            2 192.168.1.19
    note: 192.168.1.19 qurilmasi eng ko‘p so‘rov yuborgani aniqlandi
::end

:::simpler
Qaysi kompyuterdan shubhali DNS so‘rovlari chiqayotganini bilish uchun IP ustunini `cut` bilan kesib, `sort | uniq -c` bilan sanash kifoya.
:::

:::terminal-task
instruction: Avvalgi `dns_soz.log` faylida `cut -d ' ' -f 2 dns_soz.log | sort | uniq -c` quvurini bajarib, har bir ichki qurilmaning DNS so‘rovlari sonini hisoblang.
matchCommand: (?:^|\|\s*)uniq\s+-c$
checkFile: ~/dns_soz.log
:::

## Vazifa 7: Kichik ish: DNS jurnalidagi ikki voqeani ajratish

Maktab tarmog‘i DNS jurnalida bugun ikkita alohida hodisa qayd etildi:
- **1-hodisa**: `fizika-klubi.example` domeniga 15 ta kompyuterdan bittadan oddiy `A` so‘rov ketgan; TTL qiymati 3600 bo‘lgani uchun yangi serverga ko‘chirilgandan so‘ng 40 daqiqa davomida ayrim kompyuterlarda eski IP ishlab turgan.
- **2-hodisa**: `192.168.1.34` kompyuteridan 2 daqiqa ichida `a1.4d6178.noma-lum.example`, `a2.666979.noma-lum.example`, `a3.6b6f64.noma-lum.example` kabi 40 ta har xil hex subdomenli so‘rov ketgan.

Birinchi hodisa mutlaqo normal kesh xatti-harakati — TTL muddati tugashi bilan hamma kompyuter avtomatik yangi IP ni oladi. Ikkinchi hodisa esa yaqqol DNS tuneli belgisidir: bitta qurilma ketma-ket noyob hex subdomenlar bilan noma'lum tashqi domenga ma'lumot uzatmoqda.

Himoyachi sifatida 1-hodisa bo‘yicha foydalanuvchilarga TTL tugashini kutishni (yoki keshni yangilashni) tushuntirasiz; 2-hodisa bo‘yicha esa darhol `noma-lum.example` domenini DNS filtrida bloklab, `192.168.1.34` kompyuterini tarmoqdan uzib tekshirishga o‘tkazasiz.

::compare
leftTitle: 1-hodisa (fizika-klubi.example)
rightTitle: 2-hodisa (noma-lum.example)
rows:
  - label: Subdomenlar
    left: Oddiy asosiy domen
    right: 40 ta uzun hex subdomen
    diff: true
  - label: Manba
    left: Ko‘plab o‘quvchi kompyuterlari
    right: Bitta kompyuter (192.168.1.34)
    diff: true
  - label: Sababi
    left: Oddiy DNS keshi va TTL muddati
    right: DNS tuneli (ma'lumot chiqishi xavfi)
    diff: true
  - label: Chora
    left: TTL tugashini kutish
    right: Domenni bloklash va kompyuterni tekshirish
    diff: true
::end

:::simpler
Eski sahifa bir soatcha turishi oddiy kesh ishi, vahima emas. Ammo bitta kompyuter ketma-ket uzun tushunarsiz subdomenlar so‘rasa, bu jiddiy ogohlantirish — o‘sha kompyuterni darhol tekshirish kerak.
:::

:::question
prompt: Yuqoridagi kichik ishda 2-hodisani (192.168.1.34 dan 40 ta turli hex subdomen so‘rovi) ko‘rgan tarmoq himoyachisi birinchi bo‘lib nima qilishi kerak?
options:
  - "noma-lum.example domenini bloklab, 192.168.1.34 kompyuterini tarmoqdan ajratish"
  - "Maktabdagi barcha DNS yozuvlarining TTL qiymatini bir yilga uzaytirib qo‘yish"
  - "fizika-klubi.example saytining A va MX yozuvlarini serverdan butunlay o‘chirish"
  - "Hech qanday chora ko‘rmay, DNS keshi o‘z-o‘zidan tozalanishini kutib turish"
answer: "noma-lum.example domenini bloklab, 192.168.1.34 kompyuterini tarmoqdan ajratish"
explanation: TTL ni oshirish, zararsiz maktab saytini o‘chirish yoki kutib turish muammoni hal qilmaydi. DNS tunelini to‘xtatish uchun zararli domenni bloklash va zararlangan qurilmani tarmoqdan ajratib tekshirish shart.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz [[dns]] tizimining ichki mexanizmini to‘liq ko‘rib chiqdingiz. Domen nomi IP manzilga to‘rt asosiy qadamda aylanadi: qurilmadagi mahalliy [[kesh]], DNS resolver (53-port, odatda [[udp]]), Root va TLD serverlar hamda yakuniy vakolatli (Authoritative) server. Har bir javob o‘zining [[ttl]] muddati davomida keshda saqlanib, takroriy so‘rovlarni tezlashtiradi.

Shuningdek, beshta asosiy [[dns-yozuv]] turini (`A`, `AAAA`, `CNAME`, `MX`, `TXT`) hamda ikki muhim DNS xavfini — soxta DNS javobi va uzun hex subdomenli DNS tunelini — bilib oldingiz. Himoya uchun brauzerda shifrlangan DNS (DoH) va [[https]] sertifikat tekshiruvidan foydalaning, domen egalari sifatida `TXT` (SPF/DMARC) yozuvlarini sozlang va tarmoq loglarida noodatiy uzun subdomenlarni `grep`, `cut`, `sort`, `uniq -c` bilan kuzatib boring. Keyingi darsda IP manzil topilgandan keyin paketlar tarmoq bo‘ylab qanday harakatlanishini — TCP va UDP protokollarini o‘rganasiz.

:::simpler
DNS — internetning ko‘p bosqichli manzil kitobi. A/AAAA IP beradi, MX pochtani, TXT esa himoya qoidasini saqlaydi; uzun tushunarsiz subdomenlar oqimi esa DNS tunelidan darak beradi.
:::

:::question
prompt: Quyidagi DNS yozuvlari va vazifalarining qaysi juftligi TO‘G‘RI?
options:
  - A -> pochta serveri; AAAA -> domen taxallusi; MX -> IPv4 manzil; TXT -> IPv6 manzil
  - A -> IPv4 manzil; AAAA -> IPv6 manzil; MX -> pochta serveri; TXT -> matnli SPF/DMARC qoidalari
  - CNAME -> IPv4 manzil; TXT -> pochta serveri; A -> matnli SPF qoidasi; MX -> IPv6 manzil
  - AAAA -> pochta serveri; CNAME -> IPv6 manzil; TXT -> domen taxallusi; A -> kesh muddati
answer: A -> IPv4 manzil; AAAA -> IPv6 manzil; MX -> pochta serveri; TXT -> matnli SPF/DMARC qoidalari
explanation: "Boshqa variantlarda DNS yozuvlari va ularning vazifalari o‘rni almashtirib yuborilgan. To‘g‘ri moslik: A (IPv4), AAAA (IPv6), MX (pochta serveri) va TXT (matnli himoya yozuvlari)."
:::
