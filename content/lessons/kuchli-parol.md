---
id: kuchli-parol
title: Kuchli parol
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 1
prerequisites:
  - fayl-nima
hasTerminal: false
---

## Senariy

Kechasi Bekzodning sevimli o‘yin hisobiga noma'lum manzildan ketma-ket kirish urinishlari boshlandi:

::scene monitor
title: O‘yin hisobi himoyasi
time: "23:40"
metric: Noto‘g‘ri parol urinishlari
from: 3
to: 2400
alert: "Ogohlantirish: 192.0.2.88 manzilidan 2 400 ta parol sinovi"
action: Hisob vaqtincha qulflandi va egasiga xabar yuborildi
result: Parol topilmasidan oldin urinishlar to‘xtatildi.
::end

Bekzod barcha saytlarda `bekzod2010` degan qisqa parolni ishlatgan edi. Bu darsda dasturlar oddiy parollarni qanday topishini va mustahkam parol tuzishni o‘rganasiz.

## Vazifa 1: Nega qisqa parollar tez topiladi?

[[parol|Parol]] hisobingiz eshigining kaliti hisoblanadi. Hujumchilar ko‘pincha maxsus dastur bilan [[brute-force]] uyushtirib, soniyasiga minglab variantni sinab ko‘rishadi.

Dastur eng avval `123456`, ism va tug‘ilgan yil kabi mashhur so‘zlarni tekshiradi. Shuning uchun qisqa yoki shaxsiy ma'lumotli parol bir necha soniyada topiladi.

::compare
leftTitle: Zaif parol
rightTitle: Kuchli parol
rows:
  - label: Namuna
    left: bekzod2010
    right: Choynak-Yashil-47-Tog!
    diff: true
  - label: Uzunligi
    left: 10 belgi, oddiy naqsh
    right: 22 belgi, turli belgilar
    diff: true
  - label: Shaxsiy ma'lumot
    left: Ism va tug‘ilgan yil bor
    right: Shaxsiy ma'lumot yo‘q
    diff: true
::end

:::simpler
Qisqa parol 3 raqamli oddiy qulfga o‘xshaydi, dastur uni tezda ochadi. Uzun va kutilmagan parol esa minglab tugmali mustahkam eshik kabi.
:::

:::question
prompt: Nima uchun ali2011 kabi parollar xavfli hisoblanadi?
options:
  - Chunki bunday parolni server xotirasi saqlay olmaydi
  - Chunki qisqa va shaxsiy so‘zlarni dastur tez topadi
  - Chunki raqamli parollar faqat telefonlarda ishlaydi
answer: Chunki qisqa va shaxsiy so‘zlarni dastur tez topadi
explanation: Server har qanday matnli parolni saqlay oladi va raqamli parollar barcha qurilmalarda ishlaydi. Xavf shundaki, ism va yildan tuzilgan qisqa parollar brute-force hujumida birinchi bo‘lib topiladi.
:::

## Vazifa 2: Uzun parol iborasi tuzish

Esda qoladigan va juda mustahkam usul bu [[parol-iborasi]] tuzishdir. Buning uchun bir-biriga bog‘liq bo‘lmagan 4 ta oddiy so‘z tanlanadi.

So‘zlar orasiga raqam va belgi qo‘shilsa, uzunligi kamida 16 belgi bo‘ladi. Bunday parolni odam oson eslaydi, dastur esa taxmin qila olmaydi.

::steps
- title: 1. To‘rtta tasodifiy so‘z tanlang
  body: Masalan, `olma`, `ko‘prik`, `bulut`, `soat` kabi bog‘liq bo‘lmagan so‘zlar.
- title: 2. Raqam va belgi qo‘shing
  body: So‘zlarni belgi bilan ulang va bitta raqam qo‘shing (`Olma-Koprik-84-Bulut-Soat!`).
- title: 3. Shaxsiy ma'lumot qo‘shmang
  body: O‘z ismingiz, maktab raqami yoki tug‘ilgan sanangizni hech qachon ishlatmang.
::end

:::simpler
Bitta qisqa murakkab so‘zdan ko‘ra, 4 ta oddiy tasodifiy so‘zni chiziqcha bilan ulab yozish ancha kuchliroq va eslab qolishga osonroq.
:::

:::question
prompt: Quyidagi yondashuvlardan qaysi biri eng kuchli parol beradi?
options:
  - Qisqa, lekin faqat 6 ta maxsus belgidan iborat parol
  - Ismingiz va tug‘ilgan yilingiz yozilgan 10 belgili parol
  - To‘rtta tasodifiy so‘zdan tuzilgan uzun parol iborasi
answer: To‘rtta tasodifiy so‘zdan tuzilgan uzun parol iborasi
explanation: 6 belgili parol juda qisqa bo‘lgani uchun tez topiladi, ism va tug‘ilgan yil esa hujumchi birinchi sinaydigan ma'lumotdir. Uzun parol iborasi ham murakkab, ham eslab qolishga qulay.
:::

## Vazifa 3: Bitta parolni hamma joyda ishlatish xavfi

Ba'zan kichik bir saytda [[malumotlar-sizishi]] sodir bo‘ladi. Hujumchilar u yerdan chiqqan foydalanuvchi nomi va parollarni boshqa yirik saytlarda ham sinab ko‘rishadi.

Agar hamma joyda bitta parol qo‘ygan bo‘lsangiz, bitta kichik sayt buzilishi bilan barcha hisoblaringiz xavf ostida qoladi.

::scene chat
title: O‘yin jamoasi
subtitle: 6 a'zo
time: "09:15"
messages:
  - from: Bekzod
    text: Kecha faqat eski viktorina sayti buzilgan ekan, lekin mening o‘yin hisobimga ham kirishga urinishdi!
  - from: Temur
    text: Balki ikkalasida bitta parol qo‘ygandirsan?
  - from: Bekzod
    text: Ha, yoddan chiqmasin deb hamma joyga bir xil yozgandim...
  - from: Siz
    me: true
    text: Darhol har bir muhim hisobga alohida yangi parol qo‘y. Bitta kalit hamma eshikni ochmasligi kerak.
::end

:::simpler
Uy, maktab shkafi va velosipedga bitta kalit qo‘ysangiz, o‘sha kalit yo‘qolsa hammasi ochiladi. Har bir saytning o‘z alohida paroli bo‘lishi kerak.
:::

:::question
prompt: Nima uchun har bir sayt uchun alohida parol ishlatish kerak?
options:
  - Bitta saytda sizish bo‘lsa, boshqa hisoblar omon qoladi
  - Brauzer ikkita saytda bir xil parol kiritishga ruxsat bermaydi
  - Har xil parol qo‘yilsa, internet tezligi ikki barobar oshadi
answer: Bitta saytda sizish bo‘lsa, boshqa hisoblar omon qoladi
explanation: Brauzer bir xil parol yozishni taqiqlamaydi, internet tezligi ham parolga bog‘liq emas. Alohida parol ishlatish bitta saytdagi ma'lumotlar sizishi boshqa hisoblarga o‘tishini to‘xtatadi.
:::

## Vazifa 4: Parol menejeri bilan hammasini eslab qolish

Yigirmata uzun va har xil parolni xotirada saqlash qiyin. Buning uchun maxsus [[parol-menejeri]] dasturidan foydalaniladi.

Siz faqat bitta juda kuchli asosiy parolni yodlaysiz. Menejeringiz esa har bir sayt uchun yangi parol yaratib, ularni [[shifrlash|shifrlangan]] holda saqlaydi.

::diagram flow
- Bitta kuchli asosiy parolni yodlaysiz
- Parol menejeri har saytga noyob parol yaratadi
- Sayt ochilganda parolni xavfsiz to‘ldiradi
- Barcha hisoblar alohida himoyalanadi
::end

:::simpler
O‘nlab kalitni cho‘ntakda ko‘tarib yurish shart emas. Hammasini bitta mustahkam seyfga solib, faqat o‘sha seyfning kodini eslab qolasiz.
:::

:::question
prompt: O‘nlab turli kuchli parollarni xavfsiz saqlashning eng yaxshi usuli qaysi?
options:
  - Hammasini ochiq chatga o‘zingizga xabar qilib yozib qo‘yish
  - Parol menejeridan foydalanish
  - Barcha saytlarda bitta oson parolni qayta ishlatish
answer: Parol menejeridan foydalanish
explanation: Chatdagi xabar akkaunt buzilsa darhol begonalar qo‘liga tushadi, bitta parolni qayta ishlatish esa barcha hisoblarni xavfga qo‘yadi. Parol menejeri parollarni shifrlab saqlaydi.
:::
