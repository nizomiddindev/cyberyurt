---
id: ikki-bosqichli-himoya
title: Ikki bosqichli himoya
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 3
prerequisites:
  - kuchli-parol
hasTerminal: false
---

## Senariy

Kechki payt Azizning telefoni jiringladi va video kanali hisobidan kutilmagan xabarnoma chiqdi:

::scene chat
title: Video-klub xavfsizligi
subtitle: Rasmiy xabarnoma
time: "22:15"
messages:
  - from: Video-klub
    text: "Yangi qurilmadan kirish urinishi (198.51.100.21). Bir martalik kod: 482913. Bu siz bo‘lmasangiz, kodni hech kimga bermang."
  - from: Aziz
    text: Men hozir kirmadim! Demak kimdir parolimni bilib olgan.
  - from: Siz
    me: true
    text: Yaxshiyamki ikki bosqichli himoyang yoqilgan ekan. Kodsiz u kira olmaydi, hozir parolni almashtir!
::end

Begona odam Azizning parolini bilsa ham, telefonidagi ikkinchi tasdiq bo‘lmagani uchun hisobga kira olmadi. Bu darsda ikki bosqichli himoya qanday ishlashini va uni to‘g‘ri sozlashni o‘rganasiz.

## Vazifa 1: Uchta tasdiqlash omili nima?

Sayt sizni tanib olishi [[autentifikatsiya]] deb ataladi. [[ikki-bosqichli-himoya]] esa bitta emas, ikki xil omil orqali tasdiqlashni talab qiladi.

Barcha tasdiqlash usullari uch guruhga bo‘linadi. Har bir kartani bosib ko‘ring:

::diagram tree
id: omillar
title: Tasdiqlash omillari
description: Ikki bosqichli himoya uchun quyidagi uch guruhdan kamida ikkitasi birga ishlatiladi.
children:
  - id: bilish
    title: Biladigan narsangiz
    description: Faqat siz biladigan maxfiy ma'lumot, masalan, parol yoki PIN kod.
  - id: egalik
    title: Sizda bor narsa
    description: Qo‘lingizdagi qurilma, masalan, telefon, autentifikator ilovasi yoki USB kalit.
  - id: shaxs
    title: Sizning belgingiz
    description: Jismoniy xususiyatingiz, masalan, barmoq izi yoki yuz orqali tanish.
::end

:::simpler
Eshikka bir xil ikkita kalit emas, kalit va kodli qulf qo‘yish kabi. Bittasi [[parol]], ikkinchisi qo‘lingizdagi telefondan keladigan kod.
:::

:::question
prompt: Quyidagi juftliklardan qaysi biri haqiqiy ikki bosqichli himoya hisoblanadi?
options:
  - Ikkita har xil parolni ketma-ket kiritish
  - Parol va telefondagi bir martalik kod
  - Foydalanuvchi nomi va ismni kiritish
answer: Parol va telefondagi bir martalik kod
explanation: Ikkita parol bir xil omilga (biladigan narsangizga) kiradi, foydalanuvchi nomi va ism esa ochiq ma'lumot. Haqiqiy 2FA uchun parol va qurilmadagi kod kabi ikki xil omil kerak.
:::

## Vazifa 2: SMS kod va autentifikator ilovasi farqi

Ikkinchi bosqichda ko‘pincha 6 raqamli [[bir-martalik-kod]] ishlatiladi. Bu kod odatda 30 soniyada yangilanadi va bir marta ishlatilgach yaroqsiz bo‘ladi.

Kodni SMS orqali yoki maxsus autentifikator ilovasi orqali olish mumkin. Autentifikator ilovasi mobil aloqa yo‘q paytda ham ishlaydi va SIM karta bilan bog‘liq hujumlardan himoyalangan.

::compare
leftTitle: SMS orqali kod
rightTitle: Autentifikator ilovasi
rows:
  - label: Mobil aloqa kerakmi
    left: Ha, tarmoq bo‘lmasa kelmaydi
    right: Yo‘q, oflayn ishlaydi
    diff: true
  - label: SIM karta xavfi
    left: Raqam egallansa, kod ketishi mumkin
    right: SIM kartaga bog‘liq emas
    diff: true
  - label: Kod ishlash usuli
    left: Har kirishda SMS yuboriladi
    right: Har 30 soniyada yangi kod chiqadi
    diff: true
::end

:::simpler
SMS kod mobil aloqaga bog‘liq xatga o‘xshaydi. Autentifikator ilovasi esa telefoningiz ichida har 30 soniyada yangi raqam ko‘rsatadigan soat kabi.
:::

:::question
prompt: Autentifikator ilovasi SMS koddan nima jihatdan xavfsizroq va qulayroq?
options:
  - U bitta tasdiqlash kodini bir yil davomida o‘zgartirmay saqlab turadi
  - U parolni butunlay o‘chirib, hamma saytga bir tugma bilan kiradi
  - Mobil aloqasiz ham ishlaydi va SIM orqali o‘g‘irlanmaydi
answer: Mobil aloqasiz ham ishlaydi va SIM orqali o‘g‘irlanmaydi
explanation: Autentifikator kodi bir yil turmaydi, har 30 soniyada yangilanadi va u parolning o‘rnini bosmaydi, balki qo‘shimcha himoya bo‘ladi. Uning ustunligi oflayn ishlashi va SIM hujumlariga chidamliligidadir.
:::

## Vazifa 3: Zaxira kodlar va kodni asrash qoidasi

2FA yoqilganda sayt sizga bir nechta [[zaxira-kod]] beradi. Agar telefoningiz yo‘qolsa yoki buzilsa, hisobga shu kodlar bilan kirasiz, shuning uchun ularni qog‘ozga yozib uyda xavfsiz joyda saqlang.

Unutmang: [[fishing]] hujumchilari ko‘pincha o‘zini yordam xizmati deb tanishtirib, sizga kelgan 6 raqamli kodni so‘raydi. Bu kodni hech kimga bermang.

::scene monitor
title: Video-klub kirish nazorati
time: "22:16"
metric: Rad etilgan 2FA urinishlari
from: 1
to: 18
alert: "Ogohlantirish: 198.51.100.21 dan noto‘g‘ri 2FA kodlari"
action: Kirish urinishi bloklandi va parolni yangilash so‘raldi
result: Kanal egasining qo‘lida xavfsiz saqlanib qoldi.
::end

:::simpler
Zaxira kodlarni daftarga yozib uyda saqlang, telefoningiz yo‘qolganda kerak bo‘ladi. Telefoningizga kelgan bir martalik kodni esa hatto texnik yordam so‘rasa ham bermang.
:::

:::question
prompt: Chatda o‘zini texnik yordam deb tanishtirgan odam sizga kelgan 6 raqamli kodni so‘rasa nima qilasiz?
options:
  - Kodni hech kimga bermay, chatni yopasiz
  - Yordam berayotgani uchun kodni tezda yozib yuborasiz
  - Kodning faqat birinchi uchta raqamini yuborib sinab ko‘rasiz
answer: Kodni hech kimga bermay, chatni yopasiz
explanation: Haqiqiy texnik yordam hech qachon bir martalik kodni so‘ramaydi, kodning yarmini yuborish ham hujumchiga qolgan qismini tez topishda yordam beradi. Kod faqat sizga tegishli.
:::
