---
id: havolani-oqish
title: Havolani o‘qish
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: internet-asoslari
moduleTitle: Internet asoslari
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - internet-qanday-ishlaydi
hasTerminal: false
---

## Senariy

Dilnoza arzon darslik qidirib, e'lonlar chatida chegirma haqida xabar ko‘rdi:

::scene chat
title: Kitob bozori chati
subtitle: 42 a'zo
time: "14:05"
messages:
  - from: Sotuvchi
    text: "Barcha darsliklarga 70% chegirma! Hoziroq buyurtma bering: https://kitob-dokon.example.soxta-aksiya.example/tolov"
  - from: Dilnoza
    text: Zo‘r ekan! Boshida kitob-dokon deb yozilibdi, karta kiritib sotib olaymi?
  - from: Siz
    me: true
    text: Shoshilmang! Bu havolada asl domen soxta-aksiya.example. Bu haqiqiy do‘kon emas.
::end

Aldovchi havola boshida tanish nom ko‘ringani uchun ko‘pchilik chalg‘ib qoladi. Bu darsda istalgan havolani qismlarga ajratib, uning haqiqiy egasini aniqlashni o‘rganasiz.

## Vazifa 1: Havola (URL) qaysi qismlardan iborat?

Internetdagi har bir sahifaning aniq manzili [[url]] (havola) deb ataladi. U to‘rtta asosiy qismdan tashkil topadi.

Boshida [[protokol]] (`https://`), keyin [[domen]] (`kitob-dokon.example`), undan so‘ng [[yol]] (`/kitoblar/fizika`) va oxirida [[parametr]] (`?chegirma=10`) keladi.

::diagram flow
- https:// (protokol)
- kitob-dokon.example (domen)
- /kitoblar/fizika (yo‘l)
- ?chegirma=10 (parametr)
::end

:::simpler
Havola xuddi to‘liq uy manziliga o‘xshaydi. Boshida qanday borish, o‘rtasida qaysi uyga borish, oxirida esa qaysi xonani ochish yoziladi.
:::

:::question
prompt: "https://kitob-dokon.example/kitoblar/fizika havolasida https qismi nimani bildiradi?"
options:
  - Kitob faylining hajmini megabaytda
  - Aloqa protokolini
  - Do‘kondagi chegirma foizini
answer: Aloqa protokolini
explanation: Havola ichida fayl hajmi ham, do‘kon narxi ham https so‘zi bilan yozilmaydi. https qismi brauzer va server shifrlangan protokol orqali ulanishini bildiradi.
:::

## Vazifa 2: Asl domenni subdomendan ajratish

Asosiy domen chap tomoniga nuqta bilan [[subdomen]] qo‘shish mumkin (masalan, `tolov.kitob-dokon.example`). Hujumchilar bundan chalg‘itish uchun foydalanishadi.

Asl domenni topish uchun `https://` dan keyingi birinchi yakka `/` belgisini toping. Undan chapdagi oxirgi ikki qism haqiqiy domen bo‘ladi. Faqat `gov.uz` yoki `edu.uz` kabi umumiy oxirlarda oxirgi uch qismga qarang (masalan, `maktab.edu.uz`).

::compare
leftTitle: Haqiqiy do‘kon
rightTitle: Aldovchi havola
rows:
  - label: To‘liq manzil
    left: https://tolov.kitob-dokon.example/buyurtma
    right: https://kitob-dokon.example.soxta-aksiya.example/tolov
    diff: true
  - label: Subdomen
    left: tolov
    right: kitob-dokon.example
    diff: true
  - label: Asl domen
    left: kitob-dokon.example
    right: soxta-aksiya.example
    diff: true
::end

:::simpler
Birinchi yakka `/` belgisidan chapdagi oxirgi ikki so‘zga qarang. `kitob-dokon.example.soxta-aksiya.example` manzilida oxirgi ikki qism `soxta-aksiya.example` — demak sayt o‘shalarniki.
:::

:::question
prompt: "https://maktab.example.yangi-sovga.example/kirish havolasini ochsangiz, aslida qaysi domenga kirasiz?"
options:
  - maktab.example rasmiy saytiga
  - kirish nomli ichki serverga
  - yangi-sovga.example domeniga
answer: yangi-sovga.example domeniga
explanation: maktab.example bu yerda faqat subdomen sifatida yozilgan, /kirish esa sayt ichidagi sahifa yo‘lidir. Yakka / belgisidan oldingi oxirgi ikki qism yangi-sovga.example asl domendir.
:::

## Vazifa 3: Yo‘l va o‘xshash harflar tuzog‘i

Domendan keyingi qism serverdagi sahifa yoki [[fayl]] manzilini ko‘rsatadi. Bu qism kompyuter papkalariga juda o‘xshaydi.

::scene path
path: /hisob/buyurtma/chek.pdf
notes:
  /: Saytning bosh sahifasi
  hisob: Shaxsiy kabinet bo‘limi
  buyurtma: Foydalanuvchi buyurtmalari ro‘yxati
  chek.pdf: Server ochib beradigan aniq fayl
::end

Ba'zan aldovchilar domendagi bitta harfni o‘zgartirishadi (masalan, `o` o‘rniga `0` raqami). Qisqartirilgan havolalar esa asl domenni yashirib qo‘yadi.

:::simpler
Domenni harfma-harf tekshiring, chunki `kit0b` va `kitob` tez qaralganda bir xil ko‘rinadi. Qisqartirilgan noma'lum havolaga shoshilib bosmang.
:::

:::question
prompt: Noma'lum odam chatga qisqartirilgan havola yuborib, sovg‘a olish uchun kirishni so‘rasa nima qilasiz?
options:
  - Havolani bosmay, rasmiy saytga o‘zingiz kirasiz
  - Havolani darhol ochib, parolni kiritib sinab ko‘rasiz
  - Havolani sinf guruhiga tarqatib, do‘stlardan tekshirishni so‘raysiz
answer: Havolani bosmay, rasmiy saytga o‘zingiz kirasiz
explanation: Noma'lum havolaga parol kiritish hisobingizni o‘g‘irlatishga olib keladi, uni guruhga tarqatish esa do‘stlaringizni ham xavfga qo‘yadi. Eng xavfsiz yo‘l rasmiy sayt manzilini brauzerga o‘zingiz yozishdir.
:::

## Vazifa 4: Qulf belgisi hamma narsani kafolatlamaydi

Brauzer satridagi qulf belgisi [[https]] yoqilganini bildiradi. Lekin [[fishing]] bilan shug‘ullanadigan soxta saytlar ham osonlikcha HTTPS himoyasini yoqishi mumkin.

Demak qulf belgisi sayt egasi halol ekanini anglatmaydi. Havolani tekshirishda doim uchta qadamga amal qiling.

::steps
- title: 1. Asl domenni toping
  body: Birinchi yakka `/` belgisidan chapdagi oxirgi ikki qismni o‘qing.
- title: 2. Harflarni sinchiklab tekshiring
  body: "`0` va `o` yoki `l` va `I` kabi almashtirilgan harflar yo‘qligiga qarang."
- title: 3. HTTPS borligini ko‘ring
  body: Domen to‘g‘ri ekaniga ishonch hosil qilgach, aloqa `https://` orqali ekanini tekshiring.
::end

:::simpler
Qulflangan quti ichida ham soxta buyum bo‘lishi mumkin. Qulf faqat yo‘lni yopadi, shuning uchun avval saytning asl domenini tekshiring.
:::

:::question
prompt: "Sayt manzili https:// bilan boshlansa, bu nimani kafolatlaydi?"
options:
  - Sayt egasi albatta rasmiy va halol tashkilot ekanini
  - Faqat aloqa yo‘lda shifrlanganini
  - Saytdagi barcha fayllar butunlay zararsiz ekanini
answer: Faqat aloqa yo‘lda shifrlanganini
explanation: Soxta saytlar ham https:// ishlata oladi va zararli fayl tarqatishi mumkin. HTTPS faqat siz bilan o‘sha server orasidagi aloqa yo‘lda shifrlanganini ta'minlaydi.
:::
