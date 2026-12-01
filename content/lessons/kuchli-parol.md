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

Bekzod barcha saytlarda `bekzod2010` degan qisqa parolni ishlatgan edi. Yaxshiyamki, o‘yin tizimi ko‘p xato urinishni sezib hisobni vaqtincha qulflab qo‘ydi. Bu darsda dasturlar oddiy parollarni qanday topishi, mustahkam parol iborasi tuzish, ma'lumotlar sizishidan himoyalanish, parol menejeri va maxfiy savollar xavfsizligini o‘rganasiz.

## Vazifa 1: Nega qisqa parollar tez topiladi?

[[parol|Parol]] raqamli hisobingiz eshigining kaliti hisoblanadi. Ko‘pchilik «mening parolimni kim ham qo‘lda terib o‘tirardi» deb o‘ylaydi. Aslida hujumchilar parolni qo‘lda sinamaydi: ular maxsus avtomatik dasturlar yordamida [[brute-force]] va lug‘at hujumini ishga tushirishadi.

Bunday dastur birinchi navbatda eng ko‘p ishlatiladigan parollar ro‘yxatini (`123456`, `qwerty`, `password`) va keng tarqalgan ismlarga yil qo‘shilgan variantlarni (`bekzod2010`, `ali2011`) sinab ko‘radi. Keyin esa barcha mumkin bo‘lgan harf va raqam birikmalarini ketma-ket tekshiradi. Kompyuter bunday sinovlarni inson tezligidan millionlab marta tezroq bajaradi.

Yangi o‘rganuvchilar ko‘pincha bitta xato qilishadi: oddiy so‘zdagi bitta harfni belgi bilan almashtirib (`P@ssw0rd1` yoki `B3kzod!`) o‘zini himoyalangan deb hisoblashadi. Hujum dasturlari bu standart almashtirishlarni (`a -> @`, `o -> 0`, `e -> 3`) allaqachon biladi va birinchi bo‘lib sinaydi. Haqiqiy mustahkamlikning eng asosiy siri — **uzunlik** va **oldindan taxmin qilib bo‘lmaydigan** tuzilishdir.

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
    right: Shaxsiy ma'lumot umuman yo‘q
    diff: true
::end

:::simpler
Qisqa parol uch raqamli oddiy chamadon qulfiga o‘xshaydi — dastur barcha raqamlarni bir zumda aylantirib ochadi. Uzun va kutilmagan parol esa minglab kombinatsiyali mustahkam seyf kabi.
:::

:::question
prompt: Nima uchun `ali2011` kabi parollar xavfli hisoblanadi?
options:
  - Server bunday qisqa parolni bazada to‘g‘ri saqlay olmaydi
  - Raqam qatnashgan parollar faqat telefon ilovalarida ishlaydi
  - Yetti belgili parollarda katta harf yozish texnik taqiqlangan
  - Qisqa va ism-yilli parolni hujum dasturi juda tez topadi
answer: Qisqa va ism-yilli parolni hujum dasturi juda tez topadi
explanation: Server har qanday uzunlikdagi matnli parolni saqlay oladi va raqamli parollar barcha qurilmalarda ishlaydi. Xavf shundaki, ism va tug‘ilgan yildan tuzilgan qisqa parollar lug‘at va brute-force hujumida birinchi bo‘lib topiladi.
:::

## Vazifa 2: Uzun parol iborasi tuzish

Juda murakkab, masalan `k9$Pq2!x` kabi qisqa parolni odam eslab qolishi qiyin, lekin kompyuter uchun 8 belgi baribir yetarlicha qisqa. Shuning uchun zamonaviy xavfsizlik mutaxassislari [[parol-iborasi]] (passphrase) usulini tavsiya qilishadi.

Parol iborasi — bu bir-biriga ma'no jihatdan bog‘liq bo‘lmagan 4–5 ta oddiy so‘zdan tuzilgan uzun birikmadir. Masalan: `Olma-Koprik-84-Bulut-Soat!`. Bunday parol 25 belgidan oshadi. Har bir qo‘shilgan belgi mumkin bo‘lgan variantlar sonini keskin (ko‘paytirish tartibida) oshiradi, shuning uchun zamonaviy dastur uni taxmin qilib topa olmaydi. Ayni paytda inson uchun tasavvur qilish mumkin bo‘lgan to‘rtta so‘zni eslab qolish ancha oson.

Yangi boshlovchilar ko‘pincha mashhur maqol yoki qo‘shiq satridan parol iborasi yasashadi — masalan, `Ona-Vatan-Aziz-Yurt`. Bu xato, chunki mashhur iboralar va qo‘shiq matnlari ham hujumchilar lug‘atlarida bor. So‘zlar haqiqatan ham tasodifiy va bir-biriga kutilmagan bo‘lishi, orasida esa raqam hamda tinish belgisi bo‘lishi kerak.

::steps
- title: 1. To‘rtta tasodifiy so‘z tanlang
  body: "Bir-biriga bog‘liq bo‘lmagan so‘zlar oling — masalan, `olma`, `ko‘prik`, `bulut`, `soat`."
- title: 2. Raqam va belgi qo‘shing
  body: "So‘zlarni belgi bilan ulang, bosh harf va tasodifiy raqam qo‘shing (`Olma-Koprik-84-Bulut-Soat!`)."
- title: 3. Shaxsiy ma'lumot va maqol qo‘shmang
  body: "Ismingiz, sinfingiz, telefon raqamingiz, tug‘ilgan kuningiz yoki mashhur qo‘shiq satrlarini hech qachon ishlatmang."
::end

:::simpler
Bitta qisqa va chalkash so‘zdan ko‘ra, to‘rtta oddiy tasodifiy so‘zni chiziqcha bilan ulab yozish ham eslab qolishga osonroq, ham kompyuter buzishi uchun ancha qiyinroq.
:::

:::question
prompt: Quyidagi yondashuvlardan qaysi biri eng kuchli va esda qoladigan parol beradi?
options:
  - Qisqa, lekin faqat 6 ta maxsus belgidan iborat parol
  - Ismingiz va tug‘ilgan yilingiz yozilgan 10 belgili parol
  - To‘rtta tasodifiy so‘z, raqam va belgidan tuzilgan uzun parol iborasi
  - Mashhur qo‘shiqning birinchi qatori
answer: To‘rtta tasodifiy so‘z, raqam va belgidan tuzilgan uzun parol iborasi
explanation: 6 belgili parol juda qisqa bo‘lgani uchun tez topiladi, ism-yil hamda mashhur qo‘shiq satrlari esa lug‘at hujumlarida tez tekshiriladi. Tasodifiy so‘zlardan tuzilgan uzun parol iborasi ham mustahkam, ham qulaydir.
:::

## Vazifa 3: Bitta parolni hamma joyda ishlatish xavfi

Ba'zan siz unchalik ahamiyat bermagan kichik sayt — masalan, eski viktorina, forum yoki o‘yin klubi sayti buzilib, u yerdan foydalanuvchilar ro‘yxati tarqalib ketadi. Bu hodisa [[malumotlar-sizishi]] (data breach) deyiladi.

Hujumchilar bunday sizib chiqqan elektron pochta va parol juftliklarini olib, avtomatik dastur orqali boshqa yirik xizmatlarda — elektron pochta, ijtimoiy tarmoqlar va o‘yin platformalarida sinab ko‘rishadi. Bu usul **ma'lumotlarni qayta sinash (credential stuffing)** deb ataladi. Hatto parolingiz 22 belgili juda kuchli parol iborasi bo‘lsa ham, agar uni barcha saytlarda qayta ishlatgan bo‘lsangiz, bitta kichik sayt buzilishi bilan barcha muhim hisoblaringiz xavf ostida qoladi.

Ko‘p o‘quvchilar «parolim oxiriga sayt nomining birinchi harfini qo‘shib qo‘yaman» deb o‘ylashadi (`Parol2026-o`, `Parol2026-m`). Bu ham zaif odat, chunki bitta parol sizib chiqqach, hujumchi qolgan naqshni bir necha soniyada topadi. Har bir sayt uchun butunlay boshqa, takrorlanmaydigan parol bo‘lishi shart.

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
Uy, maktab shkafi va velosipedga bitta kalit qo‘ysangiz, o‘sha bitta kalit begona qo‘liga tushsa hamma narsa ochiladi. Har bir saytning o‘z alohida kaliti bo‘lishi kerak.
:::

:::question
prompt: Nima uchun har bir sayt uchun alohida, takrorlanmaydigan parol ishlatish kerak?
options:
  - Bitta kichik saytda ma'lumotlar sizishi bo‘lsa, boshqa muhim hisoblaringiz omon qoladi
  - Brauzer ikkita saytda bir xil parol kiritishga texnik ruxsat bermaydi
  - Har xil parol qo‘yilsa, internet tezligi ikki barobar oshadi
  - Saytlar bir xil parol ishlatgan foydalanuvchilarni avtomatik bloklaydi
answer: Bitta kichik saytda ma'lumotlar sizishi bo‘lsa, boshqa muhim hisoblaringiz omon qoladi
explanation: Brauzer ham, saytlar ham bir xil parol yozishni taqiqlamaydi va parol internet tezligiga ta'sir qilmaydi. Noyob parollar bitta sayt buzilganda hujumning boshqa hisoblaringizga zanjir kabi o‘tishini to‘xtatadi.
:::

## Vazifa 4: Parol menejeri bilan hammasini eslab qolish

Yigirmata yoki o‘ttizta uzun va bir-biriga o‘xshamaydigan parolni inson xotirasida saqlab bo‘lmaydi. Aynan shu muammoni hal qilish uchun [[parol-menejeri]] yaratilgan.

Parol menejeri — bu barcha sayt parollaringizni kuchli [[shifrlash]] yordamida himoyalangan omborda saqlaydigan dastur. Siz faqat bitta narsani — o‘sha omborni ochadigan juda kuchli **asosiy parol iborasini** yodlab qolasiz. Qolgan barcha saytlar uchun menejer o‘zi tasodifiy, uzun va noyob parol yaratib beradi hamda kerak paytda avtomatik to‘ldiradi.

Parol menejerining yana bir yashirin foydasi bor: u [[fishing]] hujumlaridan ham himoyalaydi. Chunki menejer parolni faqat aniq rasmiy [[domen]] nomiga bog‘lab saqlaydi. Agar siz bilmasdan `kit0b-dokon.example` kabi soxta saytga kirib qolsangiz, menejer domen mos kelmagani uchun parolni avtomatik to‘ldirmaydi — bu esa sizga darhol «to‘xta, bu soxta sayt» degan signal beradi. Asosiy xatodan saqlaning: menejeringizga oddiy qisqa asosiy parol qo‘ymang va unga albatta [[ikki-bosqichli-himoya]] yoqing.

::diagram flow
- Bitta kuchli asosiy parol iborasini yodlaysiz
- Parol menejeri har saytga noyob uzun parol yaratadi
- Rasmiy domen mos kelganda parolni xavfsiz to‘ldiradi
- Soxta fishing domenida esa parolni bermay sizni ogohlantiradi
::end

:::simpler
O‘nlab og‘ir kalitni cho‘ntakda ko‘tarib yurish shart emas. Hammasini bitta mustahkam shifrlangan seyfga solib, faqat o‘sha seyfning asosiy parolini eslab qolasiz.
:::

:::question
prompt: O‘nlab turli kuchli parollarni xavfsiz saqlashning eng yaxshi usuli qaysi?
options:
  - Hammasini ochiq chatga «Saqlangan xabarlar» bo‘limiga yozib qo‘yish
  - Kuchli asosiy parol bilan himoyalangan parol menejeridan foydalanish
  - Barcha saytlarda bitta oson parolni qayta ishlatish
  - Ish stolidagi `parollar.txt` fayliga yozib qo‘yish
answer: Kuchli asosiy parol bilan himoyalangan parol menejeridan foydalanish
explanation: Chat xabari yoki `parollar.txt` fayli shifrlanmagani uchun qurilma yoki chat buzilsa darhol begona qo‘liga tushadi, bitta parolni qayta ishlatish esa sizish xavfini oshiradi. Parol menejeri har bir sayt uchun noyob parolni shifrlab saqlaydi.
:::

## Vazifa 5: Parolni qayerga yozish xavfli va qayerga yozish mumkin?

Ko‘pchilik o‘quvchilar kuchli parol tuzishadi, lekin uni saqlash joyida xatoga yo‘l qo‘yishadi. Masalan, telefonning oddiy «Qaydlar» (Notes) dasturiga, messenjerdagi «Saqlangan xabarlar»ga, elektron pochta qoralamalariga yoki kompyuterdagi `parollar.txt` fayliga yozib qo‘yishadi. Bularning barchasi **shifrlanmagan ochiq matn** hisoblanadi.

Agar telefoningiz qulflanmagan paytda kimdir qo‘liga olsa, zararli dastur fayllaringizni o‘qisa yoki messenjer hisobingiz buzilsa, bir zumda barcha parollaringiz begonalar qo‘liga o‘tadi. Yana bir xavfli odat — «bu eng yaqin do‘stim» deb parolni chatda yozib berishdir. Hatto do‘stingiz halol bo‘lsa ham, uning telefoni yo‘qolishi yoki hisobi buzilishi mumkin va yozishma tarixida parolingiz qolib ketadi.

Bitta istisno bor: parol menejerining **asosiy parolini** unutib qo‘ymaslik uchun uni qog‘ozga yozib, uyda faqat siz va ota-onangiz biladigan xavfsiz joyda (masalan, hujjatlar saqlanadigan qutida) saqlash mumkin. Chunki internetdagi hujumchi uyingizdagi qog‘oz varaqni masofadan o‘g‘irlay olmaydi, ammo ekran chetiga yopishtirilgan stiker hammaga ko‘rinadi.

::compare
leftTitle: Xavfli saqlash usullari
rightTitle: Xavfsiz saqlash usullari
rows:
  - label: Raqamli saqlash
    left: parollar.txt, chat xabari, ochiq Qaydlar
    right: Shifrlangan parol menejeri ombori
    diff: true
  - label: Qog‘ozda saqlash
    left: Monitor chetiga yopishtirilgan stiker
    right: Faqat asosiy parol, uyda yopiq joyda saqlangan qog‘oz
    diff: true
  - label: Boshqalar bilan
    left: Do‘stga chatda parol yuborish
    right: Parol hech kimga berilmaydi (faqat ota-ona nazorati bundan mustasno)
    diff: true
::end

:::simpler
Ochiq chat yoki `parollar.txt` — bu kalitni uy eshigi oldidagi gilam ostiga qo‘yish. Parol menejeri esa shifrlangan temir quti; uning zaxira kodini faqat uyda xavfsiz joyda qog‘ozda saqlash mumkin.
:::

:::question
prompt: Quyidagi saqlash usullaridan qaysi biri eng xavfli hisoblanadi?
options:
  - Barcha sayt parollarini messenjerdagi «Saqlangan xabarlar» chatida saqlash
  - Parollarni kuchli asosiy parolga ega parol menejerida saqlash
  - Asosiy parolning zaxira yozuvini uyda yopiq hujjatlar papkasida saqlash
  - Har bir sayt uchun alohida avtomatik yaratilgan parol ishlatish
answer: Barcha sayt parollarini messenjerdagi «Saqlangan xabarlar» chatida saqlash
explanation: Parol menejeri, noyob parollar va uyda yopiq saqlangan asosiy parol zaxirasi xavfsiz amaliyotlardir. Messenjer chatida saqlangan parollar esa shifrlangan seyfda emas — messenjer hisobi buzilsa yoki telefon ochiq qolsa, hamma parollar bir zumda oshkor bo‘ladi.
:::

## Vazifa 6: Maxfiy savollar va hisobni tiklash tuzog‘i

Ko‘p saytlar parol unutilganda hisobni tiklash uchun «maxfiy savollar» qo‘yishni taklif qiladi: *«Birinchi maktabingiz raqami?»*, *«Sevimli uy hayvoningiz ismi?»*, *«Tug‘ilgan shahringiz?»*. Ko‘pchilik bu savollarga haqiqiy javobini yozib qo‘yadi va hisobini himoyalangan deb o‘ylaydi.

Aslida bu juda zaif joy. Chunki maktabingiz, shahringiz, tug‘ilgan kuningiz va hatto mushugingizning ismi ko‘pincha ijtimoiy tarmoqdagi ochiq rasmlaringizda yoki do‘stlaringiz izohlarida ko‘rinib turadi. Hujumchi [[osint]] orqali 5 daqiqada bu ma'lumotlarni topib, parolingizni umuman bilmasdan «Parolni unutdim» tugmasi orqali hisobingizni egallab olishi mumkin.

Himoyalanishning aqlli usuli bor: maxfiy savolga **haqiqiy javob yozmang**. Uning o‘rniga xuddi paroldek tasodifiy so‘zlar birikmasini yozing (masalan, *«Tug‘ilgan shahringiz?»* savoliga `Zangori-Choynak-59`) va o‘sha javobni parol menejeringizdagi qaydga saqlab qo‘ying. Shuningdek, parolni tiklash uchun biriktirilgan asosiy elektron pochtangiz eng kuchli parol va [[ikki-bosqichli-himoya]] bilan himoyalangan bo‘lishi shart.

::diagram tree
id: tiklash-himoyasi
title: Hisobni tiklash zanjiri
description: Hujumchi asosiy eshikdan kira olmasa, parolni tiklash derazasidan kirishga urinadi.
children:
  - id: maxfiy-savol
    title: Maxfiy savollar
    description: Haqiqiy shaxsiy fakt emas, tasodifiy parol iborasi yozing va menejerda saqlang.
  - id: tiklash-pochta
    title: Tiklash pochtasi
    description: Boshqa hamma hisoblarni tiklaydigan asosiy pochtada eng kuchli parol va 2FA bo‘lsin.
  - id: telefon-raqam
    title: Zaxira raqam
    description: Eskirgan yoki boshqa odamga o‘tib ketgan telefon raqamini hisob sozlamasidan o‘chiring.
::end

:::simpler
Maxfiy savolga haqiqiy javob yozish — bu eshik kodini peshonaga yozib yurishga o‘xshaydi. Savolga bog‘liq bo‘lmagan tasodifiy so‘z yozsangiz, begona odam uni topa olmaydi.
:::

:::question
prompt: Sayt sizdan «Birinchi o‘qigan maktabingiz nomi?» degan maxfiy tiklash savolini so‘rasa, xavfsizlik uchun qanday javob kiritish eng to‘g‘ri?
options:
  - Maktabingizning haqiqiy nomini, chunki tarmoqda uni hech kim izlamaydi
  - Oson esda qolishi uchun shunchaki bo‘sh joy yoki `1234` raqamini yozish
  - O‘z ismingiz va tug‘ilgan yilingizni birlashtirib qisqa javob yozish
  - Tasodifiy so‘zlar birikmasini yozib, uni parol menejerida saqlash
answer: Tasodifiy so‘zlar birikmasini yozib, uni parol menejerida saqlash
explanation: Haqiqiy maktab nomi, ismingiz va `1234` kabi javoblar ochiq manbalardan (OSINT) yoki oddiy taxmin bilan juda oson topiladi. Maxfiy savolga tasodifiy ibora kiritib menejerda saqlash bu zaif eshikni butunlay yopadi.
:::

## Vazifa 7: Kichik ish: To‘rtta hisobning parol xavfsizligini tekshirish

Sinfdoshingiz Sardor o‘zining to‘rtta hisobi xavfsizligini tekshirib berishingizni so‘radi. Keling, uning hozirgi holatini birga tahlil qilaylik:

1. **Asosiy elektron pochta** — paroli `sardor2011` (10 belgi, ism + tug‘ilgan yil), xuddi shu parol eski viktorina saytida ham ishlatilgan.
2. **Maktab kundaligi** — paroli `Daryo-Soat-93-Qalam!` (20 belgi, noyob, parol menejerida saqlangan).
3. **O‘yin hisobi** — paroli `K0mpyuter!`, lekin maxfiy savoli «Tug‘ilgan shahringiz?» va unga ochiq profilida yozilgan shahar nomi kiritilgan.
4. **Dasturlash forumi** — paroli menejer yaratgan 18 belgili noyob parol, ammo Sardor uni telefonning ochiq «Qaydlar» dasturiga ham ko‘chirib qo‘ygan.

Dalillarga qarasangiz, **eng xavfli va birinchi navbatda tuzatilishi shart bo‘lgan hisob — asosiy elektron pochta**. Nega? Birinchidan, uning paroli qisqa va shaxsiy ma'lumotli (`sardor2011`), ikkinchidan, u boshqa saytda qayta ishlatilgan, uchinchidan esa elektron pochta buzilsa, hujumchi «Parolni unutdim» orqali Sardorning qolgan barcha hisoblarini ham tortib oladi. Keyin esa o‘yin hisobidagi zaif parol va maxfiy savolni almashtirish, forum parolini esa ochiq «Qaydlar»dan o‘chirib tashlash kerak.

::compare
leftTitle: Sardorning hisobi
rightTitle: Xavf darajasi va chora
rows:
  - label: Asosiy pochta (sardor2011)
    left: Qisqa, shaxsiy, qayta ishlatilgan
    right: Eng yuqori xavf — darhol noyob uzun parol va 2FA qo‘ying
    diff: true
  - label: Maktab kundaligi
    left: 20 belgili noyob ibora, menejerda
    right: Yaxshi himoyalangan, o‘zgartirish shart emas
    diff: false
  - label: O‘yin hisobi (K0mpyuter!)
    left: Oddiy so‘z almashtirilgan + ochiq maxfiy savol
    right: O‘rta-yuqori xavf — uzun ibora va tasodifiy savol qo‘ying
    diff: true
  - label: Dasturlash forumi
    left: Parol kuchli, lekin ochiq Qaydlarga yozilgan
    right: Qaydlardan o‘chirib, faqat menejerda qoldiring
    diff: true
::end

:::simpler
To‘rtta eshikni tekshirganda avval boshqa hamma eshiklarning kalitini saqlaydigan asosiy eshikni (elektron pochtani) mustahkamlang, keyin qolgan zaif joylarni tozalang.
:::

:::question
prompt: Sardorning yuqoridagi to‘rtta hisobidan qaysi birining parolini ENG BIRINCHI bo‘lib almashtirish shart?
options:
  - Maktab kundaligini, chunki unda 20 ta belgi tizim uchun juda uzun
  - Dasturlash forumini, chunki menejer yaratgan parollar odatda kuchsiz bo‘ladi
  - Asosiy pochtani, chunki paroli zaif va u orqali boshqa hisoblar tiklanadi
  - Hech birini almashtirish shart emas, chunki 10 belgili parol yetarli
answer: Asosiy pochtani, chunki paroli zaif va u orqali boshqa hisoblar tiklanadi
explanation: 20 belgili parol va parol menejeri yaratgan parollar zaif emas, 10 belgili ism-yilli parol esa juda oson topiladi. Asosiy elektron pochta buzilsa, boshqa barcha hisoblarning parolini tiklash mumkin bo‘lgani uchun uni birinchi navbatda himoyalash shart.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Kuchli [[parol]] — shaxsiy kiberxavfsizlikning eng birinchi devori. Bu darsda qisqa va shaxsiy ma'lumotli parollar [[brute-force]] hujumida bir zumda topilishini, [[parol-iborasi]] uzunligi tufayli ancha mustahkam ekanini va bitta parolni qayta ishlatish [[malumotlar-sizishi]] paytida barcha hisoblarni xavfga qo‘yishini ko‘rdingiz.

Barcha qoidalarni hayotda oson qo‘llash uchun bitta kuchli asosiy parol iborasi tuzib, [[parol-menejeri]] ishlating. Parollarni ochiq chat yoki matn fayllariga yozmang, maxfiy tiklash savollariga esa haqiqiy shaxsiy faktlar emas, tasodifiy iboralar kiriting.

Bugun bajarish uchun qisqa parol tekshiruvi:
- Eng avval asosiy elektron pochtangiz parolini tekshiring: u kamida 16 belgili va boshqa hech bir saytda takrorlanmagan bo‘lsin.
- Eski o‘yin yoki forumlarda ishlatgan bir xil parollaringizni alohida noyob parollarga almashtiring.
- Agar biror saytda ma'lumotlar sizishi haqida xabar chiqsa, o‘sha saytdagi va unga o‘xshash parol qo‘yilgan boshqa hisoblardagi parolni darhol yangilang.

Keyingi darsda firibgarlar odamni aldab parol olishga urinadigan [[fishing]] hujumlarini tanib olishni o‘rganasiz.

::steps
- title: 1. Uzun va tasodifiy bo‘lsin
  body: Kamida 16 belgili, shaxsiy ma'lumotsiz parol iborasi yoki menejer yaratgan tasodifiy parol ishlating.
- title: 2. Har saytga alohida kalit
  body: Hech qachon bitta parolni ikki xil saytda qayta ishlatmang — ayniqsa asosiy pochtangizda.
- title: 3. Shifrlangan omborda saqlang
  body: Parollarni ochiq Qaydlar yoki chatda emas, parol menejerida saqlang; maxfiy savollarga tasodifiy javob bering.
::end

:::simpler
Kuchli parol formulasi uch so‘zda: uzun, har joyda noyob va parol menejerida saqlangan.
:::

:::question
prompt: Quyidagi odatlardan qaysi biri hisoblaringizni eng yaxshi himoya qiladi?
options:
  - Bitta 18 belgili murakkab parol tuzib, uni barcha 15 ta saytda qayta ishlatish
  - Har saytda parol menejeri yaratgan uzun noyob parol va pochtada 2FA ishlatish
  - Har oyda eski parol oxiridagi sonni birga oshirib borish (`parol1`, `parol2`)
  - Parollarni unutmaslik uchun yaqin do‘st bilan yozishma chatida saqlab qo‘yish
answer: Har saytda parol menejeri yaratgan uzun noyob parol va pochtada 2FA ishlatish
explanation: Bitta uzun parolni hamma joyda ishlatish ma'lumotlar sizishida hamma hisobni xavfga qo‘yadi, oxiridagi raqamni 1 ga oshirish oson taxmin qilinadi, chatda saqlash esa ochiq matn xavfidir. Har bir sayt uchun noyob uzun parol va 2FA eng ishonchli himoyadir.
:::
