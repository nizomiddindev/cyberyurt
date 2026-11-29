---
id: xesh-nima
title: Xesh nima?
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: kripto-asoslari
moduleTitle: Kriptografiya asoslari
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - kodlash-va-shifrlash
  - kuchli-parol
hasTerminal: false
---

## Senariy

Otabek matematika olimpiadasi uchun arxiv yuklab oldi, lekin uning nazorat kodi rasmiy sahifadagidan farq qildi:

::scene chat
title: Olimpiada tayyorgarlik
subtitle: 24 a'zo
time: "15:10"
messages:
  - from: Otabek
    text: Arxivni boshqa saytdan oldim, hajmi bir xil. Lekin SHA-256 kodi umuman boshqacha chiqdi!
  - from: Nodira
    text: Ehtimol mayda farqdir, baribir ochib ko‘raver?
  - from: Siz
    me: true
    text: Ochma! Xesh mos kelmasa, fayl ichida nimadir o‘zgartirilgan. Faqat rasmiy saytdan yuklab ol.
::end

Hatto bitta bayt o‘zgarsa ham faylning raqamli izi tamoman boshqacha bo‘lib qoladi. Bu darsda xesh nima ekanini va u parollar hamda fayllarni qanday himoyalashini o‘rganasiz.

## Vazifa 1: Xesh bir tomonlama raqamli izdir

[[xesh|Xesh]] bu har qanday matn yoki [[fayl]] uchun hisoblanadigan qat'iy uzunlikdagi raqamli barmoq izidir. Bugungi kunda eng keng tarqalgan algoritm [[sha256]] hisoblanadi.

[[shifrlash|Shifrlash]] va [[kodlash|kodlashdan]] farqli o‘laroq, xesh bir tomonlama ishlaydi. Ya'ni xeshdan asl matnni ortga qaytarib bo‘lmaydi.

::diagram flow
- Har qanday matn yoki fayl
- SHA-256 funksiyasi hisoblaydi
- Doim 64 belgili xesh chiqadi
- Ortga qaytarib bo‘lmaydi
::end

:::simpler
Xesh xuddi mevalardan sharbat tayyorlashga o‘xshaydi. Olmadan sharbat chiqarasiz, lekin sharbatdan qaytib butun olma yasab bo‘lmaydi.
:::

:::question
prompt: Xeshlash shifrlashdan qaysi asosiy xususiyati bilan farq qiladi?
options:
  - Xesh faqat bitta so‘zli qisqa matnlarda ishlaydi
  - Xesh bir tomonlama bo‘lib, asl matnga qaytarilmaydi
  - Xesh bir xil matn uchun har safar har xil natija beradi
answer: Xesh bir tomonlama bo‘lib, asl matnga qaytarilmaydi
explanation: Xesh har qanday hajmdagi faylda ishlaydi va bir xil matn uchun har doim aynan bir xil natija beradi. Shifrlashni kalit bilan ochish mumkin, xesh esa ortga qaytmaydi.
:::

## Vazifa 2: Bitta harf o‘zgarsa butun xesh o‘zgaradi

Bir xil matnning SHA-256 xeshi har doim aynan bir xil chiqadi. Ammo matndagi bitta kichik belgi o‘zgarsa, butun 64 belgili natija tanib bo‘lmas darajada o‘zgaradi.

Masalan, `salom` va `Salom` so‘zlarida faqat birinchi harf farq qiladi. Ularning haqiqiy SHA-256 qiymatlarini solishtiring:

::compare
leftTitle: salom (kichik s)
rightTitle: Salom (katta S)
rows:
  - label: Kirish matni
    left: salom
    right: Salom
    diff: true
  - label: SHA-256 boshi
    left: 038f270ca678c66f...
    right: 441f71d48aacacdc...
    diff: true
  - label: SHA-256 oxiri
    left: ...9cabf46b576cabbf
    right: ...fcd2d0440b007b46
    diff: true
  - label: Jami uzunligi
    left: 64 belgi
    right: 64 belgi
    diff: false
::end

:::simpler
Matnda bitta nuqta yoki bitta harf o‘zgarsa ham butun xesh butunlay boshqa belgilar qatoriga aylanadi. Shuning uchun yashirin o‘zgarishni darhol payqash mumkin.
:::

:::question
prompt: Katta hujjatda bitta vergul o‘zgartirilsa, uning SHA-256 xeshi qanday o‘zgaradi?
options:
  - Xeshning faqat eng oxirgi bitta belgisi o‘zgaradi
  - Hujjat katta bo‘lgani uchun xesh umuman o‘zgarmaydi
  - Butun 64 belgili xesh tamoman boshqacha bo‘ladi
answer: Butun 64 belgili xesh tamoman boshqacha bo‘ladi
explanation: Xesh funksiyasi matndagi eng kichik o‘zgarishga ham keskin javob beradi, shuning uchun natija o‘zgarishsiz qolmaydi va faqat bitta harfi emas, barcha 64 belgisi yangilanadi.
:::

## Vazifa 3: Saytlar parolingizni qanday saqlaydi?

Xavfsiz [[server]] sizning [[parol|parolingizni]] ochiq matn ko‘rinishida saqlamaydi. Aks holda [[malumotlar-sizishi]] yuz bersa, hujumchi barcha parollarni darhol ko‘rib qo‘yardi.

Buning o‘rniga parolga har bir foydalanuvchi uchun alohida tasodifiy [[tuz]] qo‘shiladi va xeshlanadi. Kirish paytida server kiritilgan parolni xeshlab, bazadagi xesh bilan solishtiradi.

::steps
- title: 1. Ro‘yxatdan o‘tish
  body: Parolingizga noyob tasodifiy tuz qo‘shiladi va xesh hisoblanadi.
- title: 2. Bazaga yozish
  body: Server asl parolni emas, faqat tuz va xeshni saqlab qo‘yadi.
- title: 3. Hisobga kirish
  body: Siz parol yozganingizda server unga o‘sha tuzni qo‘shib yana xeshlaydi.
- title: 4. Solishtirish
  body: Yangi xesh bazadagi xesh bilan mos kelsa, kirishga ruxsat beriladi.
::end

:::simpler
Xavfsiz sayt sizning asl parolingizni o‘zi ham bilmaydi. U faqat parolning raqamli barmoq izini saqlaydi va har safar izlar mosligini tekshiradi.
:::

:::question
prompt: Xavfsiz sayt ma'lumotlar bazasida sizning parolingiz qaysi ko‘rinishda saqlanishi kerak?
options:
  - Tuz qo‘shilgan xesh ko‘rinishida
  - Ochiq matn holida, hamma xodimlar o‘qishi uchun
  - Faqat Base64 bilan kodlab, kalitsiz saqlangan holda
answer: Tuz qo‘shilgan xesh ko‘rinishida
explanation: Ochiq matn va Base64 ko‘rinishidagi parollar ma'lumot sizganda darhol o‘qiladi. Tuz qo‘shilgan xesh esa parolni ortga qaytarishga yo‘l qo‘ymaydi.
:::

## Vazifa 4: Yuklab olingan fayl butunligini tekshirish

Xesh fayllarning [[butunlik|butunligini]] tekshirishda ham muhim. Rasmiy saytlar ko‘pincha yuklab olinadigan dastur yoki arxiv yonida uning SHA-256 xeshini yozib qo‘yadi.

Agar fayl yo‘lda buzilsa yoki begona odam unga zararli kod qo‘shib qo‘ysa, xesh mos kelmaydi:

::scene monitor
title: Olimpiada fayl nazorati
time: "15:12"
metric: Xeshi mos kelmagan fayllar
from: 0
to: 3
alert: "Ogohlantirish: masalalar.zip faylining SHA-256 xeshi o‘zgargan"
action: Soxta nusxa o‘chirildi va rasmiy arxiv qayta yuklandi
result: Barcha fayllar rasmiy xesh bilan to‘liq mos keldi.
::end

:::simpler
Rasmiy saytdagi xesh muhrga o‘xshaydi. Yuklab olgan faylingizning xeshi saytdagi muhrga mos kelmasa, u faylga kimdir tekkan — uni ochmang.
:::

:::question
prompt: Yuklab olgan arxivning SHA-256 xeshi rasmiy saytdagi xesh bilan mos kelmasa nima qilasiz?
options:
  - Faylni baribir ochib, ichida nima borligini sinab ko‘rasiz
  - Fayl nomini o‘zgartirib, papkadan boshqa joyga ko‘chirasiz
  - Faylni o‘chirib, rasmiy saytdan qayta yuklaysiz
answer: Faylni o‘chirib, rasmiy saytdan qayta yuklaysiz
explanation: Xeshi mos kelmagan faylni ochish xavfli bo‘lishi mumkin, fayl nomini o‘zgartirish esa uning ichidagi baytlarni tuzatmaydi. Xavfsiz yo‘l uni o‘chirib, rasmiy manbadan qayta olishdir.
:::
