---
id: fishingni-tanish
title: Fishingni tanish
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 2
prerequisites:
  - havolani-oqish
  - kuchli-parol
hasTerminal: false
---

## Senariy

Kechqurun onangizning telefoniga kuryerlik xizmati nomidan shoshilinch xabar keldi:

::scene chat
title: Pochta xizmati
subtitle: Noma'lum raqam
time: "19:30"
messages:
  - from: Pochta yordam
    text: Posilkangiz 10 daqiqada qaytariladi! Manzilni tasdiqlash uchun chekni oching
    file: posilka_chek.pdf.apk
    size: 4,1 MB
  - from: Onam
    text: Voy, buvim yuborgan posilka bo‘lsa kerak! Hozir ochaymi?
  - from: Siz
    me: true
    text: To‘xtang! Oxiri .apk. Bu chek emas, telefon dasturi. Bu fishing!
    mark: .apk
::end

Hujumchi shoshiltirib qo‘rquv uyg‘otdi va dasturni oddiy chek qilib ko‘rsatdi. Bu darsda bunday [[fishing]] tuzoqlarining asosiy belgilarini ajratishni o‘rganasiz.

## Vazifa 1: Fishing nima va nega odamlar ishonadi?

Fishing hujumi kompyuterni texnik buzishga urinmaydi. U [[ijtimoiy-muhandislik]] orqali insonning hissiyotiga ta'sir qilib, [[parol]] yoki kodni o‘z qo‘li bilan olishga urinadi.

Quyidagi uchta eng ko‘p ishlatiladigan hiylaning har birini bosib ko‘ring:

::diagram tree
id: ijtimoiy-muhandislik
title: Ijtimoiy muhandislik
description: Hujumchilar odamni o‘ylashdan to‘xtatish uchun ko‘pincha uchta hissiyotdan foydalanadi.
children:
  - id: shoshilish
    title: Shoshiltirish
    description: "«10 daqiqa qoldi» yoki «Hozir tasdiqlang» deb yozadi, odam tekshirishga ulgurmasin."
  - id: qorquv
    title: Qo‘rquv uyg‘otish
    description: "«Hisobingiz bloklandi» yoki «Jarima yozildi» deb vahima soladi."
  - id: sovga
    title: Soxta sovg‘a
    description: "«Bepul telefon yutdingiz» yoki «Bonus oling» deb qiziqish uyg‘otadi."
::end

:::simpler
Fishing tizimni emas, odamni aldaydi. Vahima yoki bepul sovg‘a va'dasi bilan shoshiltirib, parolingizni so‘rab oladi.
:::

:::question
prompt: Fishing xabarlarida hujumchilar nima uchun doim tezroq harakat qilishni talab qiladi?
options:
  - Chunki internet aloqasi 10 daqiqadan keyin o‘chib qoladi
  - Odam xabarni tekshirishga ulgurmasligi uchun
  - Chunki shoshilinch xabarlar telefonda kamroq joy egallaydi
answer: Odam xabarni tekshirishga ulgurmasligi uchun
explanation: Internet aloqasi bunday xabardan o‘chib qolmaydi va matn ohangi xotira hajmiga ta'sir qilmaydi. Shoshiltirishning asl maqsadi odamni vahimaga solib, xabarni xotirjam tekshirishiga yo‘l qo‘ymaslikdir.
:::

## Vazifa 2: Rasmiy xabar va fishing farqi

Fishing xabarini topish uchun to‘rtta narsaga qarang: yuboruvchi manzili, xabar ohangi, [[url|havola]] [[domen|domeni]] va nimani so‘rayotgani.

Rasmiy tashkilot hech qachon chatda sizdan parol, karta PIN kodi yoki SMS kodni yuborishni so‘ramaydi.

::compare
leftTitle: Rasmiy xabar
rightTitle: Fishing xabari
rows:
  - label: Yuboruvchi
    left: Rasmiy tasdiqlangan manzil
    right: Noma'lum raqam yoki g‘alati nom
    diff: true
  - label: Ohangi
    left: Xotirjam axborot beradi
    right: Vahima qilib shoshiltiradi
    diff: true
  - label: Havola domeni
    left: pochta.example
    right: pochta.example.tez-tekshir.example
    diff: true
  - label: Talab qilishi
    left: Rasmiy ilovada tekshiring
    right: Parol yoki SMS kodni yuboring
    diff: true
::end

:::simpler
Rasmiy xizmat sizdan chatda parol yoki SMS kod so‘ramaydi. Agar noma'lum raqam shoshiltirib havola yoki kod so‘rasa, bu fishing.
:::

:::question
prompt: Quyidagi belgilardan qaysi biri xabarning fishing ekanini yaqqol ko‘rsatadi?
options:
  - Xabarda tashkilotning rasmiy domen manzili to‘g‘ri yozilgani
  - Xabarda parol so‘ramasdan rasmiy ilovani ochish tavsiya qilingani
  - Shoshiltirib, parol yoki SMS kodni yuborishni so‘ragani
answer: Shoshiltirib, parol yoki SMS kodni yuborishni so‘ragani
explanation: To‘g‘ri domen va rasmiy ilovadan kirishni so‘rash xavfsiz xabar belgisidir. Shoshiltirish va maxfiy parol yoki SMS kodni talab qilish esa fishingning aniq alomati.
:::

## Vazifa 3: Xabar ichidagi soxta fayl tuzog‘i

Fishing faqat havola bilan cheklanmaydi. Hujumchilar ko‘pincha [[zararli-dastur|zararli dasturni]] oddiy chek, jadval yoki rasm sifatida yuborishadi.

Onangizga kelgan `posilka_chek.pdf.apk` faylining oxirgi [[kengaytma|kengaytmasiga]] qarang. Tizim uni qanday o‘qishini ko‘ring:

::scene file
name: posilka_chek.pdf.apk
looks: Pochta cheki (PDF)
really: Android o‘rnatish dasturi
note: .apk fayli telefonga noma'lum dastur o‘rnatadi. Chatdan kelganda uni ochmang.
::end

:::simpler
Hujjat deb yuborilgan fayl oxiri `.apk` yoki `.exe` bilan tugasa, u chek emas, dastur. Bunday faylni yuklab olib ochmang.
:::

:::question
prompt: Noma'lum raqamdan kelgan posilka_chek.pdf.apk fayli aslida nima?
options:
  - Telefonga o‘rnatiladigan dastur fayli
  - Faqat matn ko‘rsatadigan oddiy pochta cheki
  - Telefon ekranini bezaydigan rasm fayli
answer: Telefonga o‘rnatiladigan dastur fayli
explanation: Fayl nomidagi birinchi .pdf qismi faqat chalg‘itish uchun qo‘yilgan, rasm fayllari ham .apk bilan tugamaydi. Eng oxirgi .apk kengaytmasi bu Android dasturini o‘rnatuvchi fayl ekanini bildiradi.
:::

## Vazifa 4: Shubhali xabar kelsa nima qilish kerak?

Fishingga tushmaslik uchun eng muhim odat bu besh soniya to‘xtab o‘ylashdir. Hech qachon kelgan havola yoki fayl ustiga darhol bosmang.

Agar kimdir tasodifan soxta sahifaga parolini kiritib qo‘ysa, uyalib yashirmaslik kerak. Darhol chora ko‘rish hisobni qutqarib qoladi.

::steps
- title: 1. To‘xtang va shoshilmang
  body: Xabardagi havola va faylga tegmang, avval yuboruvchini tekshiring.
- title: 2. Rasmiy kanaldan tekshiring
  body: Pochta yoki bank ilovasini o‘zingiz alohida ochib, ma'lumot rostligini ko‘ring.
- title: 3. Bloklang va o‘chiring
  body: Noma'lum yuboruvchini bloklang va xabarni boshqalarga tarqatmang.
- title: 4. Parol kiritilgan bo‘lsa
  body: Haqiqiy saytda parolni darhol yangilang va ota-onangiz yoki ustozga ayting.
::end

:::simpler
Shubhali xabar kelsa, hech narsani bosmang va rasmiy ilovani o‘zingiz ochib tekshiring. Agar xatolik bilan parol yozib qo‘ysangiz, uni darhol almashtiring.
:::

:::question
prompt: Do‘stingiz tasodifan fishing saytiga parolini kiritib qo‘ysa, birinchi bo‘lib nima qilishi kerak?
options:
  - Telefonni o‘chirib, ertagacha hech narsa qilmaslik
  - Haqiqiy saytga kirib parolni darhol yangilash
  - O‘sha havolani sinfdoshlarga yuborib, ulardan tekshirishni so‘rash
answer: Haqiqiy saytga kirib parolni darhol yangilash
explanation: Kutib o‘tirish hujumchiga hisobga kirish uchun vaqt beradi, havolani tarqatish esa boshqalarni ham tuzoqqa tushiradi. Eng tezkor himoya haqiqiy saytda parolni darhol almashtirishdir.
:::
