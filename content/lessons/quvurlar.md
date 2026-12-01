---
id: quvurlar
title: Quvurlar
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: linux-asoslari
moduleTitle: Linux asoslari
moduleOrder: 3
lessonOrder: 2
prerequisites:
  - fayllarni-qidirish
hasTerminal: true
---

## Senariy

Dasturlash klubi jurnalida o‘nlab qatorlar orasidan qayta-qayta xato kirish qilgan hisobni bir necha soniyada topish kerak bo‘ldi:

::scene monitor
title: Klub kirish tahlili
time: "19:00"
metric: Takrorlangan shubhali so‘rovlar
from: 2
to: 95
alert: "Ogohlantirish: bitta hisobdan 95 ta takroriy kirish"
action: Tahlilchi cut, sort va uniq quvurini ishlatdi
result: Eng ko‘p takrorlangan hisob 3 soniyada topildi.
::end

Linux falsafasining asosiy siri shuki, har bir buyruq bitta kichik ishni mukammal bajaradi (`grep` filtrlaydi, `cut` ustun kesadi, `sort` tartiblaydi, `uniq` takrorlarni sanaydi). Ularni [[quvur]] (`|`) bilan ulasangiz, yuz minglab qatorli jurnallarni bitta qatorda tahlil qila olasiz. Bu darsda standart oqim, yo‘naltirish, `cut`, `sort`, `uniq`, `tee`, `sed` va `&&` zanjirini terminalda amalda mashq qilasiz.

## Vazifa 1: Standart oqim va yo‘naltirish

Linuxda ishga tushgan har bir buyruq [[standart-oqim]] (standard streams) bilan ishlaydi: u kirish ma'lumotini (**stdin** — standart kirish) oladi, normal natijani ekranga (**stdout** — standart chiqish) chiqaradi, xato xabarlarini esa alohida xato oqimiga (**stderr**) yuboradi.

[[yonaltirish|Yo‘naltirish]] (redirection) bu standart chiqishni ekrandan faylga burib yuborish imkonini beradi: bitta `>` belgisi natijani yangi faylga yozadi (agar fayl avval bo‘lsa, eski matnini o‘chirib ustidan yozadi), ikkita `>>` belgisi esa eski mazmunni saqlab, fayl oxiridan yangi qatorlar qo‘shadi.

[[quvur|Quvur]] (`|`) esa bundan ham kuchliroq: u oraliq fayl yaratmasdan, birinchi buyruqning standart chiqishini to‘g‘ridan-to‘g‘ri ikkinchi buyruqning standart kirishiga ulaydi! Yangi o‘rganuvchilar ko‘pincha `>` va `|` ni aralashtirib yuborishadi: agar `sort iz.txt > uniq` deb yozsangiz, `uniq` buyrug‘i ishga tushmaydi — aksincha, joriy papkada `uniq` nomli oddiy matn fayli yaratilib qoladi! Eslab qoling: `>` dan keyin har doim **fayl nomi**, `|` dan keyin esa har doim **buyruq nomi** yoziladi.

::diagram flow
- Birinchi buyruq natijani stdout ga chiqaradi
- Quvur (|) uni ikkinchi buyruqning stdin iga uzatadi
- Ikkinchi buyruq matnni saralab qayta ishlaydi
- Yakuniy natija ekranga yoki > orqali faylga chiqadi
::end

:::simpler
`>` belgisi natijani daftar (fayl) ichiga yozib qo‘yadi. `|` belgisi esa natijani qog‘ozga tushirmasdan to‘g‘ridan-to‘g‘ri keyingi buyruqning qo‘liga uzatadi.
:::

:::question
prompt: "Terminalda `>` va `>>` belgilari o‘rtasidagi asosiy farq nima?"
options:
  - Ikkalasi ham fayldagi eski matnni butunlay o‘chirib yuboradi
  - "`>` faylni yangidan yozadi (eskisini almashtiradi), `>>` esa eski matn oxiriga qo‘shadi"
  - "`>>` faqat rasm fayllarini yozish uchun ishlatiladi"
  - "`>` buyruqlarni quvur qilib ulaydi, `>>` esa papka yaratadi"
answer: "`>` faylni yangidan yozadi (eskisini almashtiradi), `>>` esa eski matn oxiriga qo‘shadi"
explanation: Ikkalasi ham matn bilan ishlaydi, papka yaratmaydi va buyruqlarni quvur qilib ulamaydi (quvur bu `|`). Bitta `>` eski mazmunni almashtiradi, `>>` esa eski qatorlarni saqlab pastidan qo‘shadi.
:::

## Vazifa 2: Ustunni ajratish va tartiblash (`cut`, `sort`)

Jurnal va jadval fayllari ko‘pincha vergul (CSV), bo‘sh joy yoki ikki nuqta bilan ajratilgan ustunlardan iborat bo‘ladi — masalan, `ali,XATO` yoki `vali,OK`. Bunday matndan faqat bitta kerakli ustunni ajratib olish uchun `cut` buyrug‘i ishlatiladi.

`cut -d , -f 1 iz.txt` buyrug‘ida `-d ,` (delimiter) ustunlarni ajratuvchi belgi vergul ekanini, `-f 1` (field) esa 1-ustunni (foydalanuvchi ismlarini) olish kerakligini aytadi. Agar sizga 2-ustun (`XATO`/`OK`) kerak bo‘lsa `-f 2` yoziladi.

Keyin bu natijani `|` orqali `sort` buyrug‘iga uzatsangiz, barcha qatorlar alifbo tartibida tiziladi va bir xil nomlar yonma-yon kelib qoladi! Yangi o‘rganuvchilar ko‘pincha `-d` belgisini noto‘g‘ri ko‘rsatishadi: masalan, faylda ustunlar bo‘sh joy bilan ajratilgan bo‘lsa `-d " "` yozish kerak, vergul bilan ajratilgan bo‘lsa `-d ,`. Aks holda `cut` butun qatorni bitta ustun deb qaytaradi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo -e "ali,XATO\nvali,OK\nali,XATO" > iz.txt
    note: uch qatorli sinov jurnali yaratildi
  - cmd: cut -d , -f 1 iz.txt
    out: |-
      ali
      vali
      ali
    note: faqat birinchi ustun (ismlar) ajratildi
  - cmd: cut -d , -f 1 iz.txt | sort
    out: |-
      ali
      ali
      vali
    note: bir xil ismlar yonma-yon tizildi
::end

:::simpler
`cut -d , -f 1` har qatordan vergulgacha bo‘lgan birinchi so‘zni qaychi bilan kesib oladi. `sort` esa kesilgan so‘zlarni alifbo tartibiga tizib beradi.
:::

:::terminal-task
instruction: Avval `echo -e "ali,XATO\nvali,OK\nali,XATO" > iz.txt` buyrug‘i bilan fayl yarating, so‘ng `cut -d , -f 1 iz.txt` buyrug‘ini bajaring.
matchCommand: ^cut\s+-d\s*['"]?,['"]?\s+-f\s*1\s+['"]?iz\.txt['"]?(?:\s*\|.*)?$
checkFile: ~/iz.txt
:::

## Vazifa 3: Takrorlarni yo‘qotish va sanash (`uniq`, `wc`)

`sort` yordamida bir xil qatorlarni yonma-yon keltirganingizdan so‘ng, sahnaga `uniq` (unique) buyrug‘i chiqadi. U yonma-yon turgan bir xil qatorlar bilan to‘rt xil foydali ish qiladi:
- `uniq` — takrorlangan qatorlardan bittadan qoldirib tozalaydi;
- `uniq -c` (count) — har bir qator necha marta takrorlanganini oldiga yozib sanaydi;
- `uniq -d` (duplicates) — faqat 2 yoki undan ko‘p marta takrorlangan qatorlarni chiqaradi;
- `uniq -u` (unique only) — faqat bir marta uchragan yagona qatorni topib beradi (ko‘plab CTF masalalarida yagona noyob satrni topish uchun eng yaxshi usul!).

Yana bir zarur buyruq — `wc -l`: u quvurdan o‘tgan jami qatorlar sonini sanaydi. Yangi o‘rganuvchilarning eng mashhur xatosi — `sort` qilmasdan to‘g‘ridan-to‘g‘ri `uniq` yozishdir! `iz.txt` da `ali` 1-qatorda va 3-qatorda turibdi; orasida `vali` borligi uchun `sort` siz `uniq` ikkala `ali` ni birlashtira olmaydi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cut -d , -f 1 iz.txt | sort | uniq
    out: |-
      ali
      vali
    note: takrorlangan ismlar bittadan qoldi
  - cmd: sort iz.txt | uniq -u
    out: vali,OK
    note: faqat bir marta uchragan yagona qator topildi
  - cmd: grep XATO iz.txt | wc -l
    out: "2"
    note: XATO qatorlari soni hisoblandi
::end

:::simpler
Avval `sort` bilan bir xil kartochkalarni yonma-yon qo‘ying, keyin `uniq` bilan takrorlarni olib tashlang yoki `uniq -u` bilan butun dastada faqat bitta bo‘lgan yagona qatorni toping.
:::

:::terminal-task
instruction: Terminalda `sort iz.txt | uniq -u` yoki `cut -d , -f 1 iz.txt | sort | uniq` quvurini ishga tushiring.
matchCommand: (?:^|\|\s*)uniq(?:\s+-[cdui]+)?(?:\s+\S+)?$
checkFile: ~/iz.txt
:::

## Vazifa 4: Quvur (`|`) va buyruqlar zanjiri (`&&`) farqi

Terminalda buyruqlarni bir qatorda yozishning yana bir usuli — `&&` bilan [[zanjir]] tuzishdir. Yangi boshlovchilar ba'zan `|` bilan `&&` ni adashtirishadi, lekin ular butunlay boshqa mantiqda ishlaydi.

Quvur (`|`) **ma'lumotni uzatadi**: 1-buyruqning chiqishi 2-buyruqning kirishiga aylanadi (`sort iz.txt | uniq`). Zanjir (`&&`) esa **tartibni boshqaradi**: 1-buyruq ma'lumotini 2-buyruqqa bermaydi, faqat «1-buyruq xatosiz (exit code 0) tugasa, keyin 2-buyruqni bajar» degan shartni qo‘yadi. Masalan, `mkdir test && cd test`: agar `mkdir test` muvaffaqiyatli papka yaratsa, keyin `cd test` ichiga kiradi; agar papka yaratishda xato chiqsa, `cd test` bajarilmaydi va siz noto‘g‘ri joyda qolib ketmaysiz!

Xavfsizlik odati: fayl yaratish va ustida amal bajarishda `;` (xato bo‘lsa ham keyingisini bajaraveradi) o‘rniga `&&` ishlatish ancha xavfsiz, chunki birinchi qadam xato bersa, keyingi qadamlar darhol to‘xtaydi.

::compare
leftTitle: Quvur (|)
rightTitle: Zanjir (&&)
rows:
  - label: Natijani uzatadimi
    left: Ha, 1-chiqish 2-kirishga o‘tadi
    right: Yo‘q, har biri alohida ishlaydi
    diff: true
  - label: Qachon ishlatiladi
    left: Matnni bosqichma-bosqich filtrlash va sanashda
    right: Bir qadam muvaffaqiyatli tugagach keyingisiga o‘tishda
    diff: true
  - label: Namuna
    left: sort iz.txt | uniq
    right: mkdir test && cd test
    diff: true
::end

:::simpler
`|` — «birinchining natijasini ikkinchining qo‘liga ber». `&&` — «birinchi xatosiz tugasa, shundan keyingina ikkinchini bajar».
:::

:::question
prompt: Nima uchun `uniq` buyrug‘idan oldin odatda `sort` ishlatiladi?
options:
  - Chunki `sort` fayldagi barcha raqamlarni harflarga aylantiradi
  - Chunki `uniq` faqat bitta qatorli bo‘sh fayllarda ishlaydi
  - Chunki `uniq` faqat yonma-yon turgan bir xil qatorlarni ko‘radi va birlashtiradi
  - Chunki `uniq` buyrug‘i `sort` siz faylni o‘chirib yuboradi
answer: Chunki `uniq` faqat yonma-yon turgan bir xil qatorlarni ko‘radi va birlashtiradi
explanation: "`sort` raqamlarni harfga aylantirmaydi, `uniq` faylni o‘chirmaydi va ko‘p qatorli matnlar uchun yaratilgan. U faqat qo‘shni takrorlarni ko‘rgani uchun avval `sort` bilan bir xil qatorlar yonma-yon keltiriladi."
:::

## Vazifa 5: Eng ko‘p takrorlanganlarni yuqoriga chiqarish (`uniq -c | sort -rn`)

SOC tahlilchisi 50 000 qatorli jurnaldan «eng ko‘p xato qilgan 5 ta hisob yoki IP qaysi?» degan savolga bitta quvur bilan javob topadi. Buning siri — `uniq -c` dan keyin yana bir marta **`sort -rn`** ishlatishdir!

Nima uchun oddiy `sort` emas, aynan `-rn`? Chunki `-n` (numeric) sonlarni matn sifatida emas, **haqiqiy son sifatida** tartiblaydi (aks holda matn tartibida `"10"` soni `"2"` dan kichik bo‘lib qoladi!). `-r` (reverse) esa eng katta sonni eng tepaga (kamayish tartibida) chiqaradi.

Oxirida `| head -n 1` qo‘shsangiz, minglab foydalanuvchi orasidan eng faol bitta shubhali nom darhol ekraningizda turadi! Mana shunday: `cut -d , -f 1 iz.txt | sort | uniq -c | sort -rn`.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cut -d , -f 1 iz.txt | sort | uniq -c | sort -rn | head -n 1
    out: "2 ali"
    note: eng ko‘p takrorlangan foydalanuvchi soni bilan birga tepaga chiqdi
::end

:::simpler
`uniq -c` har bir nom nechta ekanini sanab oldiga yozadi, `sort -rn` esa eng katta raqamli qatorni eng birinchi o‘ringa olib chiqadi.
:::

:::terminal-task
instruction: Terminalda `cut -d , -f 1 iz.txt | sort | uniq -c | sort -rn` quvurini ishga tushirib, eng ko‘p uchragan foydalanuvchini tepaga chiqaring.
matchCommand: (?:^|\|\s*)sort\s+-[a-z]*r[a-z]*$
checkFile: ~/iz.txt
:::

## Vazifa 6: `tee` va `sed` bilan oqimni saqlash va matnni tozalash

Ba'zan quvur o‘rtasidagi natijani **ham ekranda ko‘rish, ham bir vaqtda faylga yozib qo‘yish** kerak bo‘ladi. Oddiy `>` faylga yozganda ekran bo‘sh qoladi. Buning uchun `tee` buyrug‘i (santexnikadagi T-shaklli uchlik quvur nomidan) ishlatiladi: `grep XATO iz.txt | tee xatolar.txt` natijani ham ekranga chiqaradi, ham `xatolar.txt` fayliga saqlaydi!

Yana bir foydali quvur buyrug‘i — `sed` (stream editor). U oqim ichidagi matnni asl faylga tegmasdan almashtirib beradi. Masalan, hisobot chiqarishdan oldin `XATO` so‘zini `OGOH` so‘ziga almashtirish uchun `sed 's/XATO/OGOH/' iz.txt` yoziladi (`s` — substitute, ya'ni almashtirish). Asl `iz.txt` fayli butunlay o‘zgarishsiz qoladi!

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: sed 's/XATO/OGOH/' iz.txt | head -n 2
    out: |-
      ali,OGOH
      vali,OK
    note: sed asl faylni o‘zgartirmay matnni oqimda almashtirdi
  - cmd: grep XATO iz.txt | tee xatolar.txt
    out: |-
      ali,XATO
      ali,XATO
    note: tee natijani ham ekranga chiqardi, ham xatolar.txt ga yozdi
::end

:::simpler
`tee` — suvni ikki tomonga bo‘ladigan T-quvur: bir oqim ekranga, ikkinchisi faylga boradi. `sed` esa oqimdan o‘tayotgan so‘zni almashtirib o‘tkazadigan filtr.
:::

:::terminal-task
instruction: Terminalda `grep XATO iz.txt | tee xatolar.txt` buyrug‘ini bajaring — natija ham ekranga chiqadi, ham `xatolar.txt` fayliga saqlanadi.
matchCommand: (?:^|\|\s*)tee\s+['"]?xatolar\.txt['"]?$
checkFile: ~/xatolar.txt
:::

## Vazifa 7: Kichik ish: Klub jurnalidan top shubhali hisobni hisobotga chiqarish

Tasavvur qiling, dasturlash klubi serverining kirish jurnalida (`klub.csv`) quyidagi to‘rtta yozuv bor:
`sardor,XATO`, `malika,OK`, `sardor,XATO`, `temur,XATO`.

Sizning vazifangiz — bitta haqiqiy tahlil konveyeri qurib, faqat `XATO` qatorlarini ajratish, 1-ustundan ismlarni kesish (`cut -d , -f 1`), tartiblash (`sort`), har bir ism necha marta xato qilganini sanash (`uniq -c`), eng ko‘p xato qilganni tepaga chiqarish (`sort -rn`) va natijani `top.txt` fayliga saqlash!

Bunda `malika` chiqib ketadi (chunki u `OK`), `sardor` 2 marta va `temur` 1 marta bo‘lgani uchun `top.txt` ning birinchi qatorida `2 sardor` turadi. O‘ng tomondagi terminalda shu to‘liq quvurni o‘zingiz ishga tushiring!

::steps
- title: 1. Jurnal faylini yarating
  body: "`echo -e \"sardor,XATO\\nmalika,OK\\nsardor,XATO\\ntemur,XATO\" > klub.csv` bilan sinov jurnalini yozing."
- title: 2. Besh bosqichli quvurni ishga tushiring
  body: "`grep XATO klub.csv | cut -d , -f 1 | sort | uniq -c | sort -rn > top.txt` buyrug‘ini bajaring."
- title: 3. Natijani tekshiring
  body: "`cat top.txt` yozsangiz, eng yuqorida `2 sardor` chiqqanini ko‘rasiz."
::end

:::simpler
Besh kichik buyruqni `|` bilan bitta chiziqqa tering: avval `grep` xatoni oladi, `cut` ismni kesadi, `sort` tizadi, `uniq -c` sanaydi, `sort -rn` eng kattasini tepaga chiqarib `>` bilan faylga saqlaydi.
:::

:::terminal-task
instruction: Avval `echo -e "sardor,XATO\nmalika,OK\nsardor,XATO\ntemur,XATO" > klub.csv` yarating, so‘ng `grep XATO klub.csv | cut -d , -f 1 | sort | uniq -c | sort -rn > top.txt` quvurini bajaring.
matchCommand: (?:^|\|\s*)sort\s+-[a-z]*r[a-z]*
checkFile: ~/top.txt
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz Linux terminalining eng kuchli ko‘nikmalaridan biri — [[quvur|quvurlar]] va [[yonaltirish]] bilan ishlashni bilasiz. Bitta murakkab dastur yozib o‘tirish o‘rniga kichik buyruqlarni `|` bilan zanjirlab, log va CSV fayllardan kerakli dalillarni soniyalar ichida ajratib olasiz.

Har doim uchta qoidani yodda tuting: `>` faylga yozadi, `|` esa keyingi buyruqqa uzatadi; `uniq` dan oldin doim `sort` keladi; raqamlarni kamayish tartibida saralash uchun `sort -rn` ishlatiladi. Keyingi modulda raqamli [[forensika]] olamiga — faylning sehrli baytlari va metama'lumotlarini tekshirishga o‘tasiz!

::diagram tree
id: quvur-vositalari
title: Quvur va yo‘naltirish vositalari
description: Katta matnlarni bitta qatorda tahlil qilish uchun shu uch guruhni birlashtiring.
children:
  - id: oqim-belgilari
    title: Oqim belgilari
    description: "| (quvur — buyruqqa uzatish), > (yangidan yozish), >> (oxiriga qo‘shish), && (shartli zanjir)."
  - id: saralash-kesish
    title: Kesish va tahrirlash
    description: "grep (qator filtri), cut (ustun kesish), sed (oqimda almashtirish), tee (ekran + fayl)."
  - id: sanash-tartib
    title: Tartiblash va sanash
    description: "sort / sort -rn (alifbo va teskari son tartibi), uniq / uniq -c / uniq -u, wc -l (qator soni)."
::end

:::simpler
Quvur — buyruqlar konstruktori: har bir detal bitta sodda ishni qiladi, `|` bilan ulanganda esa katta jurnalni bir soniyada tahlil qiladi.
:::

:::question
prompt: "Quyidagi buyruq qaysi vazifani bajaradi: `grep XATO log.txt | cut -d \" \" -f 3 | sort | uniq -c | sort -rn | head -n 1`?"
options:
  - "`log.txt` faylidagi barcha `XATO` qatorlarini o‘chirib tashlaydi"
  - "`XATO` qatorlaridagi 3-ustun (masalan, IP manzil) bo‘yicha eng ko‘p xato qilgan bitta manzilni soni bilan birga topib chiqaradi"
  - Faqat `log.txt` ning birinchi qatorini katta harflarga o‘giradi
  - "`log.txt` ichidagi barcha fayllarni bitta yangi papkaga ko‘chiradi"
answer: "`XATO` qatorlaridagi 3-ustun (masalan, IP manzil) bo‘yicha eng ko‘p xato qilgan bitta manzilni soni bilan birga topib chiqaradi"
explanation: Bu quvurdagi birorta buyruq asl faylni o‘zgartirmaydi, harflarni kattalashtirmaydi va fayl ko‘chirmaydi. U `XATO` qatorlarini filtrlab, 3-ustunni ajratib, har bir qiymatni sanaydi va eng katta ko‘rsatkichli 1-qatorni chiqaradi.
:::
