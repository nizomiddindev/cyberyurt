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

Linuxda har bir buyruq bitta kichik ishni yaxshi bajaradi. Ularni quvur bilan ulasangiz, katta jurnallarni bitta qatorda tahlil qila olasiz.

## Vazifa 1: Standart oqim va yo‘naltirish

Har bir buyruq [[standart-oqim]] orqali ishlaydi: kirish ma'lumotini oladi va natijasini ekranga chiqaradi. [[yonaltirish]] esa bu natijani faylga yozadi.

`>` belgisi faylni yangidan yozadi, `>>` esa oxiriga qo‘shadi. [[quvur]] (`|`) esa natijani faylga emas, to‘g‘ridan-to‘g‘ri keyingi buyruqqa uzatadi.

::diagram flow
- Birinchi buyruq matn chiqaradi
- Quvur (|) natijani keyingi buyruqqa uzatadi
- Keyingi buyruq matnni saralaydi
- Natija ekranga yoki faylga chiqadi
::end

:::simpler
`>` belgisi natijani daftar (fayl) ichiga yozib qo‘yadi. `|` belgisi esa natijani keyingi buyruqning qo‘liga uzatadi.
:::

:::question
prompt: "Terminalda > va >> belgilari o‘rtasidagi asosiy farq nima?"
options:
  - Ikkalasi ham fayldagi eski matnni butunlay o‘chiradi
  - "> faylni yangidan yozadi, >> esa oxiriga qo‘shadi"
  - ">> faqat rasmlarni yozish uchun ishlatiladi"
answer: "> faylni yangidan yozadi, >> esa oxiriga qo‘shadi"
explanation: Hech biri faylni o‘chirib yubormaydi va ikkalasi ham oddiy matn bilan ishlaydi. Bitta > eski mazmunni almashtiradi, >> esa eski qatorlarni saqlab pastidan qo‘shadi.
:::

## Vazifa 2: Ustunni ajratish va tartiblash

Jurnal qatorlari ko‘pincha vergul bilan ajratilgan bo‘ladi (masalan, `ali,XATO`). `cut -d , -f 1` buyrug‘i vergul bo‘yicha 1-ustunni ajratib oladi.

Keyin natijani `|` orqali `sort` buyrug‘iga bersangiz, barcha nomlar alifbo tartibida tiziladi:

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
`cut -d , -f 1` vergulgacha bo‘lgan birinchi so‘zni kesib oladi. `sort` esa ularni alifbo tartibiga soladi.
:::

:::terminal-task
instruction: Avval `echo -e "ali,XATO\nvali,OK\nali,XATO" > iz.txt` buyrug‘i bilan fayl yarating, so‘ng `cut -d , -f 1 iz.txt` buyrug‘ini bajaring.
matchCommand: ^cut\s+-d\s*['"]?,['"]?\s+-f\s*1\s+['"]?iz\.txt['"]?(?:\s*\|.*)?$
checkFile: ~/iz.txt
:::

## Vazifa 3: Takrorlarni yo‘qotish va sanash

`uniq` buyrug‘i yonma-yon turgan bir xil qatorlarni birlashtiradi. Shuning uchun undan oldin doim `sort` yozish kerak, aks holda uzoqroqdagi takrorlar qolib ketadi.

`uniq` takrorlarni olib tashlaydi, `uniq -u` esa faqat bir marta uchragan yagona qatorni chiqaradi. `wc -l` esa jami qatorlar sonini sanaydi:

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
Avval `sort` bilan bir xil qatorlarni yonma-yon keltiring, keyin `uniq` bilan takrorlarni tozalang yoki `uniq -u` bilan yagona satrni toping.
:::

:::terminal-task
instruction: Terminalda `sort iz.txt | uniq -u` yoki `cut -d , -f 1 iz.txt | sort | uniq` quvurini ishga tushiring.
matchCommand: (?:^|\|\s*)uniq(?:\s+-[cdui]+)?(?:\s+\S+)?$
checkFile: ~/iz.txt
:::

## Vazifa 4: Quvur va buyruqlar zanjiri farqi

Terminalda `|` dan tashqari `&&` bilan [[zanjir]] tuzish ham mumkin. `&&` birinchi buyruq natijasini ikkinchisiga bermaydi, faqat birinchisi xatosiz tugasa ikkinchisini ishga tushiradi.

::compare
leftTitle: Quvur (|)
rightTitle: Zanjir (&&)
rows:
  - label: Natijani uzatadimi
    left: Ha, 1-chiqish 2-kirishga o‘tadi
    right: Yo‘q, har biri alohida ishlaydi
    diff: true
  - label: Qachon ishlatiladi
    left: Matnni bosqichma-bosqich qayta ishlashda
    right: Ketma-ket qadamlar bajarishda
    diff: true
  - label: Misol
    left: sort iz.txt | uniq
    right: mkdir test && cd test
    diff: true
::end

:::simpler
`|` — «birinchining natijasini ikkinchiga ber». `&&` — «birinchi muvaffaqiyatli tugasa, keyin ikkinchini bajar».
:::

:::question
prompt: Nima uchun uniq buyrug‘idan oldin odatda sort ishlatiladi?
options:
  - Chunki sort fayldagi barcha raqamlarni harflarga aylantiradi
  - Chunki uniq faqat bitta qatorli bo‘sh fayllarda ishlaydi
  - Chunki uniq faqat yonma-yon bir xil qatorlarni ko‘radi
answer: Chunki uniq faqat yonma-yon bir xil qatorlarni ko‘radi
explanation: sort raqamlarni harfga aylantirmaydi va uniq ko‘p qatorli fayllar uchun yaratilgan. Bir xil qatorlar yonma-yon tushishi uchun avval sort bajariladi.
:::
