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

Fayl nomini `.pdf` deb o‘zgartirish uning ichidagi ma'lumotni PDF ga aylantirmaydi. Bu darsda faylning haqiqiy turini terminalda baytlarga qarab aniqlashni mashq qilasiz.

## Vazifa 1: Kengaytma aldaydi, file haqiqatni aytadi

[[forensika|Raqamli forensika]] mutaxassislari hech qachon faqat [[fayl]] [[kengaytma|kengaytmasiga]] ishonmaydi. Ular [[terminal|terminalda]] `file` buyrug‘i bilan fayl ichidagi baytlarni tekshiradi.

Oddiy matnli faylga `.pdf` deb nom qo‘ysak, `file` uni darhol `ASCII text` deb fosh qiladi:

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
Quti ustiga «olma» deb yozib ichiga kitob solish mumkin. `file` buyrug‘i yorliqqa emas, qutining ichiga qarab asl turini aytadi.
:::

:::terminal-task
instruction: Terminalda `echo "salom dunyo" > hisobot.pdf` bilan fayl yarating, so‘ng `file hisobot.pdf` buyrug‘ini bajaring.
matchCommand: ^file\s+['"]?hisobot\.pdf['"]?$
checkFile: ~/hisobot.pdf
:::

## Vazifa 2: Sehrli baytlar va xxd bilan tekshirish

Har bir fayl formati boshida [[sehrli-baytlar]] (magic bytes) deb ataladigan maxsus imzo turadi. Masalan, PNG rasmi har doim `89 50 4e 47` baytlari bilan boshlanadi.

Fayl baytlarini [[hex-korinish|hex ko‘rinishda]] ko‘rish uchun `xxd` [[buyruq|buyrug‘i]] ishlatiladi. PNG imzoli faylni `.pdf` nomi bilan saqlab tekshiramiz:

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
Sehrli baytlar fayl boshidagi zavod muhriga o‘xshaydi. `xxd` o‘sha baytlarni ko‘rsatadi, `file` esa ularni o‘qib format nomini aytadi.
:::

:::terminal-task
instruction: Avval `echo 89504e470d0a1a0a | xxd -r -p > rasm.pdf` buyrug‘ini bajaring, so‘ng `file rasm.pdf` bilan uning asl turini tekshiring.
matchCommand: ^file\s+['"]?rasm\.pdf['"]?$
checkFile: ~/rasm.pdf
:::

## Vazifa 3: Ikkilik fayl ichidan matn topish

Rasmlar, arxivlar va dasturlar [[ikkilik-fayl]] hisoblanadi. Ularni `cat` bilan ochsangiz, ekranda tushunarsiz belgilar chiqadi.

Bunday faylni ishga tushirmasdan ichidagi o‘qiladigan so‘zlarni ko‘rish uchun `strings` buyrug‘i ishlatiladi. U odatda kamida 4 ta harfdan iborat barcha matnlarni ajratib chiqaradi:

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
`strings` buyrug‘i ikkilik faylni ishga tushirmasdan turib, ichidagi hamma inson o‘qiy oladigan so‘zlarni chiqarib beradi.
:::

:::terminal-task
instruction: Avval `echo -e "%PDF-1.4\nIZOH=yashirin_satr" > namuna.bin` deb fayl yarating, so‘ng `strings namuna.bin` buyrug‘ini bajaring.
matchCommand: ^strings\s+(?:-n\s*\d+\s+)?['"]?namuna\.bin['"]?$
checkFile: ~/namuna.bin
:::

## Vazifa 4: Mashhur sehrli baytlarni solishtirish

Tahlilchilar eng ko‘p uchraydigan imzolarni tanib oladi. Masalan, PDF fayli `%PDF-` (`25 50 44 46 2d`), PNG esa `89 50 4e 47` bilan boshlanadi.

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
Fayl nomini istalgancha almashtirish mumkin, lekin boshidagi sehrli baytlar uning haqiqiy formatini darhol aytib beradi.
:::

:::question
prompt: file hujjat.pdf buyrug‘i PNG image data deb javob bersa, bu nimani bildiradi?
options:
  - Fayl ichidagi barcha harf va raqamlar butunlay o‘chib ketganini
  - Fayl aslida PNG rasm ekanini, faqat nomi o‘zgartirilganini
  - Terminalda file buyrug‘i faqat rasm fayllari uchungina ishlashini
answer: Fayl aslida PNG rasm ekanini, faqat nomi o‘zgartirilganini
explanation: file buyrug‘i faylni o‘zgartirmaydi va barcha formatlarda ishlaydi. PNG image data natijasi fayl boshidagi sehrli baytlar PNG rasmiga tegishli ekanini ko‘rsatadi.
:::
