---
id: trafik-tahlili
title: Trafik tahlili
pathId: tarmoq-asoslari
pathTitle: Tarmoq asoslari
pathOrder: 4
moduleId: tarmoq-himoya
moduleTitle: Tarmoq himoyasi va tahlil
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - xavfsiz-wifi
  - quvurlar
hasTerminal: true
---

## Senariy

Kechqurun maktab tarmog‘ining [[firewall]] monitoring oynasi birdaniga yuqori bloklangan paketlar sonini ko‘rsatdi va tizim butun oqimni matnli `trafik.log` fayliga yozib qo‘ydi:

::scene monitor
title: Maktab tarmoq devori
time: "21:30"
metric: Bloklangan paketlar (1 daqiqada)
from: 4
to: 620
alert: "Ogohlantirish: 198.51.100.66 manzilidan ko‘plab bloklangan urinishlar"
action: Tahlilchi trafik.log faylini grep, cut, sort va uniq bilan tekshirdi
result: Skaner manzili va nishon portlar 2 daqiqada aniqlandi va bloklandi.
::end

Haqiqiy kiberxavfsizlik tahlilchilari tarmoqni faqat rangli grafiklardan emas, balki [[trafik]] yozuvlari (matnli paket va tarmoq devori jurnallari) orqali chuqur o‘rganishadi. Bu yakuniy darsda siz oldingi darslardagi IP, port, DNS, TCP/UDP va Linux [[quvur|quvurlari]] bilimlarini birlashtirib, matnli trafik yozuvlarini `head`, `grep`, `cut`, `sort`, `uniq -c` va `tail` yordamida qadamma-qadam tahlil qilishni mashq qilasiz.

## Vazifa 1: Matnli trafik yozuvi qanday tuziladi?

Tarmoq devori ([[firewall]]) yoki trafik yozib oluvchi tizim har bir ulanishni bitta tartibli matn qatori sifatida saqlaydi. Har bir maydon bo‘sh joy bilan ajratilgan bo‘ladi, shuning uchun uni terminal buyruqlari bilan o‘qish juda qulay. Odatdagi trafik qatori olti asosiy qismdan tashkil topadi:
`21:28 SRC=198.51.100.66 DST=192.0.2.20 DPT=22 PROTO=TCP ACTION=BLOCK`

Bu yozuvni chapdan o‘ngga o‘qiymiz:
1. `21:28` — [[vaqt-belgisi]] (voqea qachon sodir bo‘lgani).
2. `SRC=198.51.100.66` — manba [[ip-manzil|IP manzili]] (paket kimdan keldi).
3. `DST=192.0.2.20` — qabul qiluvchi IP manzili (paket qaysi serverga bordi).
4. `DPT=22` — manzil [[port|porti]] (qaysi xizmatga murojaat qilindi).
5. `PROTO=TCP` — transport protokoli ([[tcp]] yoki [[udp]]).
6. `ACTION=BLOCK` — tarmoq devorining qarori (`ALLOW` — ruxsat berildi, `BLOCK` — to‘sildi).

Yangi o‘rganuvchilar ko‘pincha `SRC` (manba) va `DST` (manzil) ustunlarini adashtirib yuborishadi va hujumchi o‘rniga o‘z serverining IP manzilini bloklab qo‘yishadi. Har doim diqqat bilan tekshiring: hujumni boshlagan tomon — `SRC`, himoyalanayotgan bizning server esa — `DST`.

::diagram tree
id: capture-line
title: Matnli trafik qatori maydonlari
description: Bo‘sh joy bilan ajratilgan har bir ustun alohida savolga javob beradi.
children:
  - id: time-src
    title: Vaqt va SRC (1-2 ustun)
    description: Voqea vaqti hamda paketni yuborgan manba IP manzili.
  - id: dst-dpt
    title: DST va DPT (3-4 ustun)
    description: Paket yetib borgan server IP si va nishonga olingan port raqami.
  - id: proto-action
    title: PROTO va ACTION (5-6 ustun)
    description: Ishlatilgan protokol (TCP/UDP) va tarmoq devorining ALLOW/BLOCK qarori.
::end

:::simpler
Trafik qatori bino qorovulining jurnaliga o‘xshaydi: «21:28 da (vaqt), 198.51.100.66 manzilidan kelgan mehmon (SRC), bizning binoning (DST) 22-eshigini (DPT) taqillatdi — kiritilmadi (BLOCK)».
:::

:::question
prompt: "21:28 SRC=198.51.100.66 DST=192.0.2.20 DPT=22 PROTO=TCP ACTION=BLOCK qatorida qaysi IP manzil paketni YUBORGAN tomon hisoblanadi?"
options:
  - 192.0.2.20
  - 198.51.100.66
  - 22
  - 21:28
answer: 198.51.100.66
explanation: 192.0.2.20 bu DST (paket borgan manzil server), 22 esa DPT (SSH porti), 21:28 esa vaqt belgisidir. Paketni yuborgan manba har doim SRC maydonida ko‘rsatiladi (198.51.100.66).
:::

## Vazifa 2: Trafik fayli bilan tanishish (`head` bilan ko‘zdan kechirish)

Katta [[trafik]] jurnali ba'zan o‘n minglab qatordan iborat bo‘ladi. Yangi o‘rganuvchilar ko‘pincha bunday faylni darhol `cat trafik.log` bilan ekranga chiqarib xato qilishadi — natijada terminal minglab satrga to‘lib, boshidagi ustun tartibi ko‘rinmay qoladi. Tajribali tahlilchi har doim birinchi qadam sifatida `head -n 3 trafik.log` buyrug‘ini ishga tushiradi.

`head -n 3` faylning faqat dastlabki uchta qatorini ko‘rsatib, sizga uchta muhim ma'lumot beradi: ustunlar qanday belgi (bo‘sh joy yoki vergul) bilan ajratilgani, manba IP (`SRC`) nechanchi ustunda turgani hamda `ACTION` ustuni qanday yozilgani. Keyingi `cut` buyrug‘ida qaysi ustun raqamini (`-f 2`) yozishni aynan shu bosqichda aniqlab olasiz.

Shuningdek, agar eng so‘nggi voqealarni ko‘rmoqchi bo‘lsangiz, `tail -n 5` buyrug‘i faylning oxirgi qatorlarini chiqaradi. Keling, o‘ng tomondagi terminalda maktab tarmoq devorining namuna `trafik.log` faylini yaratamiz va `head -n 3` bilan uning tuzilishini o‘rganamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "21:28 SRC=192.0.2.15 DPT=443 ACTION=ALLOW" > trafik.log
    note: oddiy HTTPS ruxsat etilgan qator
  - cmd: echo "21:28 SRC=198.51.100.66 DPT=22 ACTION=BLOCK" >> trafik.log
    note: 22-portga bloklangan urinish
  - cmd: echo "21:28 SRC=198.51.100.66 DPT=80 ACTION=BLOCK" >> trafik.log
    note: 80-portga bloklangan urinish
  - cmd: echo "21:29 SRC=203.0.113.50 DPT=23 ACTION=BLOCK" >> trafik.log
    note: boshqa IP dan bitta bloklangan urinish
  - cmd: echo "21:29 SRC=198.51.100.66 DPT=3306 ACTION=BLOCK" >> trafik.log
    note: baza portiga bloklangan urinish
  - cmd: head -n 3 trafik.log
    out: |-
      21:28 SRC=192.0.2.15 DPT=443 ACTION=ALLOW
      21:28 SRC=198.51.100.66 DPT=22 ACTION=BLOCK
      21:28 SRC=198.51.100.66 DPT=80 ACTION=BLOCK
    note: ustunlar aniq ko‘rindi — 2-ustun SRC, 3-ustun DPT, 4-ustun ACTION
::end

:::simpler
Katta daftar bilan ishlashdan oldin hamma betini o‘qib chiqmay, faqat birinchi uch qatoriga (`head -n 3`) qarab jadval ustunlarini bilib olasiz.
:::

:::terminal-task
instruction: Terminalda `echo -e "21:28 SRC=192.0.2.15 DPT=443 ACTION=ALLOW\n21:28 SRC=198.51.100.66 DPT=22 ACTION=BLOCK\n21:28 SRC=198.51.100.66 DPT=80 ACTION=BLOCK\n21:29 SRC=203.0.113.50 DPT=23 ACTION=BLOCK\n21:29 SRC=198.51.100.66 DPT=3306 ACTION=BLOCK" > trafik.log` bilan trafik faylini yarating, so‘ng `head -n 3 trafik.log` buyrug‘ini bajaring.
matchCommand: ^head\s+-n\s*3\s+['"]?trafik\.log['"]?$
checkFile: ~/trafik.log
:::

## Vazifa 3: Faqat bloklangan qatorlarni `grep` bilan ajratish

Ustunlar tartibini bilib olganimizdan so‘ng, ikkinchi qadam — shovqinni (oddiy `ACTION=ALLOW` qatorlarini) olib tashlab, faqat e'tibor talab qiladigan `ACTION=BLOCK` yozuvlarini [[filtr|filtrlashdir]]. Real maktab yoki tashkilot tarmog‘ida ulanishlarning katta qismi oddiy ruxsat etilgan HTTPS va DNS tashriflari bo‘ladi; ularni chetga olib qo‘ymasangiz, haqiqiy hujum izi ko‘rinmay qoladi.

Yangi o‘rganuvchilar ko‘pincha shunchaki `grep BLOCK trafik.log` yozishadi yoki katta-kichik harfga e'tibor bermay `grep action=block trafik.log` deb bo‘sh natija olishadi. Agar biror domen yoki izohda ham `BLOCK` so‘zi bo‘lsa, ortiqcha qatorlar tushib qolishi mumkin. Shuning uchun aniq maydon nomi bilan `grep "ACTION=BLOCK" trafik.log` yozish (yoki harf katta-kichikligiga ishonch bo‘lmasa `-i` bayrog‘ini qo‘shish) eng to‘g‘ri odatdir.

Quyidagi chizmada butun 5 bosqichli tahlil quvurini va terminalda `ACTION=BLOCK` filtrlash natijasini ko‘ring:

::diagram flow
- "1. Tuzilishni ko‘rish: head -n 3 trafik.log"
- "2. Filtrlash: grep ACTION=BLOCK trafik.log"
- "3. Ustunni kesish: cut -d ' ' -f 2"
- "4. Tartiblash va sanash: sort | uniq -c"
- "5. Eng faolini chiqarish: sort -n | tail -n 1"
::end

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep "ACTION=BLOCK" trafik.log
    out: |-
      21:28 SRC=198.51.100.66 DPT=22 ACTION=BLOCK
      21:28 SRC=198.51.100.66 DPT=80 ACTION=BLOCK
      21:29 SRC=203.0.113.50 DPT=23 ACTION=BLOCK
      21:29 SRC=198.51.100.66 DPT=3306 ACTION=BLOCK
    note: barcha oddiy ALLOW qatorlari olib tashlandi
::end

:::simpler
`grep "ACTION=BLOCK"` — yuzlab oddiy ruxsat etilgan qatorlar ichidan faqat tarmoq devori to‘sgan shubhali urinishlarni ajratib beradigan elak.
:::

:::terminal-task
instruction: Avvalgi `trafik.log` faylida `grep "ACTION=BLOCK" trafik.log` buyrug‘ini ishga tushirib, faqat bloklangan trafik qatorlarini chiqaring.
matchCommand: ^grep\s+['"]?ACTION=BLOCK['"]?\s+['"]?trafik\.log['"]?(?:\s*\|.*)?$
checkFile: ~/trafik.log
:::

## Vazifa 4: `cut`, `sort` va `uniq -c` bilan manba IP larni sanash

Endi uchinchi va to‘rtinchi qadamlarni bitta [[quvur]] (`|`) ga birlashtiramiz. `grep "ACTION=BLOCK" trafik.log` chiqargan har bir qatorda 2-ustun — manba IP (`SRC=...`). Uni `cut -d ' ' -f 2` bilan ajratib olamiz, so‘ng `sort` bilan bir xil manzillarni yonma-yon tizamiz va `uniq -c` bilan har biri necha marta bloklanganini sanaymiz.

Nima uchun `sort` ni tushirib qoldirish mumkin emas? Bizning `trafik.log` faylimizga qarang: `198.51.100.66` ikki marta ketma-ket kelgan, o‘rtasida `203.0.113.50` turibdi, keyin yana `198.51.100.66` kelgan. Agar `sort` yozmasdan to‘g‘ridan-to‘g‘ri `uniq -c` qilsangiz, `198.51.100.66` bitta `3` o‘rniga alohida `2` va `1` bo‘lib bo‘linib qoladi. Bu yangi boshlovchilar eng ko‘p yo‘l qo‘yadigan xatodir.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep BLOCK trafik.log | cut -d ' ' -f 2 | sort | uniq -c
    out: |-
      3 SRC=198.51.100.66
            1 SRC=203.0.113.50
    note: 198.51.100.66 uch marta, 203.0.113.50 bir marta bloklangan
::end

:::simpler
`sort | uniq -c` juftligi kartochkalarni avval ism bo‘yicha taxlab (`sort`), keyin har bir ism nechta ekanini sanashga (`uniq -c`) o‘xshaydi.
:::

:::terminal-task
instruction: Avvalgi `trafik.log` faylida `grep "ACTION=BLOCK" trafik.log | cut -d ' ' -f 2 | sort | uniq -c` quvurini bajarib, har bir bloklangan manba IP ning urinishlar sonini sanang.
matchCommand: (?:^|\|\s*)uniq\s+-c$
checkFile: ~/trafik.log
:::

## Vazifa 5: Eng faol manzilni `sort -n | tail -n 1` bilan darhol topish

Kichik faylda ikkita IP ni ko‘z bilan solishtirish oson, ammo haqiqiy jurnalda yuzlab turli IP manzillar chiqadi. Ular ichidan eng ko‘p bloklangan bitta manzilni bir soniyada ajratish uchun quvur oxiriga ikkita yakuniy buyruq qo‘shamiz:
- `sort -n` — natijalarni alifbo bo‘yicha emas, **son qiymati** bo‘yicha o‘sish tartibida saralaydi (`1`, `3`, `12`, `105`). Yangi boshlovchilar ko‘pincha `-n` bayrog‘ini unutib oddiy `sort` yozishadi; natijada `"105"` raqami `"1"` bilan boshlangani uchun `"3"` dan oldin tushib, eng katta son oxiriga chiqmay qoladi.
- `tail -n 1` — o‘sish tartibidagi ro‘yxatning eng oxirgi, ya'ni eng yuqori sonli qatorini chiqaradi.

Agar sizga eng faol 5 ta manzil kerak bo‘lsa, shunchaki `tail -n 5` yozasiz; yoki teskari kamayish tartibida ko‘rish uchun `sort -nr | head -n 5` ham ishlaydi. Mana shu quvur — tarmoq tahlilchisining eng mashhur kundalik asbobidir. Keling, uni terminalda bosqichma-bosqich sinab ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep BLOCK trafik.log | cut -d ' ' -f 2 | sort | uniq -c > san.txt
    note: har bir IP ning bloklanish sonini faylga saqladik
  - cmd: sort -n san.txt | tail -n 1
    out: 3 SRC=198.51.100.66
    note: sort -n va tail -n 1 eng faol manzilni bitta qatorda berdi
::end

:::simpler
`sort -n` sonlarni kichikdan kattaga tizadi, `tail -n 1` esa eng pastdagi eng katta g‘olibni (eng faol hujumchini) bitta qatorda chiqarib beradi.
:::

:::terminal-task
instruction: Avvalgi `trafik.log` faylida `grep "ACTION=BLOCK" trafik.log | cut -d ' ' -f 2 | sort | uniq -c | sort -n | tail -n 1` quvurini bajarib, eng ko‘p bloklangan IP manzilni bitta qatorda chiqaring.
matchCommand: (?:^|\|\s*)tail\s+-n\s*1$
checkFile: ~/trafik.log
:::

## Vazifa 6: Oddiy trafikni g‘alati (anomaliya) trafikdan qanday ajratamiz?

Buyruqlarni bilish — yarim ish; ikkinchi yarim ish — ko‘rgan natijangizdan to‘g‘ri xulosa chiqarishdir. Tarmoq tahlilida avval **me'yor (baseline)** tushuniladi: sizning tarmog‘ingiz odatdagi kunda qanday ishlaydi? Masalan, maktab veb-serveri uchun kunduzi 443-portga turli foydalanuvchilardan `ALLOW` so‘rovlari kelishi — normal holat.

Anomaliya (g‘alati og‘ish) esa to‘rtta aniq belgidan bilinadi:
1. **Vaqt og‘ishi**: maktab yopiq bo‘lgan kechasi soat 03:00 da ichki kompyuterdan katta tashqi oqim chiqishi.
2. **Port xilma-xilligi**: bitta IP bir daqiqada 22, 23, 80, 443, 3306, 8080 portlarini ketma-ket tekshirishi.
3. **Noodatiy protokol/subdomen**: ichki qurilmadan noma'lum domenga o‘nlab uzun hex DNS so‘rovlari ketishi.
4. **Bloklanish sakrashi**: odatda daqiqasiga 3–5 ta bo‘ladigan `ACTION=BLOCK` birdaniga yuzlab satrga chiqib ketishi.

Yangi o‘rganuvchilar ko‘pincha bitta `ACTION=BLOCK` qatorini ko‘rib darhol vahima qilishadi. Internetda har bir ochiq serverga har kuni tasodifiy avtomatik skanerlar tegib o‘tadi; tarmoq devori ularni bloklayotgani — himoya ishlayotganining belgisidir. Haqiqiy [[insident]] esa o‘sha manzil `ALLOW` bilan kirishga muvaffaq bo‘lganda, ichki qurilma tashqariga g‘alati trafik chiqarganda yoki oqim xizmatni sekinlashtira boshlaganda yuz beradi.

::compare
leftTitle: Oddiy trafik (Me'yor)
rightTitle: Shubhali trafik (Anomaliya)
rows:
  - label: Portlar
    left: Asosan 443 (HTTPS) va 53 (DNS)
    right: 22, 23, 3306, 8080 kabi ko‘plab yopiq portlar
    diff: true
  - label: Yo‘nalish va vaqt
    left: Dars vaqtida o‘quvchilar faolligi
    right: Kechasi 03:00 da bitta ichki IP dan tinimsiz oqim
    diff: true
  - label: DNS so‘rovlari
    left: Qisqa tanish domen nomlari
    right: Ketma-ket uzun hex subdomenlar
    diff: true
  - label: Himoyachi harakati
    left: Kuzatuvda davom etiladi
    right: Dalil yig‘iladi, bloklanadi va tekshiriladi
    diff: true
::end

:::simpler
Bir kishi adashib qo‘ng‘iroq bossa vahima qilmaysiz (bitta `BLOCK`). Ammo kimdir yarim tunda barcha eshiklarni ketma-ket tortib ko‘rsa yoki ichkaridan narsa tashib chiqsa — darhol chora ko‘rasiz.
:::

:::question
prompt: Nima uchun `uniq -c` natijasini eng katta sondan kichikka (yoki kichikdan kattaga) tartiblashda oddiy `sort` o‘rniga `sort -n` ishlatish muhim?
options:
  - Oddiy `sort` faqat dastlabki uchta qatorni tartiblaydi, qolgan qatorlarni esa tashlab ketadi
  - "`sort -n` fayldagi barcha IP manzillarni alohida shifrlab, faqat manba ustunini qoldiradi"
  - Oddiy `sort` sonlarni alifbo kabi solishtirib, `100` ni `20` dan oldin qo‘yadi
  - "`uniq -c` buyrug‘i texnik jihatdan faqat `sort -n` dan keyin ishlashga mo‘ljallangan"
answer: Oddiy `sort` sonlarni alifbo kabi solishtirib, `100` ni `20` dan oldin qo‘yadi
explanation: Oddiy sort qatorlar sonini cheklamaydi va hech narsani shifrlamaydi; uniq -c esa sort dan oldin emas, keyin ishlaydi. Alifbo tartibida "1" belgisi "2" dan oldin kelgani uchun matn tartibi 100 ni 20 dan kichik deb oladi, sort -n esa haqiqiy son qiymati bo‘yicha tartiblaydi.
:::

## Vazifa 7: Kichik ish: Tungi tarmoq jurnalini yakuniy tekshirish

Soat 02:40 da maktab tarmog‘idan uchta qisqa dalil yig‘ildi:
1. `trafik.log` dan `grep "ACTION=BLOCK" | cut -d ' ' -f 2 | sort | uniq -c | sort -n | tail -n 1` natijasi: `480 SRC=198.51.100.66` (barcha 480 urinish `22`, `23`, `3306`, `8080` portlariga qilingan va barchasi `ACTION=BLOCK` bilan to‘silgan).
2. `trafik.log` da ichki `192.168.1.27` kompyuteridan noma'lum `203.0.113.88` manzilining `8443`-portiga `ACTION=ALLOW` bilan 200 marta chiquvchi ulanish qayd etilgan.
3. `dns.log` da aynan shu `192.168.1.27` kompyuteri soat 02:40 da `01.74657374.noma-lum.example` kabi uzun hex subdomenlarga so‘rov yuborgan.

Keling, haqiqiy tahlilchi kabi ustuvorlikni belgilaymiz. 1-dalil (`198.51.100.66`) — bu tashqi port skaneri, ammo tarmoq devori uning barcha 480 urinishini allaqachon `BLOCK` qilgan (demak ichkariga kirmagan; uni qo‘shimcha ravishda qora ro‘yxatga qo‘yib qo‘yish yetarli). Eng **shoshilinch va xavfli** muammo esa 2- va 3-dalildir: tungi soat 02:40 da ichki `192.168.1.27` kompyuteri noma'lum tashqi serverga ruxsat etilgan (`ALLOW`) ulanishlar ochyapti va DNS tuneli belgilarini ko‘rsatyapti.

Demak birinchi navbatda `192.168.1.27` kompyuterini tarmoqdan ajratib tekshirish, `203.0.113.88` va `noma-lum.example` ga chiquvchi trafikni bloklash, so‘ngra tashqi skaner `198.51.100.66` ni ham cheklash kerak.

::steps
- title: 1. Ustuvorlikni aniqlash
  body: Bloklangan tashqi skanerdan ko‘ra, tunda tashqariga ALLOW trafik va DNS tuneli chiqarayotgan ichki 192.168.1.27 kompyuteri ancha xavfliroq.
- title: 2. Ichki qurilmani tarmoqdan ajratish
  body: 192.168.1.27 kompyuterini tarmoqdan uzib, qaysi dastur bu ulanishlarni ochayotganini tekshirish.
- title: 3. Chiquvchi yo‘lni yopish
  body: Tarmoq devorida 203.0.113.88 IP manzilini va DNS filtrida noma-lum.example domenini bloklash.
- title: 4. Tashqi skanerni qayd etish
  body: 198.51.100.66 skanerini cheklab, barcha topilmalarni qisqa insident hisobotiga yozib qo‘yish.
::end

:::simpler
Tashqaridan qulflangan eshikni taqillatayotgan odamdan (`BLOCK`) ko‘ra, yarim tunda ichkaridan deraza orqali narsa uzatayotgan (`ALLOW` + DNS tuneli) holat ancha shoshilinch tekshiruvni talab qiladi.
:::

:::question
prompt: Yuqoridagi tungi tahlilda himoyachi eng BIRINCHI navbatda qaysi holatga shoshilinch chora ko‘rishi kerak?
options:
  - Tunda tashqariga ALLOW trafik va hex DNS yuborayotgan `192.168.1.27` ni ajratib tekshirish
  - Kunduzgi 443-portdagi oddiy HTTPS o‘quvchi so‘rovlarining barchasini bloklab qo‘yish
  - Serverdagi barcha eski va yangi log fayllarini zudlik bilan o‘chirib tozalab tashlash
  - Trafik tezligini ko‘rish uchun tarmoq devorini (firewall) vaqtincha o‘chirib qo‘yish
answer: Tunda tashqariga ALLOW trafik va hex DNS yuborayotgan `192.168.1.27` ni ajratib tekshirish
explanation: Oddiy HTTPS ni bloklash, loglarni o‘chirish yoki tarmoq devorini o‘chirish himoyani buzadi. Tashqi skaner allaqachon BLOCK qilingan, ammo ichki 192.168.1.27 kompyuteri tashqariga faol shubhali trafik chiqarayotgani uchun eng shoshilinch chora aynan unga qaratiladi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Siz «Tarmoq asoslari» yo‘lining barcha besh darsini yakunladingiz. Endi siz tarmoq qanday gaplashishini boshidan oxirigacha aniq tasavvur qilasiz: [[ip-manzil]] va [[port]] paket qayerga va qaysi dasturga borishini belgilaydi, [[dns]] domen nomlarini IP ga o‘giradi, [[tcp]] (uch bosqichli ulanish bilan ishonchli) va [[udp]] (minimal kechikishli tezkor) paketlarni [[marshrutizator|marshrutizatorlar]] hamda [[ttl]] orqali yetkazadi, [[wpa3]], [[https]] ([[tls]]) va [[vpn]] esa mahalliy va simsiz tarmoqni himoyalaydi.

Eng muhimi, siz matnli trafik jurnallarida `SRC` va `DST` ni adashtirmasdan o‘qishni, normal me'yorni anomaliyadan ajratishni hamda terminalda `head`, `grep`, `cut`, `sort`, `uniq -c`, `sort -n` va `tail -n 1` quvuri bilan eng faol manzilni topishni o‘rgandingiz. Endi bu ko‘nikmalarni «Mashq» bo‘limidagi `port-skaner`, `dns-tunel`, `arp-soxtakor` va `http-trafik` masalalarida sinab ko‘rishingiz mumkin.

:::simpler
Trafik tahlilining oltin zanjiri: avval `head` bilan tuzilishni ko‘ring, `grep` bilan muhim qatorlarni ajrating, `cut` bilan ustunni oling, `sort | uniq -c | sort -n | tail -n 1` bilan eng faol manzilni toping.
:::

:::question
prompt: "trafik.log faylida (2-ustun manba IP, 4-ustun ACTION=...) eng ko‘p bloklangan bitta manba IP manzilini topish uchun qaysi quvur to‘g‘ri tuzilgan?"
options:
  - "grep ACTION=ALLOW trafik.log | cut -d ' ' -f 4 | sort | uniq -c | head -n 1"
  - "cat trafik.log | cut -d ' ' -f 2 | uniq -c | sort | head -n 1"
  - "grep ACTION=BLOCK trafik.log | cut -d ' ' -f 4 | sort -n | uniq -d | tail -n 1"
  - "grep ACTION=BLOCK trafik.log | cut -d ' ' -f 2 | sort | uniq -c | sort -n | tail -n 1"
answer: "grep ACTION=BLOCK trafik.log | cut -d ' ' -f 2 | sort | uniq -c | sort -n | tail -n 1"
explanation: Birinchi quvur ALLOW qatorlarini va 4-ustunni oladi, ikkinchisi BLOCK filtri va sort siz uniq -c ishlatadi, uchinchisi esa 2-ustun (manba IP) o‘rniga 4-ustunni kesadi. To‘g‘ri zanjir — ACTION=BLOCK ni ajratish, 2-ustunni kesish, sort | uniq -c bilan sanash va sort -n | tail -n 1 bilan eng faolini chiqarishdir.
:::
