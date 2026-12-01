---
id: fayl-turi
title: Fayl turi
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: forensika-asoslari
moduleTitle: Forensika asoslari
moduleOrder: 4
lessonOrder: 1
prerequisites:
  - fayl-nima
  - fayllarni-qidirish
hasTerminal: true
---

## Senariy

Informatika xonasidagi umumiy papkaga `rasm.pdf` nomli fayl tushib qoldi, lekin u PDF dasturida ochilmadi:

::scene chat
title: Informatika xonasi
subtitle: 12 a'zo
time: "11:20"
messages:
  - from: Jasur
    text: Bu rasm.pdf fayli negadir PDF o‘quvchida xato beryapti, buzilganmi?
  - from: Kamola
    text: Balki uning nomi .pdf bo‘lgani bilan ichi boshqa formatdadir?
  - from: Siz
    me: true
    text: Kengaytma har doim ham rost aytmaydi. Terminalda file va xxd bilan boshidagi baytlarni tekshiramiz.
::end

Fayl nomining oxiriga `.pdf` yoki `.jpg` deb yozib qo‘yish uning ichidagi baytlarni o‘zgartirmaydi. Hujumchilar zararli fayllarni niqoblash uchun, CTF mualliflari esa dalillarni yashirish uchun kengaytmalarni ataylab almashtirishadi. Bu darsda `file`, `xxd`, `hexdump` va `strings` yordamida faylning haqiqiy turini va yashirin matnlarini aniqlashni terminalda mashq qilasiz.

## Vazifa 1: Kengaytma aldaydi, file haqiqatni aytadi

[[forensika|Raqamli forensika]] mutaxassislari hech qachon faqat [[fayl]] [[kengaytma|kengaytmasiga]] qarab xulosa chiqarmaydi. Chunki kengaytma — shunchaki foydalanuvchi istagan paytda `mv` bilan o‘zgartira oladigan yorliqdir.

Haqiqiy formatni aniqlash uchun [[terminal|terminalda]] `file` buyrug‘i ishlatiladi. `file` fayl nomiga deyarli qaramaydi — u faylni ochib, uning eng boshidagi baytlarini o‘qiydi va formatlar lug‘ati bilan solishtirib aniq turini aytadi. Masalan, agar oddiy matnni `hisobot.pdf` nomi bilan saqlasak, PDF dasturi uni ocha olmay xato beradi, `file hisobot.pdf` esa bir soniyada `hisobot.pdf: ASCII text` deb haqiqatni fosh qiladi.

Yangi o‘rganuvchilar ko‘pincha shubhali faylning turini bilish uchun uni ikki marta bosib ochib ko‘rishga urinishadi — bu xavfli xato, chunki fayl yashirin dastur bo‘lishi mumkin. `file` buyrug‘i esa faylni **ishga tushirmaydi**, faqat xavfsiz o‘qib tekshiradi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "salom dunyo" > hisobot.pdf
    note: oddiy matnni .pdf nomi bilan saqladik
  - cmd: file hisobot.pdf
    out: "hisobot.pdf: ASCII text"
    note: file kengaytmaga emas, ichidagi matnga qaradi
::end

:::simpler
Quti ustiga «olma» deb yozib, ichiga kitob solish juda oson. `file` buyrug‘i yorliqqa emas, qutining ichiga qarab aslida nima borligini aytib beradi.
:::

:::terminal-task
instruction: Terminalda `echo "salom dunyo" > hisobot.pdf` bilan fayl yarating, so‘ng `file hisobot.pdf` buyrug‘ini bajaring.
matchCommand: ^file\s+['"]?hisobot\.pdf['"]?$
checkFile: ~/hisobot.pdf
:::

## Vazifa 2: Sehrli baytlar va xxd bilan tekshirish

`file` buyrug‘i fayl turini qanday qilib shunchalik aniq biladi? Har bir standart fayl formati eng boshidagi birinchi 2–8 baytda maxsus imzo — **[[sehrli-baytlar]] (magic bytes / file signature)** saqlaydi. Masalan, har bir haqiqiy PNG rasmi doimo `89 50 4e 47 0d 0a 1a 0a` baytlari bilan boshlanadi (`50 4e 47` ASCII da `PNG` harflarini beradi).

Fayl ichidagi xom baytlarni [[hex-korinish|hex ko‘rinishda]] (chapda manzil, o‘rtada 16 lik baytlar, o‘ngda o‘qiladigan ASCII matn) ko‘rish uchun `xxd` [[buyruq|buyrug‘i]] ishlatiladi. Ayniqsa `xxd -r -p` hex qatoridan haqiqiy baytlar yaratishga imkon beradi. Keling, PNG sehrli baytlarini `.pdf` nomi bilan saqlab, `file` va `xxd` uni qanday fosh qilishini ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo 89504e470d0a1a0a | xxd -r -p > rasm.pdf
    note: PNG boshlang‘ich baytlarini rasm.pdf fayliga yozdik
  - cmd: file rasm.pdf
    out: "rasm.pdf: PNG image data"
    note: nomi .pdf bo‘lsa ham, file uning PNG ekanini topdi
  - cmd: xxd rasm.pdf
    out: "00000000: 8950 4e47 0d0a 1a0a                      .PNG...."
    note: xxd fayl boshidagi 8950 4e47 imzosini ko‘rsatdi
::end

:::simpler
Sehrli baytlar — har bir faylning boshiga urilgan zavod muhri. `xxd` o‘sha muhr baytlarini ekranda ko‘rsatadi, `file` esa muhrni o‘qib format nomini aytadi.
:::

:::terminal-task
instruction: Avval `echo 89504e470d0a1a0a | xxd -r -p > rasm.pdf` buyrug‘ini bajaring, so‘ng `file rasm.pdf` bilan uning asl turini tekshiring.
matchCommand: ^file\s+['"]?rasm\.pdf['"]?$
checkFile: ~/rasm.pdf
:::

## Vazifa 3: Ikkilik fayl ichidan matn topish (`strings`)

Rasmlar, PDF hujjatlar, ZIP arxivlar va dasturlar [[ikkilik-fayl]] hisoblanadi. Agar ularni `cat` bilan ochsangiz, terminal ekrani tushunarsiz belgilar bilan to‘lib ketadi va ba'zan satr ko‘rinishi ham buziladi.

Ammo deyarli har bir ikkilik fayl ichida inson o‘qiy oladigan muhim matnlar yashiringan bo‘ladi: dastur yaratuvchisi qoldirgan izohlar, server havolalari, xato xabarlari yoki CTF bayroqlari. Faylni ishga tushirmasdan, uning ichidagi barcha o‘qiladigan ASCII matnlarni ajratib olish uchun `strings` buyrug‘i ishlatiladi. Standart holatda u kamida 4 ta ketma-ket bosiladigan belgidan iborat satrlarni chiqaradi (qisqa shovqinni kamaytirish uchun `-n 8` kabi uzunlik chegarasi berish mumkin).

Yangi o‘rganuvchilar ko‘pincha katta rasmda `strings` chiqargan yuzlab satr orasida adashib qolishadi — eng qulay usul uni `grep` bilan quvurlashdir: `strings namuna.bin | grep IZOH`.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo -e "%PDF-1.4\nIZOH=yashirin_satr" > namuna.bin
    note: PDF boshlanishi va matnli izohdan iborat fayl yaratdik
  - cmd: file namuna.bin
    out: "namuna.bin: PDF document"
    note: "%PDF- imzosi tufayli fayl PDF deb tanildi"
  - cmd: strings namuna.bin
    out: |-
      %PDF-1.4
      IZOH=yashirin_satr
    note: strings ichidagi barcha o‘qiladigan satrlarni chiqardi
::end

:::simpler
`strings` buyrug‘i ikkilik faylni ishga tushirmasdan turib, uning ichidan hamma o‘qiladigan so‘zlarni elakdan o‘tkazib chiqarib beradi.
:::

:::terminal-task
instruction: Avval `echo -e "%PDF-1.4\nIZOH=yashirin_satr" > namuna.bin` deb fayl yarating, so‘ng `strings namuna.bin` buyrug‘ini bajaring.
matchCommand: ^strings\s+(?:-n\s*\d+\s+)?['"]?namuna\.bin['"]?$
checkFile: ~/namuna.bin
:::

## Vazifa 4: Mashhur sehrli baytlarni solishtirish

Forensika tahlilchisi eng ko‘p uchraydigan fayl imzolarini ko‘rgan zahoti taniydi. PDF hujjati `%PDF-` (`25 50 44 46 2d`), PNG rasmi `89 50 4e 47` (`.PNG`), JPEG rasmi `ff d8 ff`, GIF rasmi esa `GIF87a` yoki `GIF89a` bilan boshlanadi.

Agar siz `xxd` bilan faylning birinchi satrini ko‘rib, o‘ng tomondagi ASCII ustunida `%PDF-` ni ko‘rsangiz, nomi `.jpg` bo‘lsa ham bu PDF hujjat ekanini bir soniyada bilasiz. Xuddi shunday, fayl nomi `.txt` bo‘lsa-yu, boshida `89 50 4e 47` tursa, u matn emas — PNG rasmdir. Yangi o‘rganuvchilar ko‘pincha faqat ASCII ustuniga qarab xulosa qilishadi, lekin JPEG (`ff d8 ff`) kabi formatlarning dastlabki baytlari o‘qiladigan harflarga mos kelmagani uchun o‘ng tomonda nuqtalar (`...`) chiqadi. Shu sababli har ikkala ustunni — chapdagi hex qiymatlarni ham, o‘ngdagi matn belgisini ham birgalikda tekshirish eng ishonchli odatdir.

::compare
leftTitle: PDF hujjat
rightTitle: PNG rasm
rows:
  - label: Boshidagi hex baytlar
    left: 25 50 44 46 2d
    right: 89 50 4e 47
    diff: true
  - label: ASCII ko‘rinishi
    left: "%PDF-"
    right: .PNG
    diff: true
  - label: file natijasi
    left: PDF document
    right: PNG image data
    diff: true
::end

:::simpler
Fayl nomini istagancha almashtirish mumkin, lekin boshidagi sehrli baytlar xuddi pasport kabi uning asl formatini doim to‘g‘ri ko‘rsatadi.
:::

:::question
prompt: "`file hujjat.pdf` buyrug‘i `PNG image data` deb javob bersa, bu nimani bildiradi?"
options:
  - Fayl aslida PNG rasm ekanini, faqat kengaytmasi `.pdf` deb qo‘yilganini
  - Fayl ichidagi barcha matnli qatorlar buzilib, butunlay o‘chib ketganini
  - Terminalda `file` buyrug‘i faqat rasm formatlarini tekshirish uchun ishlashini
  - Kompyuterda PDF hujjatlarni ochuvchi maxsus dastur o‘rnatilmaganini
answer: Fayl aslida PNG rasm ekanini, faqat kengaytmasi `.pdf` deb qo‘yilganini
explanation: "`file` buyrug‘i faylni o‘zgartirmaydi, barcha formatlarda ishlaydi va o‘rnatilgan PDF dasturiga bog‘liq emas. `PNG image data` natijasi fayl boshidagi sehrli baytlar PNG rasmiga tegishli ekanini ko‘rsatadi."
:::

## Vazifa 5: ZIP arxivlar va Linux dasturlari (ELF) imzolari

Rasm va PDF dan tashqari yana ikkita juda muhim sehrli bayt imzosini bilish zarur: **ZIP (`50 4b 03 04` — ASCII da `PK..`)** va **ELF (`7f 45 4c 46` — ASCII da `.ELF`)**.

Qiziq fakt: zamonaviy `.docx`, `.xlsx`, `.pptx` ofis hujjatlari hamda Android `.apk` ilovalari ichkarida aslida **ZIP arxiv** hisoblanadi va ularning hammasi `50 4b 03 04` (`PK`) baytlari bilan boshlanadi. Agar kimdir ZIP arxivni `.jpg` rasm deb niqoblasa, `file` uni darhol `Zip archive data` deb fosh qiladi.

`7f 45 4c 46` (`ELF executable`) esa Linuxda ishga tushadigan dastur faylining imzosidir (Windowsda `.exe` fayllari `4d 5a` — `MZ` bilan boshlanadi). Agar oddiy `rasm.txt` faylini tekshirganingizda `ELF executable` chiqsa, bu jiddiy xavf signali — oddiy matn fayli o‘rniga ishga tushuvchi dastur yashirilgan.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo 504b03040000 | xxd -r -p > arxiv.jpg
    note: ZIP imzosini .jpg nomi bilan saqladik
  - cmd: file arxiv.jpg
    out: "arxiv.jpg: Zip archive data"
    note: file uning aslida ZIP arxiv ekanini topdi
  - cmd: echo 7f454c460201 | xxd -r -p > rasm.txt
    note: Linux ELF dastur imzosini .txt qilib yozdik
  - cmd: file rasm.txt
    out: "rasm.txt: ELF executable"
    note: matn emas, ishga tushadigan dastur fosh bo‘ldi
::end

:::simpler
`PK` (`50 4b 03 04`) — bu ZIP arxiv (jumladan DOCX va APK). `.ELF` (`7f 45 4c 46`) yoki `MZ` (`4d 5a`) esa ishga tushadigan dastur — matn yoki rasm ichida buni ko‘rsangiz darhol hushyor bo‘ling.
:::

:::terminal-task
instruction: Terminalda `echo 504b03040000 | xxd -r -p > arxiv.jpg` yarating, so‘ng `file arxiv.jpg` buyrug‘i bilan uning aslida ZIP arxiv ekanini tekshiring.
matchCommand: ^file\s+['"]?arxiv\.jpg['"]?$
checkFile: ~/arxiv.jpg
:::

## Vazifa 6: Buzilgan sarlavha (corrupted header) va `hexdump -C`

Ba'zan CTF forensika masalalarida yoki buzilgan diskdan tiklangan fayllarda `file rasm.png` buyrug‘i `PNG image data` o‘rniga shunchaki `data` (noma'lum ma'lumot) deb javob beradi. Nega? Chunki faylning eng boshidagi 1–2 ta sehrli bayti buzilgan yoki ataylab o‘zgartirib qo‘yilgan bo‘ladi.

Masalan, haqiqiy PNG `89 50 4e 47 0d 0a 1a 0a` bilan boshlanishi kerak, lekin fayl boshida `00 00 4e 47 0d 0a 1a 0a` turibdi (`89 50` buzilgan, ammo `4e 47` — ya'ni `NG` va keyingi `IHDR` bo‘lagi joyida). `file` dasturi aniq imzoni topolmagani uchun taslim bo‘ladi va `data` deydi.

Aynan shunday paytda tahlilchi `xxd` yoki uning muqobili `hexdump -C` buyrug‘i bilan faylning birinchi 2–3 qatoriga o‘z ko‘zi bilan qaraydi. O‘ng ustundagi `..NG....IHDR` kabi qoldiq belgilarni ko‘rib, fayl aslida PNG ekanini va faqat boshidagi ikki bayt (`89 50`) buzilganini darhol anglaydi. Bu usul `buzuq-sarlavha` kabi amaliy masalalarda asosiy kalitdir.

::compare
leftTitle: Vosita
rightTitle: Qachon ishlatiladi
rows:
  - label: file fayl
    left: Sehrli baytlarni avtomatik tekshiradi
    right: Birinchi tezkor qadam; sarlavha butun bo‘lsa formatni darhol aytadi
    diff: false
  - label: xxd / hexdump -C
    left: Xom hex baytlar va ASCII ko‘rinishini beradi
    right: file "data" deganda buzilgan sarlavhani ko‘z bilan topish uchun
    diff: true
  - label: strings (-n)
    left: Ikkilik fayldagi o‘qiladigan matnlarni ajratadi
    right: Yashirin izoh, havola, muallif yoki bayroqni qidirish uchun
    diff: true
::end

:::simpler
Agar `file` buyrug‘i faylni tanimay `data` desa, `xxd` yoki `hexdump -C` bilan boshidagi baytlarga o‘zingiz qarang — ko‘pincha faqat bir-ikki bayt buzilgan bo‘ladi.
:::

:::question
prompt: Sizda `sirli.png` fayli bor, lekin u rasmlar dasturida ochilmayapti va `file sirli.png` buyrug‘i `data` deb javob berdi. Faylning aslida buzilgan sarlavhali PNG ekanini tekshirish uchun keyingi eng to‘g‘ri qadam qaysi?
options:
  - Fayl nomini `sirli.txt` qilib o‘zgartirish va matn muharririda ochish
  - Faylni xavfsizlik uchun darhol `rm` buyrug‘i bilan o‘chirib tashlash
  - "`xxd` yoki `hexdump -C` bilan boshidagi baytlarni ko‘z bilan tekshirish"
  - Faylni rasm dasturida bir necha marta qayta-qayta ochishga urinish
answer: "`xxd` yoki `hexdump -C` bilan boshidagi baytlarni ko‘z bilan tekshirish"
explanation: Nomni `.txt` qilish baytlarni ko‘rsatmaydi, `rm` dalilni yo‘qotadi, qayta-qayta ochish esa natija bermaydi. `xxd` yoki `hexdump -C` orqali birinchi satrlardagi hex baytlarni ko‘rish buzilgan PNG imzosini aniqlashga yordam beradi.
:::

## Vazifa 7: Kichik ish: Soxta `.jpg` faylining asl turini va yashirin izini fosh qilish

Tasavvur qiling, umumiy papkaga `sovga.jpg` degan shubhali fayl kelib tushdi, lekin rasm dasturi uni ochmayapti. Siz raqamli [[forensika]] tahlilchisi sifatida ikki qadamli tekshiruv o‘tkazasiz:

1. Avval faylni xavfsiz tekshirish uchun `file sovga.jpg` buyrug‘ini ishga tushirasiz — u fayl rasm emas, aslida `PDF document` (`%PDF-1.4` imzoli) ekanini fosh qiladi.
2. Keyin faylni PDF o‘quvchida ochib tavakkal qilish o‘rniga, `strings sovga.jpg | grep MUALLIF` quvuri bilan uning ichidagi yashirin qaydini (`MUALLIF=begona`) xavfsiz ajratib olasiz.

Nima uchun aynan shu tartib muhim? Agar `sovga.jpg` ichida zararli skript yoki buzilgan ma'lumot bo‘lganida, uni grafik dasturda ochish xavf tug‘dirishi mumkin edi. Terminalda `file` va `strings` esa faylni umuman ishga tushirmasdan, faqat uning baytlarini passiv o‘qiydi. Agar natijada boshqa shubhali havola yoki muallif izi chiqsa, uni darhol qayd etib, faylni ochmasdan xavfsizlik tekshiruviga topshirish mumkin. O‘ng tomondagi terminalda sinov faylini yaratib, ikkala tekshiruvni ketma-ket bajaring.

::steps
- title: 1. Namuna dalil faylini yarating
  body: "`echo -e \"%PDF-1.4\\nMUALLIF=begona\" > sovga.jpg` buyrug‘i bilan soxta `.jpg` faylini tayyorlang."
- title: 2. Asl formatni aniqlang
  body: "`file sovga.jpg` buyrug‘i uning JPEG rasm emas, PDF hujjat ekanini ko‘rsatadi."
- title: 3. Ichki matnni xavfsiz o‘qing
  body: "`strings sovga.jpg | grep MUALLIF` bilan fayl ichidagi yashirin yozuvni chiqarib oling."
::end

:::simpler
Shubhali faylni hech qachon darhol ochmang: avval `file` bilan asl turini biling, keyin `strings` va `grep` bilan ichidagi matnli izlarni xavfsiz tekshiring.
:::

:::terminal-task
instruction: Avval `echo -e "%PDF-1.4\nMUALLIF=begona" > sovga.jpg` yarating, so‘ng `file sovga.jpg` va `strings sovga.jpg | grep MUALLIF` buyruqlari bilan uni fosh qiling.
matchCommand: ^file\s+['"]?sovga\.jpg['"]?$
checkFile: ~/sovga.jpg
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz fayl nomining tashqi yorlig‘iga aldanmaysiz. [[forensika|Raqamli forensikada]] faylning haqiqiy turini uning kengaytmasi emas, boshidagi [[sehrli-baytlar]] belgilaydi.

Shubhali faylga duch kelganingizda uni ishga tushirmasdan, uchta xavfsiz terminal vositasini qo‘llang: `file` — avtomatik format aniqlash uchun; `xxd` yoki `hexdump -C` — boshidagi hex baytlar va buzilgan sarlavhalarni ko‘rish uchun; `strings` — ikkilik fayl ichidan yashirin matn va izohlarni topish uchun.

Tezkor amaliy eslatma:
- `file` natijasi kengaytmaga mos kelmasa (masalan, `.txt` ichida `ELF executable` yoki `.jpg` ichida `Zip archive data`), faylni ochmang va manbasini tekshiring.
- `file` javobi `data` chiqsa, darhol voz kechmang: `xxd fayl | head -n 3` orqali boshidagi bir-ikki bayt buzilganini ko‘rib, haqiqiy formatni aniqlashingiz mumkin.
- `strings` natijasi uzun bo‘lsa, uni `grep` bilan birlashtirib, faqat kerakli kalit so‘z yoki havolani ajratib oling.

Keyingi darsda esa surat va hujjatlar ichida yashiringan [[metamalumot|metama'lumotlarni]] (EXIF, GPS, muallif) tahlil qilishni o‘rganasiz.

::diagram tree
id: fayl-tahlil-xulosa
title: Fayl tahlilining 3 asosiy vositasi
description: Har qanday noma'lum yoki niqoblangan faylni ochmasdan oldin shu uch vosita bilan tekshiring.
children:
  - id: vosita-file
    title: file — Sehrli baytlarni tanish
    description: "PDF (%PDF-), PNG (89 50 4e 47), JPEG (ff d8 ff), ZIP (50 4b 03 04), ELF (7f 45 4c 46)."
  - id: vosita-xxd
    title: xxd / hexdump -C — Xom hex ko‘rinish
    description: Baytlarni o‘z ko‘zingiz bilan ko‘rish va buzilgan sarlavhalarni aniqlash.
  - id: vosita-strings
    title: strings — Yashirin matnlar
    description: Ikkilik faylni ishga tushirmasdan ichidagi barcha o‘qiladigan satrlarni ajratib olish.
::end

:::simpler
Kengaytma aldaydi, sehrli baytlar esa rost aytadi: `file` bilan turini toping, `xxd` bilan bosh baytlarini ko‘ring, `strings` bilan ichidagi so‘zlarni chiqaring.
:::

:::question
prompt: Umumiy papkadagi `darslik.txt` faylini `xxd darslik.txt | head -n 1` bilan tekshirganingizda birinchi to‘rtta bayt `7f45 4c46` (o‘ngda `.ELF`) ekani ko‘rindi. Bu fayl aslida nima?
options:
  - Oddiy o‘zbekcha matnli darslik fayli
  - Linux tizimidagi ELF dastur fayli
  - Siqilgan ZIP arxiv yoki ofis hujjati
  - PNG formatidagi rasm fayli
answer: Linux tizimidagi ELF dastur fayli
explanation: "`89 50 4e 47` PNG rasmi, `50 4b 03 04` ZIP arxiv, oddiy matnda esa `7f 45 4c 46` imzosi bo‘lmaydi. `7f 45 4c 46` (`.ELF`) — Linux ishga tushuvchi dastur faylining sehrli baytlaridir, demak u `.txt` nomiga niqoblangan dastur."
:::
