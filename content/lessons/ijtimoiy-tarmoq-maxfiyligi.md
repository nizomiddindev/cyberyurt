---
id: ijtimoiy-tarmoq-maxfiyligi
title: Ijtimoiy tarmoq maxfiyligi
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 4
prerequisites:
  - ikki-bosqichli-himoya
  - fishingni-tanish
hasTerminal: false
---

## Senariy

Laylo maktab darvozasi oldida rasmga tushib ochiq profiliga qo‘ygach, notanish odam unga yozib qoldi:

::scene chat
title: Notanish yozishma
subtitle: Ochiq profil
time: "18:45"
messages:
  - from: Noma'lum profil
    text: Salom Laylo! 14-maktab 8-A sinfda o‘qiysan, tug‘ilgan kuning 12-mart, to‘g‘rimi?
  - from: Laylo
    text: Siz kimsiz? Bularni qayerdan bildingiz?!
  - from: Siz
    me: true
    text: U xaker emas. Rasmdagi maktab raqami va ochiq bio ma'lumotlarini o‘qigan, xolos.
::end

Begona odam hech qanday tizimni buzmadi, faqat ochiq profildagi ma'lumotlarni birlashtirdi. Bu darsda raqamli izingizni kamaytirish va profil sozlamalarini xavfsiz qilishni o‘rganasiz.

## Vazifa 1: Ochiq profildagi raqamli iz

Internetda yozgan izoh, rasm va profil ma'lumotlaringiz sizning [[raqamli-iz|raqamli izingizni]] hosil qiladi. Ochiq manbalardan shunday ma'lumotlarni yig‘ish [[osint]] deb ataladi.

Bitta rasmdagi maktab yozuvi, boshqa joydagi tug‘ilgan sana va ochiq telefon raqami birlashsa, begona odam siz haqingizda ko‘p narsani bilib oladi. Har bir bo‘limni bosib ko‘ring:

::diagram tree
id: raqamli-iz
title: Raqamli iz
description: Har bir ochiq bo‘lak alohida zararsiz ko‘rinadi, lekin birlashganda shaxsingizni ochib beradi.
children:
  - id: profil
    title: Profil ma'lumoti
    description: Tug‘ilgan sana, shahar, telefon raqami va qarindoshlar ro‘yxati.
  - id: rasmlar
    title: Rasmlar foni
    description: Maktab nomi, ko‘cha belgisi, uy raqami yoki sinf jadvali.
  - id: izohlar
    title: Ochiq izohlar
    description: Qayerga borishingiz, sevimli o‘yinlaringiz va kundalik odatlaringiz.
::end

:::simpler
Ochiq profil shisha devorli xonaga o‘xshaydi. Har bir joylagan rasm va yozuvni ko‘chadan o‘tgan istalgan begona odam ko‘ra oladi.
:::

:::question
prompt: Begona odam ochiq profil va rasmlardan sizning maktabingiz hamda yoshingizni bilib olishi qanday usulga misol?
options:
  - Telefon xotirasini masofadan o‘chirish
  - Ochiq manbalardan ma'lumot yig‘ish (OSINT)
  - Parolni brute-force bilan topish
answer: Ochiq manbalardan ma'lumot yig‘ish (OSINT)
explanation: Bu yerda na telefon xotirasi o‘chirilgan, na parol taxmin qilingan. Begona odam faqat hammaga ko‘rinib turgan ochiq ma'lumotlarni (OSINT) birlashtirib foydalangan.
:::

## Vazifa 2: Ochiq va yopiq profil sozlamalari

[[maxfiylik|Maxfiylik]] sozlamalari ma'lumotlaringizni kim ko‘rishini belgilaydi. Telefon raqamingiz, oxirgi kirish vaqti va rasmlaringizni faqat kontaktlar uchun ochiq qoldiring.

Shuningdek, post va suratlarga [[geolokatsiya]] qo‘shishni o‘chiring. Aks holda qayerda yashashingiz yoki hozir uyda yo‘qligingiz hammaga ma'lum bo‘ladi.

::compare
leftTitle: Ochiq profil
rightTitle: Himoyalangan profil
rows:
  - label: Telefon raqami
    left: Hamma ko‘ra oladi
    right: Hech kim ko‘rmaydi
    diff: true
  - label: Profil va rasmlar
    left: Istalgan begona kiradi
    right: Faqat tasdiqlangan do‘stlar
    diff: true
  - label: Geolokatsiya
    left: Har rasmda joylashuv bor
    right: O‘chirib qo‘yilgan
    diff: true
  - label: Guruhga qo‘shish
    left: Hamma qo‘sha oladi
    right: Faqat kontaktlar
    diff: true
::end

:::simpler
Ilova sozlamalariga kirib, telefon raqamingizni «Hech kim» holatiga qo‘ying va geolokatsiyani o‘chiring. Shunda begonalar siz haqingizda ortiqcha ma'lumot olmaydi.
:::

:::question
prompt: Ijtimoiy tarmoqdagi maxfiylik sozlamalarida qaysi harakat eng to‘g‘ri?
options:
  - Telefon raqami va tug‘ilgan sanani hammaga ochiq qoldirish
  - Har bir rasm ostiga uy manzilini geolokatsiya bilan yozib borish
  - Raqamni yashirish va profilni faqat do‘stlar uchun ochiq qilish
answer: Raqamni yashirish va profilni faqat do‘stlar uchun ochiq qilish
explanation: Telefon raqami va geolokatsiyani ochiq qoldirish begonalarga sizni topish va aldashni osonlashtiradi. Eng to‘g‘ri chora shaxsiy maydonlarni yashirib, profilni yopishdir.
:::

## Vazifa 3: Nega ochiq ma'lumot fishingni kuchaytiradi?

Hujumchilar ochiq profildagi maktab nomi, do‘stlar ro‘yxati va tug‘ilgan sanadan [[ijtimoiy-muhandislik]] uchun foydalanishadi. Ular sizni taniydigan odamdek gapirib, [[fishing]] xabariga ishonishingizni osonlashtiradi.

Bundan tashqari, tug‘ilgan sana va ism ochiq tursa, zaif [[parol|parollarni]] taxmin qilish ham ancha osonlashadi.

::scene monitor
title: Profil xavfsizlik tekshiruvi
time: "18:50"
metric: Ochiq turgan shaxsiy maydonlar
from: 1
to: 7
alert: "Ogohlantirish: telefon, maktab va tug‘ilgan sana hammaga ochiq"
action: Profil yopildi va ortiqcha shaxsiy ma'lumotlar o‘chirildi
result: Begonalar faqat taxallusni ko‘ra oladigan bo‘ldi.
::end

:::simpler
Begona odam siz haqingizda qancha ko‘p bilsa, o‘zini sinfdosh yoki maktab xodimi qilib ko‘rsatib aldash shuncha oson bo‘ladi. Ochiq ma'lumotni kamaytiring.
:::

:::question
prompt: Ochiq profilda maktab nomi va tug‘ilgan sanani yozib qo‘yish qanday xavf tug‘diradi?
options:
  - Hujumchi ishonarli fishing xabari tuzishi osonlashadi
  - Telefoningizning ekran yorug‘ligi keskin pasayib ketadi
  - Internet provayderingiz tezlikni ikki barobar kamaytiradi
answer: Hujumchi ishonarli fishing xabari tuzishi osonlashadi
explanation: Profil matni telefon ekraniga ham, internet tezligiga ham ta'sir qilmaydi. Ochiq shaxsiy tafsilotlar firibgarlarga sizni chalg‘ituvchi aniq xabarlar yozishda qo‘l keladi.
:::

## Vazifa 4: Joylashdan oldin 5 soniya qoidasi

Bir marta internetga tushgan rasmni butunlay o‘chirib tashlash qiyin, chunki kimdir uni saqlab olishi mumkin. Shuning uchun har bir postdan oldin to‘rt narsani tekshiring.

::steps
- title: 1. Fonga diqqat bilan qarang
  body: Orqa fonda maktab raqami, uy manzili yoki mashina raqami ko‘rinib qolmaganini tekshiring.
- title: 2. Hujjat va chiptalarni joylamang
  body: Guvohnoma, pasport, bank kartasi yoki chiptadagi QR kodni hech qachon rasmga olib qo‘ymang.
- title: 3. Jonli joylashuvni yashiring
  body: Hozir qayerda turganingizni darhol emas, uyga qaytgandan keyin ulashish xavfsizroq.
- title: 4. Do‘stlardan ruxsat so‘rang
  body: Rasmda boshqa odamlar bo‘lsa, ularning ruxsatisiz internetga chiqarmang.
::end

:::simpler
«Joylash» tugmasini bosishdan oldin 5 soniya to‘xtang: rasmda uy manzili, hujjat yoki begona ko‘rmasligi kerak bo‘lgan narsa yo‘qmi?
:::

:::question
prompt: Quyidagi rasmlardan qaysi birini ochiq ijtimoiy tarmoqqa joylash eng xavfli?
options:
  - Parkda tushirilgan oddiy daraxt va osmon manzarasi
  - Maktab guvohnomasi va bank kartasi ko‘rinib turgan surat
  - O‘zingiz chizgan mavhum geometrik naqsh surati
answer: Maktab guvohnomasi va bank kartasi ko‘rinib turgan surat
explanation: Oddiy tabiat manzarasi yoki mavhum rasm shaxsiy ma'lumot bermaydi. Guvohnoma va bank kartasidagi raqamlar esa firibgarlik va hisob o‘g‘irlash uchun ishlatilishi mumkin.
:::
