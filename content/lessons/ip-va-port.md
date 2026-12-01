---
id: ip-va-port
title: IP manzil va portlar
pathId: tarmoq-asoslari
pathTitle: Tarmoq asoslari
pathOrder: 4
moduleId: tarmoq-tili
moduleTitle: Tarmoq qanday gaplashadi
moduleOrder: 1
lessonOrder: 1
prerequisites:
  - internet-qanday-ishlaydi
  - terminal-bilan-tanishuv
hasTerminal: true
---

## Senariy

Informatika xonasidagi sinov veb-serveri kechqurun noodatiy ulanish oqimini qayd etdi va [[firewall]] monitori signal berdi:

::scene monitor
title: Sinov serveri tarmoq devori
time: "22:10"
metric: Bir daqiqada tekshirilgan portlar soni
from: 3
to: 120
alert: "Ogohlantirish: 203.0.113.77 manzilidan 120 ta turli portga so‘rov"
action: Tarmoq devori keraksiz portlarni yopiq tutdi va skanerni chekladi
result: Faqat 443-portdagi xavfsiz xizmat ochiq qoldi, hujum to‘xtatildi.
::end

Internetda milliardlab telefon, noutbuk va [[server|serverlar]] bir vaqtning o‘zida ma'lumot almashadi. Har bir [[paket]] o‘z egasini adashmasdan topishi uchun ikkita asosiy koordinata kerak: [[ip-manzil]] va [[port]]. Bu darsda IPv4 va IPv6 farqini, shaxsiy va ommaviy manzillarni, asosiy port raqamlarini, [[port-skanerlash]] nima ekanini va terminalda port jurnalini tahlil qilishni o‘rganasiz.

## Vazifa 1: IP manzil turlari — shaxsiy, ommaviy va loopback

Har bir tarmoq qurilmasiga aloqa uchun [[ip-manzil]] beriladi. Lekin hamma IP manzillar ham bir xil maqsadga xizmat qilmaydi; ularni uch asosiy guruhga ajratib tushunish juda qulay. Birinchi guruh — **ommaviy (public) IP**: internetda yagona bo‘ladi va sizning uy [[marshrutizator|marshrutizatoringizni]] yoki sayt serverini butun dunyo bo‘ylab tanitadi (o‘quv misollarida maxsus hujjat diapazonlari ishlatiladi: `192.0.2.x`, `198.51.100.x`, `203.0.113.x`).

Ikkinchi guruh — **shaxsiy (private) IP**: u faqat uy yoki maktab ichidagi [[mahalliy-tarmoq]] uchun ishlatiladi. Masalan, `192.168.1.15` yoki `10.0.0.8` manzillari minglab uylarda bir xil bo‘lishi mumkin, chunki ular to‘g‘ridan-to‘g‘ri tashqi internetga chiqmaydi — uy marshrutizatori ularning barchasini bitta ommaviy IP orqali internetga bog‘laydi. Uchinchi guruh — **loopback (`127.0.0.1`)**: bu har bir kompyuterning «o‘zim» degan ichki manzili bo‘lib, dasturchilar saytni o‘z qurilmasida sinab ko‘rganda ishlatadi.

Yangi o‘rganuvchilar ko‘pincha `192.168.1.5` manzilini ko‘rib, «bu manzilni bilsa birov tashqaridan kompyuterimga kirib oladi» deb xavotirlanishadi. Aslida shaxsiy IP faqat o‘sha mahalliy tarmoq ichidagina ma'no kasb etadi. Lekin aksincha, agar sinov serverini `127.0.0.1` o‘rniga ochiq tarmoqqa chiqarib qo‘ysangiz, himoyalanmagan xizmat hammaga ochilib qoladi.

::diagram tree
id: ip-types
title: IP manzil guruhlari
description: Manzil qaysi diapazonda ekaniga qarab uning qayerda ishlashi aniqlanadi.
children:
  - id: public
    title: Ommaviy (Public) IP
    description: Internetda yagona manzil; sayt serverlari va marshrutizatorning tashqi tomoni uchun.
  - id: private
    title: Shaxsiy (Private) IP
    description: Faqat uy yoki maktab ichki tarmog‘ida (192.168.x.x, 10.x.x.x) ishlatiladi.
  - id: loopback
    title: Loopback (127.0.0.1)
    description: Kompyuterning o‘ziga o‘zi murojaat qiladigan ichki sinov manzili (localhost).
::end

:::simpler
Ommaviy IP — maktabning shahardagi rasmiy pochta manzili. Shaxsiy IP — bino ichidagi «12-xona» raqami (boshqa maktablarda ham 12-xona bor). `127.0.0.1` esa «mening o‘z partam» deganidir.
:::

:::question
prompt: Maktab kompyuterining manzili `192.168.1.24` bo‘lsa, bu qaysi turdagi IP manzil hisoblanadi?
options:
  - Faqat mahalliy tarmoq (LAN) ichida ishlatiladigan shaxsiy IP
  - Butun dunyo internetidan to‘g‘ridan-to‘g‘ri ochiladigan ommaviy IP
  - Faqat HTTPS saytlari uchun ajratilgan DNS manzili
  - Kompyuterning o‘zgarmas zavod MAC manzili
answer: Faqat mahalliy tarmoq (LAN) ichida ishlatiladigan shaxsiy IP
explanation: 192.168.x.x diapazoni butunlay shaxsiy mahalliy tarmoqlar uchun ajratilgan. U ommaviy internet manzili, DNS yozuvi yoki MAC manzil emas.
:::

## Vazifa 2: IPv4 va IPv6 nima bilan farq qiladi?

Hozirgacha ko‘rgan `192.0.2.15` ko‘rinishidagi manzillar **IPv4** deb ataladi. IPv4 nuqtalar bilan ajratilgan to‘rtta sondan iborat bo‘lib, har bir son `0` dan `255` gacha bo‘lishi mumkin (32 bit). Masalan, `192.0.2.300` degan IPv4 manzil mavjud bo‘la olmaydi, chunki `300` raqami `255` dan katta. IPv4 ning eng katta muammosi — undagi jami manzillar soni (taxminan 4,3 milliard) dunyodagi telefon, noutbuk va aqlli qurilmalar uchun yetmay qolganidir.

Ana shu muammoni hal qilish uchun **IPv6** yaratilgan. IPv6 128 bit uzunlikda bo‘lib, ikki nuqta bilan ajratilgan o‘n oltilik (hex) guruhlardan tuziladi, masalan: `2001:db8::1`. Undagi manzillar zaxirasi shu qadar ulkanki, dunyodagi har bir qurilmaga o‘z alohida manzili bemalol yetadi. Bugun internetda IPv4 ham, IPv6 ham yonma-yon ishlaydi.

Yangi o‘rganuvchilar ko‘pincha IPv6 manzilda harflar (`a` dan `f` gacha) ko‘rib, uni domen nomi yoki parol deb o‘ylashadi. Aslida u oddiy o‘n oltilik yozuv, xuddi [[hex-korinish]] darsida ko‘rganingizdek. Xavfsizlikda muhim jihat: agar tarmoq devori ([[firewall]]) qoidasini faqat IPv4 uchun yozib, IPv6 ni unutsangiz, serverning IPv6 tomoni himoyasiz qolishi mumkin.

::compare
leftTitle: IPv4
rightTitle: IPv6
rows:
  - label: Uzunligi
    left: 32 bit (to‘rtta 0..255 soni)
    right: 128 bit (o‘n oltilik guruhlar)
    diff: true
  - label: O‘quv misoli
    left: 198.51.100.20
    right: "2001:db8::20"
    diff: true
  - label: Manzillar zaxirasi
    left: Cheklangan (deyarli tugagan)
    right: Nihoyatda ulkan
    diff: true
  - label: Loopback manzili
    left: 127.0.0.1
    right: "::1"
    diff: true
::end

:::simpler
IPv4 — 4 xonali eski telefon raqamlari tizimi (raqamlar tugab qolgan). IPv6 esa juda ko‘p xonali yangi tizim — hamma yangi qurilmalarga alohida raqam bemalol yetadi.
:::

:::question
prompt: Quyidagi yozuvlardan qaysi biri to‘g‘ri IPv4 manzil bo‘la OLMAYDI?
options:
  - 192.168.0.1
  - 10.0.5.12
  - 198.51.100.310
  - 127.0.0.1
answer: 198.51.100.310
explanation: IPv4 dagi to‘rtta sonning har biri 0 dan 255 gacha bo‘lishi shart. 198.51.100.310 da oxirgi son 310 bo‘lib, 255 dan oshib ketgani uchun yaroqsiz IPv4 manzildir.
:::

## Vazifa 3: Port nima va mashhur portlar qaysilar?

Bitta [[server]] bir vaqtning o‘zida bir nechta xizmatni ko‘rsatishi mumkin: veb-sayt ochib berish, masofadan boshqarish (SSH) va elektron pochta qabul qilish. Paket serverning IP manziliga yetib kelganda, operatsion tizim uni qaysi dasturga berishni [[port]] raqamiga qarab aniqlaydi. Port raqami `0` dan `65535` gacha bo‘ladi (`1..1023` — tizimning mashhur portlari).

Eng ko‘p uchraydigan portlarni bilish har bir himoyachi uchun zarur:
- **22** — SSH (serverni shifrlangan terminal orqali boshqarish)
- **53** — [[dns]] (domen nomini IP ga aylantirish)
- **80** — [[http]] (shifrlanmagan veb)
- **443** — [[https]] (shifrlangan xavfsiz veb)

Ko‘pchilik yangi boshlovchilar portni kompyuter yonidagi jismoniy USB teshigi bilan adashtirishadi. Tarmoqdagi port — bu temir teshik emas, operatsion tizim ichidagi mantiqiy eshik raqamidir. Xavfsizlik qoidasi aniq: serverda faqat chindan kerakli portlar (masalan, veb-serverda 80 va 443) ochiq turishi kerak; keraksiz ochiq portlar hujum maydonini kengaytiradi.

::diagram flow
- "Brauzer 198.51.100.20:443 manziliga paket yuboradi"
- Paket IP bo‘yicha aniq serverni topadi
- Operatsion tizim port raqamiga qaraydi (443)
- Trafik aynan HTTPS veb-server dasturiga uzatiladi
::end

:::simpler
IP manzil — ko‘p qavatli binoning ko‘cha manzili, port esa o‘sha binodagi aniq xonadon raqami. 443-xonadonda HTTPS veb-xizmati, 22-xonadonda esa SSH boshqaruv xonasi joylashgan.
:::

:::question
prompt: Xavfsiz shifrlangan veb-saytlar (HTTPS) odatiy holatda qaysi tarmoq portidan foydalanadi?
options:
  - 22
  - 53
  - 80
  - 443
answer: 443
explanation: 22-port SSH uchun, 53-port DNS uchun, 80-port esa shifrlanmagan oddiy HTTP uchun ishlatiladi. Shifrlangan HTTPS aloqasining standart porti 443 hisoblanadi.
:::

## Vazifa 4: Terminalda portlar jurnalini filtrlash

[[firewall]] (tarmoq devori) serverga kelayotgan har bir ulanish urinishini [[log]] fayliga yozib boradi. Bunday qatorda odatda [[vaqt-belgisi]], manba IP manzili (`SRC=...`) va manzil porti (`DPT=...`) aniq ko‘rsatiladi. Masalan, `22:01 SRC=192.0.2.15 DPT=443` yozuvi soat 22:01 da `192.0.2.15` manzilidan serverning 443-portiga (HTTPS) oddiy tashrif kelganini bildiradi.

Amaliyotda tahlilchi ko‘pincha bitta aniq xizmatga kelgan so‘rovlarni alohida tekshirishi kerak bo‘ladi: masalan, faqat HTTPS (`DPT=443`) yoki faqat SSH (`DPT=22`) ulanishlarini ko‘rish. Yangi o‘rganuvchilar ko‘pincha shunchaki `grep 22 portlar.log` deb yozib xato qilishadi — natijada soat `22:01` yoki `22:02` yozilgan barcha qatorlar ham chiqib ketadi.

Aniq natija olish uchun har doim maydon nomi bilan birga yozing: `grep "DPT=443" portlar.log`. Shunda vaqt yoki IP ichidagi o‘xshash raqamlar aralashmaydi. Himoya nuqtayi nazaridan, siz shu usul bilan ochiq turgan portlarga haqiqatan kimlar kirayotganini muntazam tekshirib tura olasiz. Keling, `portlar.log` faylini yaratib, `DPT=443` qatorlarini ajratib ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "22:01 SRC=192.0.2.15 DPT=443" > portlar.log
    note: oddiy HTTPS ulanishi yozildi
  - cmd: echo "22:02 SRC=203.0.113.77 DPT=22" >> portlar.log
    note: SSH portiga urinish qo‘shildi
  - cmd: echo "22:02 SRC=203.0.113.77 DPT=80" >> portlar.log
    note: HTTP portiga urinish qo‘shildi
  - cmd: echo "22:02 SRC=203.0.113.77 DPT=443" >> portlar.log
    note: HTTPS portiga urinish qo‘shildi
  - cmd: grep "DPT=443" portlar.log
    out: |-
      22:01 SRC=192.0.2.15 DPT=443
      22:02 SRC=203.0.113.77 DPT=443
    note: faqat 443-portga murojaat qilgan qatorlar ajraldi
::end

:::simpler
`DPT` — Destination Port (manzil porti). `grep "DPT=443"` yozsangiz, jurnaldan faqat 443-portga kelgan so‘rovlar chiqib keladi.
:::

:::terminal-task
instruction: Terminalda `echo -e "22:01 SRC=192.0.2.15 DPT=443\n22:02 SRC=203.0.113.77 DPT=22\n22:02 SRC=203.0.113.77 DPT=80\n22:02 SRC=203.0.113.77 DPT=443" > portlar.log` bilan jurnal yarating, so‘ng `grep "DPT=443" portlar.log` buyrug‘ini bajaring.
matchCommand: ^grep\s+['"]?DPT=443['"]?\s+['"]?portlar\.log['"]?(?:\s*\|.*)?$
checkFile: ~/portlar.log
:::

## Vazifa 5: Port skanerlash nima va uni qanday ajratamiz?

[[port-skanerlash]] — bu biror serverdagi ko‘plab portlarga qisqa vaqt ichida ketma-ket ulanish so‘rovi yuborib, qaysi xizmatlar ochiqligini aniqlashdir. Tizim administratorlari o‘z serverlarida unutib qoldirilgan ochiq port yo‘qligini tekshirish uchun bundan qonuniy foydalanishadi. Hujumchilar esa hujumdan oldin razvedka qilish — ochiq eshik topish maqsadida skaner ishga tushirishadi. Eslatma: ruxsatsiz begona serverlarni skanerlash noqonuniy va taqiqlangan.

Tarmoq devori jurnalida port skaneri darhol ko‘zga tashlanadi: oddiy foydalanuvchi faqat 443-portga kiradi, skaner esa bir soniyada 21, 22, 23, 80, 443, 8080 kabi o‘nlab turli portlarni ketma-ket taqillatadi. Terminalda qaysi portlar nishonga olinganini ko‘rish uchun 3-ustunni `cut` bilan kesib, `sort | uniq` orqali noyob ro‘yxat chiqaramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cut -d ' ' -f 3 portlar.log | sort | uniq
    out: |-
      DPT=22
      DPT=443
      DPT=80
    note: jurnalda uchta turli port nishonga olingani aniqlandi
::end

:::simpler
Oddiy mehmon bitta kerakli xonadon eshigini taqillatadi. Port skaneri esa bir necha soniyada ko‘p qavatli uydagi barcha eshik tutqichlarini tortib ko‘radi.
:::

:::terminal-task
instruction: Avval yaratgan `portlar.log` faylida `cut -d ' ' -f 3 portlar.log | sort | uniq` buyrug‘ini bajarib, murojaat qilingan noyob portlar ro‘yxatini chiqaring.
matchCommand: (?:^|\|\s*)uniq$
checkFile: ~/portlar.log
:::

## Vazifa 6: Qaysi IP eng ko‘p portni tekshirganini aniqlash

Endi eng muhim savol: o‘sha ko‘p portlarga murojaat qilayotgan manzil qaysi? Buning uchun `portlar.log` faylining 2-ustunini (`SRC=...`) `cut -d ' ' -f 2` bilan kesib olamiz, so‘ngra `sort` orqali bir xil IP manzillarni yonma-yon tizib, `uniq -c` bilan har bir manzil nechta ulanish qilganini sanaymiz.

Yangi o‘rganuvchilar bu yerda ko‘pincha ikkita narsani unutishadi: birinchidan, `cut` da bo‘sh joy ajratuvchisini qo‘shtirnoqqa olish (`-d ' '`), ikkinchidan esa `uniq -c` dan oldin albatta `sort` yozish. Agar `sort` yozilmasa, orada boshqa IP tushgan qatorlar birlashmay qoladi va hisob noto‘g‘ri chiqadi.

Haqiqiy serverda bitta shubhali IP manzil minglab urinish bilan ro‘yxatda yaqqol ajralib chiqadi. Bunday manzil aniqlangach, tarmoq devorida uni vaqtincha bloklash va serverdagi ochiq portlar ro‘yxatini tekshirib, tashqariga ochiq qolib ketgan keraksiz sinov portlarini (masalan, 8080 yoki 3306) yopib qo‘yish kerak. Quyidagi buyruqni bajarib ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cut -d ' ' -f 2 portlar.log | sort | uniq -c
    out: |-
      1 SRC=192.0.2.15
            3 SRC=203.0.113.77
    note: 203.0.113.77 manzili uchta turli portni ketma-ket tekshirgani ko‘rindi
::end

:::simpler
`cut -d ' ' -f 2` faqat manba IP larni kesib oladi, `sort | uniq -c` esa har biri nechta urinish qilganini sanab, eng faol skanerni ko‘rsatib beradi.
:::

:::terminal-task
instruction: Avvalgi `portlar.log` faylida `cut -d ' ' -f 2 portlar.log | sort | uniq -c` quvurini ishga tushirib, har bir manba IP ning urinishlar sonini hisoblang.
matchCommand: (?:^|\|\s*)uniq\s+-c$
checkFile: ~/portlar.log
:::

## Vazifa 7: Kichik ish: Maktab serverining ochiq portlari tekshiruvi

Maktab veb-serverini (`198.51.100.20`) yangi o‘quv yiliga tayyorlashda tarmoq devori sozlamalari tekshirildi. Hisobotda to‘rtta port ochiq turgani ko‘rindi:
- `443` (HTTPS): barcha o‘quvchilar va ota-onalar saytni ko‘rishi uchun kerak.
- `80` (HTTP): faqat foydalanuvchini avtomatik `https://` ga (`301` bilan) yo‘naltirish uchun ochiq.
- `22` (SSH): butun internetga (`0.0.0.0/0`) parol bilan kirishga ochiq qolib ketgan.
- `3306` (ma'lumotlar bazasi): butun internetga ochiq qolib ketgan, vaholanki baza bilan faqat shu serverdagi veb-ilova (`127.0.0.1`) gaplashishi kerak.

Bu yerda `443` va yo‘naltiruvchi `80` porti zarur. Ammo `3306` (baza porti) ni tashqi internetga ochiq qoldirish eng xavfli xato — uni faqat `127.0.0.1` ga cheklab, tarmoq devorida tashqi kirishni yopish shart. `22` (SSH) portini esa butun dunyoga emas, faqat administratorning ishonchli manziliga ruxsat berib, oddiy parol o‘rniga SSH kalitlariga o‘tkazish lozim.

::compare
leftTitle: Zaruriy tashqi portlar
rightTitle: Yopilishi yoki cheklanishi shart portlar
rows:
  - label: 443 (HTTPS)
    left: Ochiq qoladi (asosiy xavfsiz sayt)
    right: —
  - label: 80 (HTTP -> HTTPS)
    left: Faqat HTTPS ga yo‘naltirish uchun ochiq
    right: —
  - label: 22 (SSH)
    left: —
    right: Faqat administrator IP siga va SSH kalitga cheklanadi
    diff: true
  - label: 3306 (Ma'lumotlar bazasi)
    left: —
    right: Tashqi internetdan butunlay yopiladi (faqat 127.0.0.1)
    diff: true
::end

:::simpler
Do‘konning mijozlar kiradigan eshigi (443) ochiq bo‘ladi, lekin omborxona va kassa eshigi (3306) hech qachon ko‘chaga qaratib ochiq qoldirilmaydi.
:::

:::question
prompt: Maktab veb-serverida ma'lumotlar bazasi (3306-port) bilan faqat o‘sha serverning o‘zidagi veb-ilova ishlasa, 3306-port qanday sozlanishi kerak?
options:
  - Butun internetga ochiq qoldirilib, faqat foydalanuvchi nomi almashtiriladi
  - Tashqi ulanishdan yopilib, faqat mahalliy `127.0.0.1` ga cheklanadi
  - 443-port bilan birlashtirilib, barcha foydalanuvchilarga ochiq qoldiriladi
  - 80-port orqali shifrlanmagan oddiy HTTP ko‘rinishida tashqariga uzatiladi
answer: Tashqi ulanishdan yopilib, faqat mahalliy `127.0.0.1` ga cheklanadi
explanation: Ma'lumotlar bazasini tashqi internetga ochiq qoldirish juda katta xavf tug‘diradi. Agar unga faqat serverdagi ilova murojaat qilsa, 3306-portni faqat 127.0.0.1 (loopback) ichida qoldirish va tarmoq devorida tashqi kirishni yopish eng to‘g‘ri himoyadir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz tarmoqning ikki asosiy manzilini — [[ip-manzil]] va [[port]] tushunchasini chuqur o‘rgandingiz. Endi shaxsiy (`192.168.x.x`, `10.x.x.x`), ommaviy hamda loopback (`127.0.0.1`) manzillarni aniq ajrata olasiz, 32 bitli IPv4 va 128 bitli IPv6 farqini tushunasiz hamda 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS) portlarining vazifasini bilasiz.

Shuningdek, [[port-skanerlash]] izlarini [[firewall]] jurnalida `grep`, `cut`, `sort` va `uniq -c` yordamida topishni mashq qildingiz. Asosiy himoya qoidasini har doim yodda tuting: serverda faqat chindan zarur portlar (masalan, 443) tashqariga ochiq qolsin, ma'lumotlar bazasi kabi ichki xizmatlar esa faqat `127.0.0.1` ga cheklanib, tashqi internetdan yopilsin. Keyingi darsda domen nomlari shu IP manzillarga qanday aylanishini — DNS tizimining ichki ishlashini o‘rganasiz.

:::simpler
IP manzil — qaysi kompyuterga borish, port — o‘sha kompyuterdagi qaysi dasturga kirish. Keraksiz portlarni yoping va logda ko‘p portga urinayotgan manzillarni kuzating.
:::

:::question
prompt: Tarmoq devori (firewall) jurnalida bitta tashqi IP manzil 5 soniya ichida 21, 22, 23, 80, 443, 3306 va 8080 portlariga ulanishga uringani ko‘rindi. Bu nimaning belgisi?
options:
  - Serverda qaysi portlar va xizmatlar ochiqligini tekshiruvchi port skanerlash
  - Oddiy foydalanuvchi veb-sahifadan yuqori sifatli rasmlarni yuklab olayotgani
  - Mahalliy tarmoqdagi Wi-Fi router paroli muvaffaqiyatli yangilanganining belgisi
  - Serverning IPv6 tarmoq manzili avtomatik IPv4 ko‘rinishiga aylanayotgani
answer: Serverda qaysi portlar va xizmatlar ochiqligini tekshiruvchi port skanerlash
explanation: Oddiy rasm yuklash faqat veb portiga (443/80) murojaat qiladi; Wi-Fi paroli va IPv6 tarjimasi bunday ko‘p portli urinish chiqarmaydi. Qisqa vaqtda ko‘plab turli portlarni ketma-ket tekshirish aynan port skanerlashning asosiy belgisidir.
:::
