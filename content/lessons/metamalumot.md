---
id: metamalumot
title: Metama'lumot
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: forensika-asoslari
moduleTitle: Forensika asoslari
moduleOrder: 4
lessonOrder: 2
prerequisites:
  - fayl-turi
  - ijtimoiy-tarmoq-maxfiyligi
hasTerminal: false
---

## Senariy

Olim uyining balkonidan quyosh botishini rasmga olib, asl fayl holida ochiq foto forumga joyladi:

::scene chat
title: Foto to‘garak
subtitle: 18 a'zo
time: "16:40"
messages:
  - from: Olim
    text: Balkondan tushirgan quyosh botishi rasmimni forumga yukladim, ko‘ringlar!
  - from: Aziza
    text: Olim, fayl ichida uyingning aniq GPS koordinatasi qolib ketibdi. Tezda o‘chir!
  - from: Siz
    me: true
    text: Telefon surat ichiga ko‘rinmas EXIF metama'lumotini yozib qo‘yadi. Uni tozalab yuklash kerak.
::end

Rasmda hech qanday ko‘cha belgisi ko‘rinmasa ham, faylning ichki qismida manzil saqlanib qolgan edi. Bu darsda metama'lumot nima ekanini va shaxsiy ma'lumotlarni undan qanday himoyalashni o‘rganasiz.

## Vazifa 1: Metama'lumot nima?

[[metamalumot|Metama'lumot]] bu «ma'lumot haqidagi ma'lumot» demakdir. Har bir [[fayl]] ichida asosiy matn yoki rasmdan tashqari, uning yaratilgan vaqti, muallifi va dasturi haqida qaydlar bo‘lishi mumkin.

Turli fayllarda qanday qo‘shimcha ma'lumotlar saqlanishini bosib ko‘ring:

::diagram tree
id: metamalumot
title: Metama'lumot turlari
description: Har bir fayl turi o‘ziga xos qo‘shimcha texnik ma'lumotlarni ichida saqlashi mumkin.
children:
  - id: rasm
    title: Surat (JPG / HEIC)
    description: Kamera modeli, suratga olingan aniq soniya va yoqilgan bo‘lsa GPS koordinatasi.
  - id: hujjat
    title: Hujjat (PDF / DOCX)
    description: Muallif ismi, kompyuter nomi, yaratilgan dastur va tahrir qilingan sana.
  - id: audio
    title: Ovoz va video
    description: Yozib olingan qurilma, davomiyligi va yaratilgan sana.
::end

:::simpler
Kitobda hikoyadan tashqari orqa muqovada muallif, yil va nashriyot yoziladi. Fayllardagi metama'lumot ham xuddi shunday pasport ma'lumotlaridir.
:::

:::question
prompt: Quyidagilardan qaysi biri rasm faylining metama'lumotiga kiradi?
options:
  - Rasmni ochish uchun kerak bo‘ladigan uy Wi-Fi tarmog‘i paroli
  - Surat olingan sana, kamera modeli va GPS koordinatasi
  - Forumda ro‘yxatdan o‘tgan barcha foydalanuvchilarning to‘liq ro‘yxati
answer: Surat olingan sana, kamera modeli va GPS koordinatasi
explanation: Rasm faylida Wi-Fi paroli ham, begona foydalanuvchilar ro‘yxati ham saqlanmaydi. Metama'lumot surat qachon, qaysi qurilmada va qayerda olinganini saqlaydi.
:::

## Vazifa 2: Suratlardagi EXIF yozuvlari

Telefon va fotoapparatlar surat ichiga [[exif]] formatida texnik qayd yozadi. Agar kamerada [[geolokatsiya]] yoqilgan bo‘lsa, u aniq kenglik va uzunlik koordinatasini ham saqlab qo‘yadi.

[[forensika]] va [[osint]] mutaxassislari dalil tekshirganda avval aynan shu EXIF maydonlarini ko‘rishadi.

::compare
leftTitle: Ko‘zga ko‘rinadigan surat
rightTitle: Yashirin EXIF qismi
rows:
  - label: Nima ko‘rinadi
    left: Faqat osmon va daraxtlar
    right: Texnik matnli maydonlar
    diff: true
  - label: Vaqt
    left: Taxminan kechqurun
    right: 2026-11-29 16:38:14
    diff: true
  - label: Joylashuv
    left: Ko‘cha ko‘rinmaydi
    right: GPS kenglik va uzunlik
    diff: true
  - label: Qurilma
    left: Noma'lum
    right: Telefon modeli va kamera
    diff: true
::end

:::simpler
Siz rasmga qarab faqat osmonni ko‘rasiz, lekin uning ichki EXIF qismida rasm qaysi telefonda, qaysi daqiqada va qaysi ko‘chada olingani yozilgan bo‘lishi mumkin.
:::

:::question
prompt: Suratlardagi EXIF ma'lumotlari qanday shaxsiy xavf tug‘dirishi mumkin?
options:
  - Rasmning barcha ranglarini bir zumda qora-oqqa o‘zgartirib yuboradi
  - Telefon batareyasi va ekranini butunlay ishdan chiqarib qo‘yadi
  - Surat olingan aniq joylashuv va uy manzilini oshkor qiladi
answer: Surat olingan aniq joylashuv va uy manzilini oshkor qiladi
explanation: EXIF ranglarga ham, batareyaga ham zarar yetkazmaydi. Asosiy xavf shundaki, yoqilgan GPS koordinatalari uyingiz yoki maktabingiz joylashuvini begonalarga ochib beradi.
:::

## Vazifa 3: Asl fayl yuborilganda nima saqlanib qoladi?

Ba'zi ijtimoiy tarmoqlar yuklangan rasmni siqib, EXIF ma'lumotini o‘chirib tashlaydi. Lekin suratni messenjerda «Fayl sifatida» yuborsangiz yoki ochiq forumga asl holida yuklasangiz, barcha EXIF va hujjat muallifi saqlanib qoladi.

Shuning uchun [[maxfiylik]] uchun faqat ilovaning o‘ziga ishonib qolmaslik kerak:

::scene monitor
title: Metama'lumot tekshiruvi
time: "16:42"
metric: Faylda topilgan maxfiy maydonlar
from: 0
to: 5
alert: "Ogohlantirish: sayr.jpg ichida GPS koordinata va qurilma nomi bor"
action: EXIF ma'lumotlari tozalandi va GPS yozish o‘chirildi
result: Surat shaxsiy manzilsiz xavfsiz holga keltirildi.
::end

:::simpler
Rasmni «fayl sifatida» yuborganingizda uning ichidagi barcha yashirin EXIF izlari o‘chmaydi. Ochiq guruhlarga yuborishdan oldin ularni o‘zingiz tozalang.
:::

:::question
prompt: Nima uchun suratni ochiq forumga «asl fayl» ko‘rinishida yuklashdan oldin EXIF ni tekshirish kerak?
options:
  - Asl faylda GPS va qurilma ma'lumotlari saqlanib qoladi
  - Asl fayl ichida doim barcha bank kartalaringiz raqami yoziladi
  - Asl faylni boshqa hech bir kompyuterda ochib bo‘lmaydi
answer: Asl faylda GPS va qurilma ma'lumotlari saqlanib qoladi
explanation: Surat faylida bank kartasi raqami saqlanmaydi va asl fayl boshqa qurilmalarda ham ochiladi. Xavf shundaki, siqilmagan asl faylda EXIF (GPS, vaqt, model) o‘chirilmay saqlanib qoladi.
:::

## Vazifa 4: Metama'lumotlardan himoyalanish odati

Shaxsiy hayotingizni asrash uchun murakkab dastur shart emas. Uchta oddiy odat yetarli:

::steps
- title: 1. Kamera joylashuvini o‘chiring
  body: Telefon sozlamalarida kamera uchun «Joylashuv (GPS)» ruxsatini o‘chirib qo‘ying.
- title: 2. Yuborishdan oldin tozalang
  body: Asl suratni begonalarga yoki ochiq saytlarga yuklashdan oldin EXIF ma'lumotini olib tashlang.
- title: 3. Hujjat xossalarini tekshiring
  body: Ochiq tanlovga PDF yoki DOCX yuborayotganda muallif maydonida ortiqcha ism yo‘qligiga qarang.
::end

:::simpler
Eng oson himoya telefon kamera sozlamasida joylashuvni o‘chirishdir. Shunda yangi suratlar ichiga uy manzilingiz umuman yozilmaydi.
:::

:::question
prompt: Yangi olinadigan suratlarga GPS manzilingiz yozilib qolmasligi uchun eng samarali birinchi qadam qaysi?
options:
  - Har safar rasm nomini inglizcha so‘zlarga almashtirish
  - Kamera sozlamalarida joylashuv (GPS) yozishni o‘chirish
  - Telefon ekranining yorug‘ligini eng past darajaga tushirish
answer: Kamera sozlamalarida joylashuv (GPS) yozishni o‘chirish
explanation: Fayl nomini o‘zgartirish yoki ekran yorug‘ligini pasaytirish fayl ichidagi EXIF baytlarini o‘chirmaydi. Kamera sozlamasida GPS ni o‘chirish manzil yozilishining oldini oladi.
:::
