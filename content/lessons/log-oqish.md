---
id: log-oqish
title: Log o‘qish
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: mudofaa-asoslari
moduleTitle: Mudofaa asoslari
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - terminal-bilan-tanishuv
  - soc-nima
hasTerminal: true
---

## Senariy

Ertalab maktab kutubxonasi sayti sekinlashib qoldi va navbatchi tahlilchi server jurnalini tekshirdi:

::scene monitor
title: Kutubxona serveri
time: "08:05"
metric: Xato kirish yozuvlari (1 soatda)
from: 2
to: 180
alert: "Ogohlantirish: 192.0.2.55 manzilidan 180 ta XATO yozuvi"
action: Tahlilchi log faylini grep bilan filtrladi
result: Hujum manzili 1 daqiqada topildi.
::end

Yuzlab qator ichidan muammoni ko‘z bilan qidirish uzoq davom etadi. Bu darsda terminal buyruqlari yordamida [[log]] fayllarini tez o‘qish va xavfli izni topishni mashq qilasiz.

## Vazifa 1: Log qatori nimadan iborat?

Serverda sodir bo‘lgan har bir voqea alohida qatorga yoziladi. Har bir qatorda [[vaqt-belgisi]], voqea natijasi (`OK` yoki `XATO`) va [[ip-manzil]] turadi.

Masalan, `08:02 XATO 192.0.2.55` yozuvi soat 08:02 da shu manzildan noto‘g‘ri kirish bo‘lganini bildiradi. [[soc]] tahlilchilari aynan shu qatorlarni o‘qib xulosa chiqaradi.

::diagram flow
- Vaqt belgisi (08:02)
- Voqea holati (XATO)
- Manzil (192.0.2.55)
- Tahlil xulosasi
::end

:::simpler
Log qatori qorovul daftaridagi bitta satrga o‘xshaydi. Unda uchta savolga javob bor: qachon bo‘ldi, nima bo‘ldi va kimdan keldi.
:::

:::question
prompt: "08:02 XATO 192.0.2.55 log qatorida 192.0.2.55 qismi nimani bildiradi?"
options:
  - Foydalanuvchining maxfiy parolini
  - So‘rov kelgan IP manzilni
  - Serverdagi fayl hajmini
answer: So‘rov kelgan IP manzilni
explanation: Xavfsiz log fayllariga parollar yozilmaydi va bu raqam fayl hajmini ham ko‘rsatmaydi. Nuqtalar bilan ajratilgan to‘rt son so‘rov yuborgan qurilmaning IP manzilidir.
:::

## Vazifa 2: Namuna log faylini yaratish

Mashq qilish uchun o‘ng tomondagi [[terminal|terminalda]] kichik log fayli yaratamiz. `>` belgisi yangi fayl yozadi, `>>` esa mavjud fayl oxiriga yangi qator qo‘shadi.

Quyidagi buyruqlar qanday ishlashini kuzating:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "08:01 OK 192.0.2.10" > kirish.log
    note: birinchi qator bilan yangi fayl yaratildi
  - cmd: echo "08:02 XATO 192.0.2.55" >> kirish.log
    note: fayl oxiriga ikkinchi qator qo‘shildi
  - cmd: echo "08:03 XATO 192.0.2.55" >> kirish.log
    note: uchinchi qator ham qo‘shildi
  - cmd: cat kirish.log
    out: |-
      08:01 OK 192.0.2.10
      08:02 XATO 192.0.2.55
      08:03 XATO 192.0.2.55
    note: fayl ichidagi barcha qatorlar ko‘rindi
::end

:::simpler
`echo "matn" > kirish.log` buyrug‘i yangi fayl ochib ichiga bir qator yozadi. `>>` belgisi esa oldingi qatorni o‘chirmasdan pastidan yana qator qo‘shadi.
:::

:::terminal-task
instruction: Terminalda `echo "08:02 XATO 192.0.2.55" > kirish.log` buyrug‘ini bajaring, so‘ng `echo "08:01 OK 192.0.2.10" >> kirish.log` va `echo "08:03 XATO 192.0.2.55" >> kirish.log` bilan yana qatorlar qo‘shing.
checkFile: ~/kirish.log
:::

## Vazifa 3: grep bilan xato qatorlarni filtrlash

Haqiqiy log fayllarida minglab qator bo‘ladi. Faqat kerakli so‘z bor qatorlarni ajratish [[filtr]] deyiladi va buning uchun `grep` [[buyruq|buyrug‘i]] ishlatiladi.

`grep XATO kirish.log` faqat `XATO` so‘zi qatnashgan qatorlarni chiqaradi. `-c` bayrog‘i esa ularning sonini sanab beradi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep XATO kirish.log
    out: |-
      08:02 XATO 192.0.2.55
      08:03 XATO 192.0.2.55
    note: faqat XATO yozuvi bor qatorlar ajraldi
  - cmd: grep -c XATO kirish.log
    out: "2"
    note: xato qatorlar soni darhol chiqdi
::end

:::simpler
`grep` buyrug‘i matn ichidan kerakli so‘zni qidiradigan lupa kabi. `grep XATO kirish.log` yozsangiz, faqat `XATO` bor qatorlar ekranga chiqadi.
:::

:::terminal-task
instruction: Terminalda `grep XATO kirish.log` buyrug‘ini bajarib, xato kirish qatorlarini ajratib oling.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?[Xx][Aa][Tt][Oo]['"]?\s+['"]?kirish\.log['"]?$
:::

## Vazifa 4: Quvur bilan qatorlarni sanash

Terminalda bir buyruq natijasini keyingi buyruqqa uzatish uchun [[quvur]] (`|`) ishlatiladi. Masalan, `grep XATO kirish.log | wc -l` avval xato qatorlarni ajratadi, keyin `wc -l` ularni sanaydi.

Shuningdek `head` faylning boshidagi, `tail` esa oxiridagi qatorlarni ko‘rsatadi. Bu buyruqlar katta jurnallarni tez tekshirishga yordam beradi.

::steps
- title: 1. Qatorlarni ajratish
  body: "`grep XATO kirish.log` faqat xato kirish qatorlarini topib chiqaradi."
- title: 2. Quvur orqali uzatish
  body: "`|` belgisi ekranga chiqarish o‘rniga natijani keyingi buyruqqa beradi."
- title: 3. Sonini hisoblash
  body: "`wc -l` kelgan qatorlarni sanab, jami xato urinishlar sonini ko‘rsatadi."
::end

:::simpler
`|` belgisi ikkita buyruqni bir-biriga ulaydi. Birinchisi xato qatorlarni saralaydi, ikkinchisi (`wc -l`) nechta chiqqanini sanaydi.
:::

:::question
prompt: "grep XATO kirish.log | wc -l buyrug‘i ekranga nimani chiqaradi?"
options:
  - Fayldagi barcha OK qatorlarini o‘chirib tashlaydi
  - Faqat eng oxirgi qatordagi IP manzilni ko‘rsatadi
  - XATO so‘zi bor qatorlar sonini chiqaradi
answer: XATO so‘zi bor qatorlar sonini chiqaradi
explanation: grep va wc faylni o‘zgartirmaydi, shuning uchun hech narsa o‘chirilmaydi, wc -l esa IP manzilni emas, faqat qatorlar sonini hisoblaydi.
:::
