---
id: fayl-nima
title: Fayl nima?
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: kompyuter-asoslari
moduleTitle: Kompyuter asoslari
moduleOrder: 1
lessonOrder: 1
prerequisites: []
hasTerminal: false
---

## Senariy

Kechqurun sinfingizning chat guruhida shunday voqea bo‘ldi:

::scene chat
title: 9-B sinf
subtitle: 28 a'zo
time: "21:40"
messages:
  - from: Noma'lum akkaunt
    text: Ertangi matematika imtihoni javoblari! Tezroq yuklab oling, ertalab o‘chiraman
    file: matematika_javoblar.pdf.exe
    size: 2,4 MB
  - from: Jasur
    text: Voy, rahmat! Hozir ochaman
  - from: Madina
    text: Menga ham kerak edi, yuklayapman...
  - from: Siz
    me: true
    text: To‘xtanglar! Nomning oxiriga qarang — .exe. Bu PDF emas, dastur. Ochmang!
    mark: .exe
::end

Notanish akkaunt `matematika_javoblar.pdf.exe` nomli faylni oddiy PDF daftar qilib ko‘rsatdi. Guruhdagilar shoshilib yuklab olmoqchi bo‘ldi, lekin siz nom oxiridagi `.exe` qismiga e'tibor berdingiz va sinfdoshlaringizni xavfdan saqlab qoldingiz. Bu darsda fayl, papka, yo‘l, fayl turlari, yashirin fayllar va kengaytma hiylalari qanday ishlashini ichkaridan o‘rganib, bunday aldovlarni mustaqil aniqlaydigan bo‘lasiz.

## Vazifa 1: Fayl va papka qanday ishlaydi?

Kompyuterda ko‘radigan har bir rasm, matnli insho, audio yozuv yoki o‘yin aslida bitta [[fayl]] hisoblanadi. Ichkarida fayl — bu xotira diskida nom bilan saqlanadigan baytlar (nol va birlardan iborat ma'lumotlar) ketma-ketligidir. Kompyuterning o‘zi matn bilan rasmni ko‘z bilan ajratmaydi; u faylning nomi, o‘lchami, yaratilgan vaqti va ichki baytlariga qarab ish tutadi.

Minglab fayl bitta joyda sochilib yotsa, ularni topish imkonsiz bo‘lib qolar edi. Shuning uchun operatsion tizim fayllarni [[papka|papkalar]] (Linuxda ko‘pincha [[katalog]] deb ataladi) ichiga tartiblab joylashtiradi. Papka ichida yana boshqa papkalar bo‘lishi mumkin — bu daraxtga o‘xshash tuzilma hosil qiladi.

Har bir faylning kompyuter ichida aniq manzili, ya'ni [[yol|yo‘li]] bo‘ladi. Masalan, `/home/ali/dars.txt` yozuvi eng yuqoridagi ildiz papkadan (`/`) boshlanib, `home`, so‘ng `ali` papkasidan o‘tib, `dars.txt` fayliga yetib borishni bildiradi. Yangi o‘rganuvchilar ko‘pincha faylni faqat «Ish stoli»da ko‘ringan belgicha deb o‘ylashadi. Aslida ish stoli ham oddiy bir papkadir (`/home/ali/Desktop`). Faylni ko‘chirish yoki o‘chirishdan oldin uning qaysi papkada turganini tekshirish muhim, chunki muhim darsliklarni tartibsiz saqlash ularni tasodifan yo‘qotishga olib keladi.

::scene path
path: /home/ali/dars.txt
notes:
  /: Ildiz papka. Kompyuterdagi hamma narsa shu yerdan boshlanadi
  home: Barcha foydalanuvchilarning uy papkalari shu yerda turadi
  ali: Ali ismli foydalanuvchining shaxsiy uy papkasi
  dars.txt: Biz qidirgan fayl. To‘liq yo‘l tayyor.
::end

::diagram flow
- Foydalanuvchi faylni tanlaydi
- Tizim uning yo‘lini topadi
- Fayl ichidagi baytlar o‘qiladi
- Kerakli dasturda ochiladi
::end

:::simpler
Fayl — bu kompyuter ichidagi bitta alohida hujjat yoki rasm. Papka esa shu hujjatlarni tartiblab solib qo‘yadigan quti. Yo‘l esa o‘sha quti qaysi javon va qaysi xonada turganini ko‘rsatadigan aniq manzil.
:::

:::question
prompt: Kompyuterda faylning aniq manzilini ko‘rsatuvchi yozuv (masalan, /home/ali/dars.txt) nima deb ataladi?
options:
  - Parol
  - Katalog
  - Yo‘l (Path)
  - Kengaytma
answer: Yo‘l (Path)
explanation: Parol hisobga kirish kaliti, katalog fayllar saqlanadigan papka, kengaytma esa fayl nomining oxirgi nuqtadan keyingi turi. Fayl qaysi papkalar ichida joylashganini ko‘rsatadigan to‘liq manzil "Yo‘l (Path)" deb ataladi.
:::

## Vazifa 2: Kengaytma va soxta fayllarni ajratish

Fayl nomining eng oxirgi nuqtasidan keyingi qismi [[kengaytma]] deyiladi. Masalan, `insho.docx` faylida kengaytma `.docx`, `rasm.png` faylida esa `.png` hisoblanadi. Operatsion tizim aynan shu oxirgi kengaytmaga qarab faylni qaysi dasturda ochishni tanlaydi: `.txt` faylini matn muharririda, `.pdf` faylini hujjat o‘quvchida, `.exe` yoki `.apk` faylini esa dastur sifatida ishga tushiradi.

Hujumchilar foydalanuvchini chalg‘itish uchun ko‘pincha **qo‘shaloq kengaytma** usulidan foydalanishadi. Masalan, ular [[zararli-dastur|zararli dasturga]] `vazifa.pdf.exe` deb nom qo‘yishadi. Inson ko‘zi chapdan o‘ngga o‘qib, `.pdf` qismini ko‘radi va buni oddiy darslik deb o‘ylaydi. Biroq operatsion tizim nomni har doim **eng oxirgi** nuqtadan boshlab tekshiradi. Uning uchun `.pdf` shunchaki oddiy nomning bir bo‘lagi, haqiqiy kengaytma esa `.exe` (ishga tushadigan dastur) bo‘ladi.

Yangi o‘rganuvchilar qiladigan eng katta xato — faylning piktogrammasiga (rasmchasiga) ishonishdir. Hujumchi `.exe` dasturiga PDF hujjatining qizil rasmini qo‘yib qo‘yishi juda oson. O‘zingizni himoya qilish uchun hech qachon piktogrammaga emas, fayl nomining eng oxirgi kengaytmasiga qarang. Chatdan yoki noma'lum saytdan kelgan `.exe`, `.bat`, `.scr`, `.vbs` yoki telefon uchun `.apk` kengaytmali fayllarni ochmang.

::scene file
name: vazifa.pdf.exe
looks: PDF hujjat
really: Ishga tushadigan dastur
note: Tizim nomni oxiridan o‘qiydi va faqat eng oxirgi nuqtadan keyingi qismga ishonadi.
::end

::compare
leftTitle: Haqiqiy hujjat
rightTitle: Xavfli soxta fayl
rows:
  - label: Fayl nomi
    left: vazifa.pdf
    right: vazifa.pdf.exe
    diff: true
  - label: Oxirgi kengaytma
    left: .pdf (o‘qiladigan hujjat)
    right: .exe (ishga tushadigan dastur)
    diff: true
  - label: Ishga tushganda
    left: Hujjat o‘quvchi dasturda ko‘rinadi
    right: Kompyuterda noma'lum kodni ishga tushirishi mumkin
    diff: true
::end

:::simpler
Fayl nomining eng oxirgi nuqtasidan keyingi harflarga qarang. Agar `.pdf.exe` yozilgan bo‘lsa, oxiri `.exe` — demak u kitob emas, kompyuterda ishlaydigan dastur. Bunday faylni hech qachon ochmang.
:::

:::question
prompt: '"imtihon.pdf.exe" fayli aslida qanday fayl?'
options:
  - Oddiy PDF hujjat
  - Ishga tushadigan dastur
  - Rasm yoki audio fayli
  - Siqilgan ZIP arxiv
answer: Ishga tushadigan dastur
explanation: Tizim fayl nomidagi birinchi nuqtani (.pdf) emas, faqat eng oxirgi nuqtadan keyingi kengaytmani (.exe) hisobga oladi. Bu hujjat, rasm yoki arxiv emas — foydalanuvchini chalg‘itish uchun ".pdf" qo‘shilgan dastur faylidir.
:::

## Vazifa 3: Matnli va ikkilik fayllar qanday farq qiladi?

Kompyuter xotirasidagi barcha fayllar baytlardan iborat bo‘lsa-da, ular mazmuniga ko‘ra ikkita katta guruhga bo‘linadi: **matnli fayllar** va [[ikkilik-fayl|ikkilik fayllar]]. Matnli fayl (`.txt`, `.csv`, `.html`, `.log`) ichidagi har bir bayt inson o‘qiy oladigan harf, raqam yoki tinish belgisini bildiradi. Masalan, `eslatma.txt` ichiga `Salom` deb yozsangiz, uni istalgan oddiy matn muharriri yoki [[terminal]] orqali to‘g‘ridan-to‘g‘ri o‘qiy olasiz.

[[ikkilik-fayl|Ikkilik fayllar]] (rasmlar `.png`/`.jpg`, videolar `.mp4`, arxivlar `.zip`, dasturlar `.exe`) esa faqat odam o‘qishi uchun emas, maxsus dastur yoki protsessor qayta ishlashi uchun tuzilgan baytlardan iborat. Agar `.png` rasmni yoki `.exe` dasturni oddiy matn muharririda ochsangiz, ekranda tushunarsiz belgilar chiqadi. Chunki u baytlar harflarni emas, piksellar rangini yoki protsessor buyruqlarini ifodalaydi.

Ko‘p yangi boshlovchilar «agar `rasm.png` nomini `rasm.txt` deb o‘zgartirsam, u matnga aylanadi» deb xato o‘ylashadi. Aslida fayl nomini o‘zgartirish uning ichidagi baytlarni zarracha o‘zgartirmaydi — xuddi olma solingan quti ustiga «daftar» deb yozib qo‘yish ichidagi olmani daftarga aylantirmaganidek. Xavfsizlikda ham shunday: zararli dasturning kengaytmasini o‘zgartirish uni zararsiz qilmaydi, lekin noma'lum faylni ikki marta bosib ishga tushirish o‘rniga uning haqiqiy turini tekshirish sizni himoya qiladi.

::compare
leftTitle: Matnli fayl (.txt, .log)
rightTitle: Ikkilik fayl (.png, .zip, .exe)
rows:
  - label: Ichki tuzilishi
    left: Inson o‘qiydigan harf va raqam baytlari
    right: Rang, ovoz, arxiv yoki mashina buyruqlari baytlari
    diff: true
  - label: Matn muharririda
    left: Tushunarli so‘zlar va qatorlar ko‘rinadi
    right: Tushunarsiz aralash belgilar chiqadi
    diff: true
  - label: Kengaytma o‘zgarsa
    left: Ichidagi matn baribir o‘zgarishsiz qoladi
    right: Ichidagi baytlar baribir ikkilik holatda qoladi
    diff: false
::end

:::simpler
Matnli fayl — bu oddiy o‘zbek tilida yozilgan xat, uni hamma ochib o‘qiy oladi. Ikkilik fayl esa faqat maxsus asbob (masalan, fotoapparat yoki protsessor) tushunadigan chizma yoki ko‘rsatma.
:::

:::question
prompt: Agar siz "dastur.exe" faylining nomini qo‘lda "dastur.txt" deb o‘zgartirsangiz, uning ichidagi baytlar bilan nima sodir bo‘ladi?
options:
  - Fayl ichidagi barcha baytlar avtomatik o‘qiladigan matnga aylanadi
  - Operatsion tizim fayl ichidagi zararli qismni o‘chirib tashlaydi
  - Faylning umumiy hajmi siqilib, ikki barobar kichrayib qoladi
  - Fayl ichidagi baytlar umuman o‘zgarmaydi, faqat nomi almashadi
answer: Fayl ichidagi baytlar umuman o‘zgarmaydi, faqat nomi almashadi
explanation: Faylni qayta nomlash na uning ichki baytlarini matnga aylantiradi, na hajmini kamaytiradi va na zararli kodni tozalaydi. Nom faqat tashqi yorliqdir, fayl mazmuni o‘zgarishsiz qoladi.
:::

## Vazifa 4: Mutlaq va nisbiy yo‘l: kompyuter faylni qanday topadi?

Kompyuterda bitta faylning manzilini ikki xil usulda aytish mumkin: **mutlaq yo‘l** va **nisbiy yo‘l**. Mutlaq [[yol]] har doim eng tepadan — Linuxda ildiz `/` belgisidan (Windowsda esa `C:\` diskidan) boshlanadi. Masalan, `/home/ali/maktab/fizika.pdf` manzili kompyuterning qaysi papkasida turganingizdan qat'i nazar aynan o‘sha faylni ko‘rsatadi.

Nisbiy yo‘l esa **hozir siz turgan papkadan** boshlab hisoblanadi. Agar siz hozir `/home/ali` papkasida turgan bo‘lsangiz, o‘sha faylga qisqacha `maktab/fizika.pdf` deb murojaat qilishingiz mumkin. Bir pog‘ona yuqoridagi papkaga chiqish uchun ikki nuqta (`..`), joriy papkani bildirish uchun esa bitta nuqta (`.`) ishlatiladi. Masalan, `/home/ali/maktab` ichida turib `../dars.txt` desangiz, tizim bir qadam tepaga (`/home/ali` ga) chiqib `dars.txt` faylini oladi.

Yangi o‘rganuvchilar ko‘pincha bitta xatoga yo‘l qo‘yishadi: joriy papkani tekshirmasdan nisbiy yo‘l bilan buyruq berishadi. Masalan, boshqa papkada turib `rm eslatma.txt` yozilsa, kerakli fayl topilmaydi yoki boshqa muhim fayl o‘chib ketishi mumkin. Yana bir keng tarqalgan xato — Linuxdagi `/` (oldinga qiya chiziq) o‘rniga Windowsdagi `\` belgisini yozish. Himoya odati: muhim fayllarni o‘chirish yoki ko‘chirishdan oldin qaysi papkada turganingizni doim aniq tekshiring.

::diagram tree
id: ildiz
title: / (Ildiz katalog)
description: Linux tizimidagi barcha papka va fayllar boshlanadigan eng yuqori nuqta.
children:
  - id: home
    title: home
    description: Barcha foydalanuvchilarning shaxsiy papkalari saqlanadigan katalog.
    children:
      - id: ali
        title: ali (Uy papkasi)
        description: Alining barcha hujjat va loyihalari turadigan asosiy joy (/home/ali).
        children:
          - id: maktab
            title: maktab/fizika.pdf
            description: Mutlaq yo‘li /home/ali/maktab/fizika.pdf, ali ichidan nisbiy yo‘li maktab/fizika.pdf.
          - id: dars
            title: dars.txt
            description: Ali papkasidagi oddiy matnli fayl (/home/ali/dars.txt).
  - id: tmp
    title: tmp
    description: Vaqtinchalik fayllar saqlanadigan umumiy katalog (/tmp).
::end

:::simpler
Mutlaq yo‘l — bu pochta konvertidagi to‘liq manzil (mamlakat, shahar, ko‘cha, uy). Nisbiy yo‘l esa «hozir turgan xonangdan chiqib chapdagi eshik» degan ko‘rsatma.
:::

:::question
prompt: Siz hozir /home/ali/maktab papkasida turibsiz. /home/ali/dars.txt fayliga nisbiy yo‘l bilan qanday murojaat qilasiz?
options:
  - /dars.txt
  - maktab/dars.txt
  - ../dars.txt
  - dars.txt
answer: ../dars.txt
explanation: /dars.txt ildiz papkadagi faylni bildiradi, maktab/dars.txt va dars.txt esa joriy papka ichidan qidiradi. Bir pog‘ona yuqoridagi /home/ali papkasiga chiqib faylni olish uchun ../dars.txt yoziladi.
:::

## Vazifa 5: Yashirin fayllar va tizim sozlamalari

Operatsion tizimda foydalanuvchi tasodifan o‘chirib yubormasligi uchun ba'zi sozlama fayllari ko‘zdan chetda saqlanadi. Linux va macOS tizimlarida nomi nuqta (`.`) bilan boshlanadigan har qanday fayl yoki papka [[yashirin-fayl]] hisoblanadi — masalan, `.bashrc`, `.profile` yoki `.env`. Windowsda esa fayl xossalarida maxsus «Yashirin» (Hidden) belgisi yoqiladi.

Yashirin fayllar odatda dastur sozlamalari, tarix yozuvlari yoki loyiha muhiti o‘zgaruvchilarini saqlaydi. Masalan, dasturchilar ko‘pincha loyiha sozlamalarini `.env` faylida saqlashadi. Oddiy papka oynasida bu fayllar ko‘rinmaydi, lekin maxsus sozlama yoqilsa yoki Linuxda `ls -a` buyrug‘i berilsa, ular bir soniyada ekranga chiqadi.

Bu yerda yangi boshlovchilar juda xavfli xato qilishadi: ular «fayl nomining boshiga nuqta qo‘ysam, uni hech kim topa olmaydi va parollarim xavfsiz bo‘ladi» deb o‘ylashadi. Aslida yashirin fayl **umuman himoya emas** — u [[shifrlash|shifrlanmagan]], shunchaki ko‘zdan pana qilingan xolos. Bundan tashqari, zararli dasturlar ham o‘z izini yashirish uchun ko‘pincha nuqta bilan boshlanadigan fayl yoki papka yaratadi. Shu sababli begona fleshka yoki shubhali arxivni tekshirganda yashirin fayllarni ham ko‘rsatish rejimini yoqib tekshirish foydali odatdir.

::steps
- title: 1. Yashirin fayl nima uchun kerak?
  body: Tizim va dasturlar o‘z sozlamalarini (masalan, `.bashrc`) foydalanuvchi ishlaydigan hujjatlar bilan aralashib ketmasligi uchun nuqta bilan nomlaydi.
- title: 2. Nega u sirni saqlamaydi?
  body: Istalgan odam yoki dastur bitta sozlama yoki `ls -a` buyrug‘i bilan barcha yashirin fayllarni ko‘rib, ochiq matnini o‘qiy oladi.
- title: 3. Qanday to‘g‘ri himoyalanish kerak?
  body: Maxfiy [[parol|parollarni]] yashirin matn faylida emas, maxsus [[parol-menejeri]] ichida shifrlangan holda saqlang.
::end

:::simpler
Yashirin fayl — bu daftarlarni gilam ostiga bekitib qo‘yishga o‘xshaydi. Xonaga kirgan odam darhol ko‘rmaydi, lekin gilamni ko‘targan zahoti hamma narsani topadi.
:::

:::question
prompt: Nima uchun parollarni `.parollar.txt` nomli yashirin faylda saqlash xavfsiz hisoblanmaydi?
options:
  - Nuqta bilan boshlangan fayllarni tizim ertasi kuni avtomatik o‘chirib tashlaydi
  - Yashirin belgi faylni shifrlamaydi, uni istalgan odam bir buyruq bilan o‘qiy oladi
  - Matnli `.txt` fayllarida parol yozish uchun uzunlik cheklovi mavjud bo‘ladi
  - Yashirin fayllar faqat kompyuter internetga ulangan vaqtda ochiq ko‘rinadi
answer: Yashirin belgi faylni shifrlamaydi, uni istalgan odam bir buyruq bilan o‘qiy oladi
explanation: Tizim nuqtali fayllarni o‘chirmaydi, `.txt` faylida bunday cheklov yo‘q va ular internetsiz ham ochiladi. Asosiy muammo — yashirin fayl shifrlanmagan, shuning uchun `ls -a` yoki yashirin fayllarni ko‘rsatish tugmasi bilan osongina topiladi.
:::

## Vazifa 6: Yashiringan kengaytmalar tuzog‘i va himoya sozlamasi

Nega 9-B sinf guruhidagi Jasur va Madina `matematika_javoblar.pdf.exe` faylini oddiy PDF deb o‘ylashdi? Buning sababi faqat shoshilish emas. Ko‘pchilik uy kompyuterlarida (ayniqsa Windows tizimida) **«Ma'lum fayl turlarining kengaytmalarini yashirish»** degan sozlama boshidan yoqilgan bo‘ladi.

Bu sozlama yoqilgan paytda tizim eng oxirgi kengaytmani (`.exe` ni) ekranda ko‘rsatmaydi. Natijada `hisobot.docx.exe` nomli zararli dastur papka ichida xuddi `hisobot.docx` deb ko‘rinadi. Agar hujumchi unga Word hujjatining ko‘k piktogrammasini ham qo‘yib qo‘ysa, oddiy foydalanuvchi tuzoqni umuman sezmay qolishi mumkin.

Xuddi shunday hiyla `.scr` (ekran pardasi, lekin aslida `.exe` kabi ishga tushadigan dastur) yoki `.lnk` (yorliq fayli, yashirin buyruq ishga tushirishi mumkin) kengaytmalari bilan ham qilinadi. Himoyalanishning eng samarali usuli — operatsion tizimda fayl kengaytmalarini har doim to‘liq ko‘rsatishni yoqib qo‘yish va shubhali fayllarni yuklab olingan zahoti ochmasdan avval uchta mezonga ko‘ra tekshirishdir: kim yubordi, kengaytmasi nima va haqiqatan ham shu faylni kutayotgan edingizmi?

::scene file
name: hisobot.docx.scr
looks: Word hujjati
really: Ishga tushadigan dastur
note: Kengaytmalar yashirilgan kompyuterda bu fayl oddiy "hisobot.docx" bo‘lib ko‘rinadi.
::end

::steps
- title: 1. Kengaytmalarni ko‘rinadigan qiling
  body: Fayl boshqaruvchisi (Explorer) sozlamalarida «Fayl kengaytmalari» bandini yoqing — shunda `.exe` yoki `.scr` hech qachon yashirinmaydi.
- title: 2. Manba va yuboruvchini tekshiring
  body: Noma'lum raqamdan, tasodifiy chatdan yoki «tezkor imtihon javoblari» kabi va'dalar bilan kelgan faylga ishonmang.
- title: 3. Oxirgi nuqtadan keyingi qismni o‘qing
  body: Hujjat kutayotgan bo‘lsangiz, fayl `.pdf` yoki `.docx` bilan tugashi kerak — `.exe`, `.bat`, `.scr` yoki `.apk` emas.
::end

:::simpler
Kengaytmalarni yashirib qo‘yish xuddi dorilarning yorlig‘ini yulib tashlashga o‘xshaydi. Sozlamadan kengaytmalarni ko‘rinadigan qilsangiz, har bir faylning asl turi darhol ko‘zga tashlanadi.
:::

:::question
prompt: Windows kompyuterida «Ma'lum fayl turlarining kengaytmalarini yashirish» sozlamasi yoqilgan bo‘lsa, `royxat.pdf.exe` fayli ekranda qanday ko‘rinadi?
options:
  - royxat.pdf
  - royxat.exe
  - .pdf.exe
  - Fayl umuman ko‘rinmaydi
answer: royxat.pdf
explanation: Tizim faqat eng oxirgi ma'lum kengaytmani (.exe) yashiradi, oldingi `.pdf` qismi esa oddiy nom sifatida ekranda qoladi. Shuning uchun foydalanuvchi uni oddiy PDF hujjat deb o‘ylab tuzoqqa tushishi mumkin.
:::

## Vazifa 7: Kichik ish: Tanlov fleshkasidagi papkani tekshirish

Tasavvur qiling, maktabingizda informatika tanlovi bo‘ldi va sizga natijalarni olish uchun umumiy fleshka berishdi. Siz kengaytmalarni va yashirin fayllarni ko‘rsatish rejimini yoqib, `/media/usb/tanlov` papkasini ochdingiz. Ichida to‘rtta fayl bor:

Birinchisi — `natijalar.txt` (hajmi 2 KB, oddiy matnli ro‘yxat). Ikkinchisi — `sertifikatlar.pdf.exe` (hajmi 1,8 MB, PDF rasmchasi bor, lekin oxiri `.exe`). Uchinchisi — `.admin_parol.txt` (nuqta bilan boshlangan yashirin matn fayli). To‘rtinchisi — `sahna_rasmi.png` (hajmi 3,2 MB, oddiy PNG rasm).

Keling, barcha dalillarni jadvalda jamlab tahlil qilaylik. Bu vaziyatda siz bir vaqtning o‘zida ikkita xavfsizlik muammosini ko‘ryapsiz: birinchisi — PDF qilib niqoblangan ishga tushuvchi dastur (`sertifikatlar.pdf.exe`), ikkinchisi esa yashirin fayl deb qoldirilgan ochiq matnli parol fayli (`.admin_parol.txt`). Yangi o‘rganuvchilar ko‘pincha qiziqib `sertifikatlar.pdf.exe` faylini ikki marta bosib tekshirib ko‘rmoqchi bo‘lishadi — bu eng xavfli xatodir. To‘g‘ri yo‘l: zararli ko‘ringan `.exe` faylni umuman ochmaslik, o‘qituvchini xabardor qilish va yashirin parol fayli fleshkada qolib ketganini ham aytib, uni xavfsiz o‘chirishni so‘rashdir.

::compare
leftTitle: Fleshkadagi fayl
rightTitle: Tahlil va qaror
rows:
  - label: natijalar.txt (2 KB)
    left: Oddiy matnli fayl, bitta kengaytma
    right: Xavfsiz, matn muharririda ko‘rish mumkin
    diff: false
  - label: sertifikatlar.pdf.exe
    left: Qo‘shaloq kengaytma, oxiri .exe dastur
    right: Xavfli — ochmang, ustozga xabar bering
    diff: true
  - label: .admin_parol.txt
    left: Yashirin matn fayli (shifrlanmagan)
    right: Maxfiylik xatosi — begonalar ko‘ra oladi
    diff: true
  - label: sahna_rasmi.png
    left: Ikkilik rasm fayli, bitta kengaytma
    right: Oddiy surat fayli
    diff: false
::end

:::simpler
Begona fleshkani ochganda avval hamma faylning to‘liq nomiga va yashirin fayllarga qarang. Oxiri `.exe` bo‘lgan soxta hujjatni ochmang, ochiq qolgan parol faylini esa egasiga aytib tozalating.
:::

:::question
prompt: Yuqoridagi tanlov fleshkasida eng tezkor xavf tug‘diradigan fayl qaysi va unga nisbatan qanday qaror to‘g‘ri?
options:
  - sahna_rasmi.png — hajmi 3,2 MB bo‘lgani uchun darhol virus deb o‘chirish kerak
  - natijalar.txt — matn fayli bo‘lgani uchun kompyuterni buzishi mumkin
  - sertifikatlar.pdf.exe — uni ochmasdan, informatika ustoziga xabar berish kerak
  - sertifikatlar.pdf.exe — nomidan .exe qismini o‘chirib, bemalol PDF sifatida ochish kerak
answer: sertifikatlar.pdf.exe — uni ochmasdan, informatika ustoziga xabar berish kerak
explanation: Rasmning 3,2 MB bo‘lishi normal holat, oddiy `.txt` fayl ham dastur sifatida ishga tushmaydi. `.exe` qismini o‘chirish esa ichidagi zararli kodni PDF ga aylantirmaydi. To‘g‘ri qaror — qo‘shaloq kengaytmali dasturni ochmaslik va mas'ul ustozni ogohlantirishdir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda kompyuterdagi har bir narsa aslida [[fayl]] va [[papka]] tizimida yashashini ko‘rdingiz. Endi siz faylning to‘liq manzilini ([[yol|mutlaq va nisbiy yo‘lni]]) o‘qiy olasiz, matnli va [[ikkilik-fayl|ikkilik fayllar]] farqini tushunasiz hamda [[yashirin-fayl|yashirin fayllar]] sirni himoya qilmasligini bilasiz.

Eng muhim amaliy ko‘nikma — fayl [[kengaytma|kengaytmasini]] to‘g‘ri o‘qishdir. Operatsion tizim doimo eng oxirgi nuqtadan keyingi qismga ishonadi. Shu bois begona manbadan kelgan har qanday faylni ochishdan oldin to‘liq nomini tekshirish sizni ko‘plab [[zararli-dastur|zararli dasturlardan]] himoya qiladi.

Kundalik tekshiruv ro‘yxati:
- Kompyuteringizda fayl kengaytmalarini ko‘rsatish sozlamasini yoqib qo‘ying — shunda `vazifa.pdf.exe` kabi qo‘shaloq nomlar darhol ko‘rinadi.
- Notanish chat yoki fleshkadan kelgan faylni ikki marta bosishdan oldin oxirgi nuqtadan keyingi qismga (`.pdf`, `.docx`mi yoki `.exe`, `.scr`, `.apk`mi) qarang.
- Shaxsiy parol yoki muhim qaydlarni shunchaki nuqta bilan boshlanadigan yashirin faylda saqlamang, chunki uni `ls -a` yoki yashirin fayllarni ko‘rsatish sozlamasi bir soniyada ochib beradi.

Keyingi darsda shu fayl va papkalarni sichqonchasiz, to‘g‘ridan-to‘g‘ri [[terminal]] orqali boshqarishni boshlaysiz.

::steps
- title: 1. Yo‘lni aniq biling
  body: Mutlaq yo‘l `/` dan boshlanadi, nisbiy yo‘l esa hozir turgan katalogingizdan hisoblanadi (`..` — bir pog‘ona yuqori).
- title: 2. Kengaytmani oxiridan o‘qing
  body: Tizimda kengaytmalarni ko‘rsatishni yoqing; `.pdf.exe` yoki `.jpg.scr` kabi qo‘shaloq nomlarni hech qachon ochmang.
- title: 3. Nom ichki mazmunni o‘zgartirmaydi
  body: Faylni qayta nomlash ikkilik dasturni matnga aylantirmaydi, yashirin nuqta esa maxfiy faylni shifrlamaydi.
::end

:::simpler
Fayl xavfsizligining oltin qoidasi: kengaytmalarni ko‘rinadigan qiling, fayl nomini eng oxirgi nuqtasidan o‘qing va noma'lum manbadan kelgan dastur fayllarini ochmang.
:::

:::question
prompt: Quyidagi fikrlardan qaysi biri fayllar va kengaytmalar haqida TO‘G‘RI?
options:
  - Fayl nomining boshiga nuqta qo‘yilsa, uning ichki baytlari avtomatik shifrlanadi
  - PDF piktogrammasiga ega bo‘lgan har qanday fayl albatta zararsiz hujjat hisoblanadi
  - Nisbiy yo‘l har doim kompyuterning `/` ildiz papkasidan boshlab yoziladi
  - Tizim oxirgi kengaytmaga qaraydi, lekin nomni o‘zgartirish fayl baytlarini o‘zgartirmaydi
answer: Tizim oxirgi kengaytmaga qaraydi, lekin nomni o‘zgartirish fayl baytlarini o‘zgartirmaydi
explanation: Nuqta bilan boshlangan fayl shifrlanmaydi (faqat ko‘zdan yashiriladi), piktogrammani hujumchi soxtalashtirishi mumkin, `/` dan boshlanadigan yo‘l esa nisbiy emas, mutlaq yo‘ldir. Haqiqat shuki, tizim eng oxirgi kengaytmaga tayanadi, ammo faylni qayta nomlash uning ichki baytlarini o‘zgartirmaydi.
:::
