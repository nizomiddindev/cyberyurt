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

Aldovchi havola boshida tanish nom ko‘ringani uchun ko‘pchilik chalg‘ib qoladi. Hujumchilar har kuni aynan shunday uzun va chalg‘ituvchi manzillar bilan odamlarni soxta sahifalarga boshlashadi. Bu darsda istalgan havolani qismlarga ajratib o‘qish, subdomen, o‘xshash harflar, parametrlar va `@` belgisi hiylalarini fosh qilishni o‘rganasiz.

## Vazifa 1: Havola (URL) qaysi qismlardan iborat?

Internetdagi har bir sahifa, rasm yoki yuklab olinadigan hujjatning yagona manzili [[url]] (Uniform Resource Locator — havola) deb ataladi. Uzun havola bir qarashda murakkab ko‘rinadi, lekin aslida u har doim to‘rtta aniq qismdan iborat standart tartibda tuziladi.

Birinchi qism — [[protokol]] (`https://` yoki `http://`). U brauzer server bilan qanday qoida bo‘yicha va shifrlangan holda bog‘lanishini aytadi. Ikkinchi qism — [[domen]] (`kitob-dokon.example`). Bu eng muhim qism, chunki u serverning haqiqiy egasini ko‘rsatadi. Uchinchi qism — [[yol]] (`/kitoblar/fizika`). U o‘sha server ichidagi aniq sahifa yoki bo‘limni bildiradi. To‘rtinchi qism esa so‘roq belgisidan (`?`) keyingi [[parametr|parametrlar]] (`?chegirma=10&til=uz`), ya'ni sahifaga uzatiladigan qo‘shimcha qiymatlardir.

Yangi o‘rganuvchilar ko‘pincha havolaning faqat boshiga yoki oxiridagi tanish so‘zlarga qarashadi. Masalan, oxirida `/tolov` yoki `?do_kon=rasmiy` yozilganini ko‘rib sahifaga ishonib qo‘yishadi. Aslida yo‘l va parametr qismiga sayt egasi istagan so‘zini yozishi mumkin — ishonchli qism faqat va faqat **asl domen** hisoblanadi.

::diagram flow
- https:// (protokol)
- kitob-dokon.example (domen)
- /kitoblar/fizika (yo‘l)
- ?chegirma=10 (parametr)
::end

:::simpler
Havola xuddi to‘liq uy manziliga o‘xshaydi: boshida qaysi transportda borish (protokol), o‘rtasida qaysi uyga borish (domen), keyin qaysi xonani ochish (yo‘l) va oxirida qanday iltimos bilan kirish (parametr) yoziladi.
:::

:::question
prompt: "https://kitob-dokon.example/kitoblar/fizika havolasida https qismi nimani bildiradi?"
options:
  - Kitob faylining hajmini megabaytda
  - Aloqa protokolini
  - Do‘kondagi chegirma foizini
  - Serverdagi papka nomini
answer: Aloqa protokolini
explanation: Havolada fayl hajmi ham, chegirma foizi ham https so‘zi bilan berilmaydi, papka nomi esa domendan keyingi `/kitoblar/fizika` yo‘lida yoziladi. `https` qismi brauzer va server shifrlangan protokol orqali ulanishini bildiradi.
:::

## Vazifa 2: Asl domenni subdomendan ajratish

Sayt egasi o‘z asosiy domenining **chap tomoniga** nuqta bilan istalgancha [[subdomen]] qo‘shishi mumkin. Masalan, `kitob-dokon.example` egasi to‘lov bo‘limi uchun `tolov.kitob-dokon.example`, yordam bo‘limi uchun esa `yordam.kitob-dokon.example` manzilini ochadi. Bularning hammasi bitta egaga tegishli, chunki o‘ng tomondagi asosiy domen bir xil.

Hujumchilar aynan shu qoidani teskari ishlatib chalg‘itishadi. Ular o‘zlari uchun `soxta-aksiya.example` domenini ro‘yxatdan o‘tkazib, uning chap tomoniga tanish do‘kon nomini subdomen qilib qo‘yishadi: `kitob-dokon.example.soxta-aksiya.example`. Ko‘p foydalanuvchilar chapdan o‘ngga o‘qib, boshidagi `kitob-dokon.example` ni ko‘rgach, davomini o‘qimay bosib yuborishadi.

Asl domenni xatosiz topish qoidasi oddiy: `https://` dan keyin keladigan **birinchi yakka `/` belgisini** toping (agar `/` bo‘lmasa, manzil oxirini oling). O‘sha belgidan chapdagi **oxirgi ikki qism** (nuqta bilan ajratilgan) asl domendir. Faqat ikki qismli davlat yoki ta'lim zonalari (masalan, `maktab.edu.example` kabi tuzilmada) ishlatilganda oxirgi uch qismga qaraladi.

::compare
leftTitle: Haqiqiy do‘kon
rightTitle: Aldovchi havola
rows:
  - label: To‘liq manzil
    left: https://tolov.kitob-dokon.example/buyurtma
    right: https://kitob-dokon.example.soxta-aksiya.example/tolov
    diff: true
  - label: Subdomen (chap qism)
    left: tolov
    right: kitob-dokon.example
    diff: true
  - label: Asl domen (egasi)
    left: kitob-dokon.example
    right: soxta-aksiya.example
    diff: true
::end

:::simpler
Birinchi yakka `/` belgisini toping va undan chapga qarab oxirgi ikki so‘zni o‘qing. `kitob-dokon.example.soxta-aksiya.example` manzilida oxirgi ikki qism `soxta-aksiya.example` — demak sahifa o‘shalarniki.
:::

:::question
prompt: "https://maktab.example.yangi-sovga.example/kirish havolasini ochsangiz, aslida qaysi domenga kirasiz?"
options:
  - maktab.example rasmiy saytiga
  - kirish nomli ichki serverga
  - yangi-sovga.example domeniga
  - example.kirish domeniga
answer: yangi-sovga.example domeniga
explanation: "`maktab.example` bu yerda chap tomondagi subdomen xolos, `/kirish` esa sayt ichidagi sahifa yo‘lidir. Birinchi yakka `/` belgisidan oldingi oxirgi ikki qism — `yangi-sovga.example` — haqiqiy domendir."
:::

## Vazifa 3: Yo‘l va o‘xshash harflar tuzog‘i

Domendan keyingi `/` bilan boshlanadigan qism serverdagi sahifa yoki [[fayl]] manzilini ko‘rsatadi. Bu qism kompyuteringizdagi papkalar yo‘liga juda o‘xshaydi va har bir qadam saytning qaysi bo‘limiga kirayotganingizni bildiradi.

::scene path
path: /hisob/buyurtma/chek.pdf
notes:
  /: Saytning bosh sahifasi
  hisob: Shaxsiy kabinet bo‘limi
  buyurtma: Foydalanuvchi buyurtmalari ro‘yxati
  chek.pdf: Server ochib beradigan aniq fayl
::end

Aldovchilar faqat subdomen bilan cheklanmaydi. Ular ko‘pincha **o‘xshash harflar (typosquatting)** usulini qo‘llashadi: asl domendagi bitta harfni ko‘zga deyarli sezilmaydigan belgi bilan almashtirishadi. Masalan, `kitob-dokon.example` o‘rniga `kit0b-dokon.example` (`o` o‘rniga nol `0`), `maktab.example` o‘rniga `rnaktab.example` (`m` o‘rniga yonma-yon `r` va `n`) yoki kichik `l` o‘rniga katta `I` harfini qo‘yishadi.

Yana bir tuzoq — **qisqartirilgan havolalar** (masalan, `qisqa.example/a7k2`). Ular asl manzilni butunlay yashirib turadi, shuning uchun bosmaguningizcha qayerga borishingizni ko‘rmaysiz. Yangi o‘rganuvchilar qiziqib qisqa havolani bosib tekshirib ko‘rishadi. Himoya odati: noma'lum odamdan kelgan qisqa havolani bosmang, tanish saytga kirish uchun esa manzilni brauzerga o‘zingiz yozing yoki xatcho‘pdan (bookmark) oching.

:::simpler
Domenni shoshilmay harfma-harf o‘qing, chunki `kit0b` va `kitob` yoki `rn` va `m` tez qaralganda bir xil ko‘rinadi. Qisqartirilgan noma'lum havola esa yopiq eshik — ichida nima borligini bilmay turib ochmang.
:::

:::question
prompt: Noma'lum odam chatga qisqartirilgan havola yuborib, sovg‘a olish uchun kirishni so‘rasa nima qilasiz?
options:
  - Havolani bosmay, rasmiy saytga o‘zingiz alohida kirasiz
  - Havolani darhol ochib, parolni kiritib sinab ko‘rasiz
  - Havolani sinf guruhiga tarqatib, do‘stlardan tekshirishni so‘raysiz
  - Havolani ikki marta bosib, qaysi sayt chiqishini tekshirasiz
answer: Havolani bosmay, rasmiy saytga o‘zingiz alohida kirasiz
explanation: Noma'lum havolani bosish sizni zararli yoki fishing sahifaga olib borishi mumkin, parol kiritish hisobingizni o‘g‘irlatadi, guruhga tarqatish esa do‘stlaringizni ham xavfga qo‘yadi. Eng to‘g‘ri yo‘l — rasmiy sayt manzilini o‘zingiz yozib tekshirishdir.
:::

## Vazifa 4: Qulf belgisi hamma narsani kafolatlamaydi

Ko‘pchilik foydalanuvchilar orasida keng tarqalgan xato tushuncha bor: «Brauzer satrida `https://` va qulf belgisi tursa, demak bu sayt albatta halol va xavfsiz». Aslida bu mutlaqo noto‘g‘ri.

Qulf belgisi faqat bitta narsani bildiradi: sizning brauzeringiz va o‘sha [[server]] orasidagi aloqa [[https]] yordamida [[shifrlash|shifrlangan]]. Bugungi kunda istalgan odam, jumladan [[fishing]] saytini ochgan firibgar ham bir necha daqiqada bepul HTTPS sertifikati olib, o‘zining `soxta-aksiya.example` saytiga qulf belgisini yoqib qo‘ya oladi.

Bunday holda sizning parolingiz yo‘lda begona Wi-Fi tinglovchisidan himoyalangan bo‘ladi, lekin to‘g‘ridan-to‘g‘ri firibgarning serveriga yetib boradi. Shuning uchun qulf belgisi havola tekshiruvining birinchi emas, **oxirgi** qadami bo‘lishi kerak. Avval har doim asl domenni va harflarni tekshiring, shundan keyingina HTTPS borligiga qarang.

::steps
- title: 1. Asl domenni toping
  body: Birinchi yakka `/` belgisidan chapdagi oxirgi ikki qismni o‘qing va rasmiy tashkilotga tegishli ekanini tekshiring.
- title: 2. Harflarni sinchiklab tekshiring
  body: "`0` va `o`, `l` va `I`, `rn` va `m` kabi almashtirilgan harflar yo‘qligiga qarang."
- title: 3. HTTPS borligini ko‘ring
  body: Domen to‘g‘ri ekaniga ishonch hosil qilgach, aloqa `https://` orqali shifrlanganini tasdiqlang.
::end

:::simpler
Qulflangan quti ichida ham soxta buyum bo‘lishi mumkin. Qulf faqat yo‘lda hech kim qaramasligini ta'minlaydi, lekin qutini kimga yuborayotganingizni domen nomi belgilaydi.
:::

:::question
prompt: "Sayt manzili https:// bilan boshlansa, bu nimani kafolatlaydi?"
options:
  - Sayt egasi albatta rasmiy va halol tashkilot ekanini
  - Saytdagi barcha yuklab olinadigan fayllar butunlay zararsiz ekanini
  - Faqat brauzer va o‘sha server orasidagi aloqa yo‘lda shifrlanganini
  - Parolingizni har qanday fishing hujumidan to‘liq himoyalashini
answer: Faqat brauzer va o‘sha server orasidagi aloqa yo‘lda shifrlanganini
explanation: Soxta fishing saytlari ham osonlikcha `https://` yoqishi va zararli fayl tarqatishi mumkin. HTTPS faqat tarmoq yo‘lidagi shifrlashni kafolatlaydi, sayt egasining halolligini emas.
:::

## Vazifa 5: Parametrlar (?key=value) va qayta yo‘naltirish tuzog‘i

Havoladagi `?` belgisidan keyingi qism [[parametr|parametrlar]] deyiladi. Ular `kalit=qiymat` juftliklari ko‘rinishida yoziladi va bir nechta parametr `&` belgisi bilan ulanadi. Masalan, `https://kitob-dokon.example/qidiruv?fan=fizika&sinf=9` havolasi serverga «9-sinf fizika kitoblarini ko‘rsat» degan ma'lumot beradi.

Firibgarlar foydalanuvchini chalg‘itish uchun parametr ichiga ataylab rasmiy domen nomini yozib qo‘yishadi. Masalan: `https://tezkor-sovga.example/kirish?qaytish=https://kitob-dokon.example`. Ko‘zi faqat oxiridagi `kitob-dokon.example` ga tushgan odam o‘zini rasmiy do‘konda deb o‘ylaydi. Aslida esa brauzer sizni `tezkor-sovga.example` serveriga olib boradi — `?` dan keyingi hamma narsa faqat o‘sha begona serverga uzatiladigan matn xolos.

Yana bir xavfli holat — **ochiq qayta yo‘naltirish (open redirect)**. Agar ba'zi saytlarda `?next=` yoki `?redirect=` parametri tekshirilmasa, havola boshi rasmiy ko‘rinsa-da, sahifa ochilishi bilan sizni begona domenga o‘tkazib yuborishi mumkin. Shuning uchun biror havolani bosganingizdan keyin ham brauzer manzil satridagi yakuniy domenni qayta ko‘zdan kechirish juda foydali odatdir.

::compare
leftTitle: Oddiy xavfsiz parametr
rightTitle: Chalg‘ituvchi parametr
rows:
  - label: Havola namunasi
    left: https://kitob-dokon.example/qidiruv?fan=fizika
    right: https://tezkor-sovga.example/kirish?sayt=kitob-dokon.example
    diff: true
  - label: Asl domen qayerda
    left: kitob-dokon.example (rasmiy do‘kon)
    right: tezkor-sovga.example (begona sayt)
    diff: true
  - label: "? dan keyingi qism"
    left: Faqat qidiruv filtri
    right: Chalg‘itish uchun qo‘yilgan soxta nom
    diff: true
::end

:::simpler
`?` belgisidan keyin yozilgan narsalar konvert ichidagi qo‘shimcha qaydga o‘xshaydi. Xat qaysi uyga borishini konvert ichidagi qayd emas, eng tepasidagi asl domen hal qiladi.
:::

:::question
prompt: "`https://bepul-bonus.example/sahifa?rasmiy=maktab.example` havolasini ochsangiz, ma'lumotlaringiz qaysi serverga yuboriladi?"
options:
  - bepul-bonus.example serveriga
  - maktab.example serveriga
  - Ikkala serverga teng bo‘linib yuboriladi
  - Hech qaysi serverga yuborilmaydi
answer: bepul-bonus.example serveriga
explanation: "`?rasmiy=maktab.example` qismi shunchaki parametr bo‘lib, u sayt egasini belgilamaydi. Brauzer har doim `https://` dan keyin va birinchi yakka `/` dan oldin turgan asl domenga (`bepul-bonus.example`) ulanadi."
:::

## Vazifa 6: `@` belgisi hiylasi va QR kod ortidagi havolalar

URL standartida eski texnik qoida bor: `https://foydalanuvchi@server.example/sahifa` ko‘rinishida `@` belgisidan oldingi qism foydalanuvchi nomi, **`@` dan keyingi qism** esa haqiqiy server domeni sifatida talqin qilinadi. Firibgarlar bundan juda makkorona foydalanishadi: `https://kitob-dokon.example@aldov-sayt.example/tolov`.

Bunday havolani ko‘rgan odam boshida `https://kitob-dokon.example` turganiga ishonadi. Holbuki brauzer `@` belgisigacha bo‘lgan qismni shunchaki foydalanuvchi nomi deb tashlab ketadi va sizni to‘g‘ridan-to‘g‘ri `aldov-sayt.example` domeniga ulaydi. Zamonaviy brauzerlar ko‘pincha bu haqda ogohlantirish chiqaradi, ammo buni o‘zingiz oldindan ko‘ra bilishingiz kerak.

Shunga o‘xshash yana bir xavf — **QR kodlar**. Ko‘chada, e'lonlar taxtasida yoki chatdagi rasmda turgan QR kod aslida ichiga havola yashirilgan tasvirdir. Uni skaner qilganingizda telefon darhol ochib yuborishidan oldin ekranda ko‘rinadigan to‘liq URL manzilini tekshiring. Agar domen shubhali yoki qisqartirilgan bo‘lsa, sahifaga o‘tmang.

::diagram tree
id: url-hiylalari
title: Havolada eng ko‘p uchraydigan 4 hiyla
description: Firibgarlar tanish nomni ko‘rsatib, asl domenni yashirish uchun shu usullarni ishlatadi.
children:
  - id: subdomen-hiyla
    title: Soxta subdomen
    description: "kitob-dokon.example.aldov.example — chapda tanish nom, o‘ngda begona domen."
  - id: harf-hiyla
    title: O‘xshash harflar
    description: "kit0b-dokon.example — o harfi 0 raqamiga yoki m harfi rn ga almashtiriladi."
  - id: at-hiyla
    title: "@ belgisi tuzog‘i"
    description: "kitob-dokon.example@aldov.example — brauzer @ dan keyingi aldov.example ga kiradi."
  - id: qr-qisqa
    title: Qisqa havola va QR kod
    description: Asl domenni yashiradi; ochishdan oldin to‘liq manzilni ko‘rib tekshirish shart.
::end

:::simpler
URL ichida `@` belgisini ko‘rsangiz, undan chapdagi hamma narsani chalg‘itish deb biling — sizni baribir `@` dan o‘ngdagi domenga olib boradi. QR kodda ham avval chiqqan manzilni o‘qing, keyin bosing.
:::

:::question
prompt: "`https://maktab.example@tekshiruv-sovga.example/kirish` havolasida brauzer qaysi domenga ulanishga harakat qiladi?"
options:
  - maktab.example domeniga
  - kirish.example domeniga
  - tekshiruv-sovga.example domeniga
  - Bu elektron pochta manzili, brauzer uni ochmaydi
answer: tekshiruv-sovga.example domeniga
explanation: "`https://` bilan boshlangani uchun bu elektron pochta emas, veb-havoladir. URL qoidasiga ko‘ra `@` dan oldingi `maktab.example` foydalanuvchi nomi sifatida qaraladi, haqiqiy server esa `@` dan keyingi `tekshiruv-sovga.example` bo‘ladi."
:::

## Vazifa 7: Kichik ish: To‘rtta havoladan haqiqiysini ajrating

Maktabingizda «Yosh dasturchilar olimpiadasi» bo‘lib o‘tdi va uning rasmiy sayti `olimpiada.example` ekanini siz avvaldan bilasiz. Ertasi kuni chatda natijalarni ko‘rish uchun to‘rtta turli havola aylanib yuribdi. Keling, har birini o‘rgangan qoidalarimiz asosida tekshirib chiqamiz:

1-havola: `https://olimpiada.example.tez-natija.example/2026` — birinchi yakka `/` dan chapdagi oxirgi ikki qism `tez-natija.example`. Demak bu soxta subdomen tuzog‘i.

2-havola: `https://0limpiada.example/2026` — boshidagi harf `o` emas, `0` (nol) raqami. Bu o‘xshash harflar hiylasi.

3-havola: `https://olimpiada.example@sovga-markaz.example/kirish` — ichida `@` belgisi bor, brauzer sizni `sovga-markaz.example` ga olib boradi.

4-havola: `https://natija.olimpiada.example/2026?sinf=9` — protokol `https://`, birinchi yakka `/` dan chapdagi oxirgi ikki qism aynan `olimpiada.example` (`natija` esa uning rasmiy subdomeni), harflar to‘g‘ri va `@` belgisi yo‘q.

Ko‘rib turganingizdek, to‘rtta havolaning hammasida `https://` qulfi va «olimpiada» so‘zi bor, ammo faqat bittasi haqiqiy manzildir.

::compare
leftTitle: Havola
rightTitle: Tekshiruv natijasi
rows:
  - label: 1-havola (subdomen)
    left: olimpiada.example.tez-natija.example/2026
    right: Soxta — asl domen tez-natija.example
    diff: true
  - label: 2-havola (o‘xshash harf)
    left: 0limpiada.example/2026
    right: Soxta — "o" o‘rniga "0" raqami yozilgan
    diff: true
  - label: 3-havola (@ hiylasi)
    left: olimpiada.example@sovga-markaz.example/kirish
    right: Soxta — @ dan keyingi domen sovga-markaz.example
    diff: true
  - label: 4-havola (rasmiy)
    left: natija.olimpiada.example/2026?sinf=9
    right: To‘g‘ri — asl domen olimpiada.example
    diff: false
::end

:::simpler
Barcha havolalarda tanish so‘z va `https://` bo‘lishi mumkin. Har birida `@` yo‘qligini, birinchi `/` dan chapdagi oxirgi ikki qismni va harflarni tekshirsangiz, haqiqiysi darhol ajralib chiqadi.
:::

:::question
prompt: Rasmiy sayti `olimpiada.example` bo‘lgan tanlov natijalarini ko‘rish uchun yuqoridagi to‘rtta havoladan qaysi biri haqiqiy va xavfsiz?
options:
  - https://olimpiada.example.tez-natija.example/2026
  - https://0limpiada.example/2026
  - https://olimpiada.example@sovga-markaz.example/kirish
  - https://natija.olimpiada.example/2026?sinf=9
answer: https://natija.olimpiada.example/2026?sinf=9
explanation: Birinchi havolaning asl domeni `tez-natija.example`, ikkinchisida `o` o‘rniga `0` raqami bor, uchinchisida esa `@` dan keyin begona `sovga-markaz.example` turibdi. Faqat to‘rtinchi havolaning asl domeni `olimpiada.example` hisoblanadi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz istalgan [[url|havolani]] qo‘rqmasdan, xuddi xavfsizlik tahlilchisidek qismlarga ajratib o‘qiy olasiz. Havolaning ko‘rinishi qanchalik uzun va ishonarli bo‘lmasin, uning haqiqiy egasini faqat bitta joy — `https://` va birinchi yakka `/` (yoki `@` bo‘lsa undan keyingi qism) orasidagi **asl domen** belgilaydi.

Kundalik hayotda shoshilinch xabar, chegirma yoki sovg‘a va'dasi bilan kelgan havolalarga hech qachon darhol bosmang. Quyidagi 4 qadamni odat qilib olsangiz, [[fishing]] saytlarining aksariyatini bir necha soniyada fosh qilasiz:
- Avval havolada `@` belgisi yo‘qligiga qarang — agar bor bo‘lsa, brauzer `@` dan oldingi emas, undan o‘ngdagi domenga o‘tadi.
- Keyin birinchi yakka `/` belgisidan chapdagi oxirgi ikki qismni o‘qing (`olimpiada.example.tez-natija.example` da haqiqiy egasi `tez-natija.example`).
- Domen ichida o‘xshash harflar (`0` va `o`, `rn` va `m`, `1` va `l`) yo‘qligini tekshiring va faqat shundan so‘ng `https://` borligiga e'tibor bering.
- Qisqartirilgan havola yoki notanish QR kodga duch kelsangiz, ularni ochishdan oldin asl manzilini tekshiring yoki rasmiy saytga manzilni qo‘lda yozib kiring.

::steps
- title: 1. @ belgisi va qisqartmani tekshiring
  body: Havolada `@` belgisi bo‘lsa undan o‘ngdagi qismga qarang; noma'lum qisqa havola yoki shubhali QR kodni ochmang.
- title: 2. Asl domenni ajrating
  body: Birinchi yakka `/` dan chapdagi oxirgi ikki qismni (ikki qismli davlat yoki ta'lim zonalarida esa oxirgi uch qismni) o‘qing.
- title: 3. Harflarni sinchiklab solishtiring
  body: "`0`/`o`, `l`/`I`, `rn`/`m` kabi almashtirilgan belgilar va ortiqcha chiziqchalar yo‘qligini tekshiring."
- title: 4. Protokol va yakuniy manzilni tasdiqlang
  body: Domen to‘g‘ri ekaniga ishonch hosil qilgach `https://` borligiga qarang va sahifa ochilgach boshqa domenga o‘tib ketmaganini tekshiring.
::end

:::simpler
Havolani chapdan o‘ngga emas, birinchi yakka `/` belgisidan chapga qarab o‘qing — haqiqiy egasi doim o‘sha yerda yashirinadi.
:::

:::question
prompt: Quyidagi havolalardan qaysi biri chindan ham `bank-yordam.example` domeniga tegishli?
options:
  - https://bank-yordam.example.hisob-tekshir.example/kirish
  - https://hisob.bank-yordam.example/kirish
  - https://bank-y0rdam.example/kirish
  - https://hisob-tekshir.example/kirish?manzil=bank-yordam.example
answer: https://hisob.bank-yordam.example/kirish
explanation: Birinchisida asl domen `hisob-tekshir.example`, uchinchisida `o` o‘rniga `0` raqami ishlatilgan, to‘rtinchisida esa `bank-yordam.example` faqat `?` dan keyingi parametr ichida yozilgan. Faqat `https://hisob.bank-yordam.example/kirish` da asl domen `bank-yordam.example` dir.
:::
