---
id: fayllarni-qidirish
title: Fayllarni qidirish
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: linux-asoslari
moduleTitle: Linux asoslari
moduleOrder: 3
lessonOrder: 1
prerequisites:
  - terminal-bilan-tanishuv
  - log-oqish
hasTerminal: true
---

## Senariy

Maktab serveri arxivida bir nechta ichma-ich papkalar bor va ular orasidan muhim xato jurnalini tez topish kerak bo‘ldi:

::scene path
path: /home/ali/arxiv/kun2/xato.log
notes:
  /: Ildiz papka
  home: Foydalanuvchilar katalogi
  ali: Uy papkangiz
  arxiv: Kunlik arxivlar saqlanadigan papka
  kun2: Ikkinchi kun papkasi
  xato.log: Qidirilayotgan jurnal fayli
::end

O‘nlab ichma-ich papkani birma-bir `cd` bilan ochib `ls` yozib chiqish ko‘p vaqt oladi va muhim faylni o‘tkazib yuborish xavfini oshiradi. Bu darsda `ls -a`, `find` (`-name`, `-iname`, `-type`) va `grep -r` (`-i`, `-n`) yordamida chuqur kataloglar ichidan istalgan fayl va matnni bir soniyada topishni terminalda amalda mashq qilasiz.

## Vazifa 1: Yashirin fayllarni ko‘rish

Linux tizimida nomi nuqta (`.`) bilan boshlanadigan har qanday fayl yoki katalog [[yashirin-fayl]] hisoblanadi — masalan, `.bashrc`, `.env` yoki `.sir`. Oddiy `ls` buyrug‘ini berganingizda terminal ekranini ortiqcha sozlama fayllari bilan to‘ldirmaslik uchun ular ko‘rsatilmaydi.

Barcha fayllarni — ham oddiy, ham nuqta bilan boshlangan yashirin fayllarni — ko‘rish uchun `-a` (`all` — hammasi) bayrog‘i qo‘shiladi: `ls -a`. Ekranda har doim ikkita maxsus yozuv ham chiqadi: bitta nuqta `.` (hozirgi papkaning o‘zi) va ikki nuqta `..` (bir pog‘ona yuqoridagi ota papka).

Kiberxavfsizlikda `ls -a` odati nihoyatda muhim: hujumchilar va CTF masalalari mualliflari skriptlar, sozlama fayllari yoki bayroqlarni ko‘pincha `.sir` kabi nuqtali nom ostida qoldirishadi. Yangi o‘rganuvchilar oddiy `ls` yozib «bu papka bo‘sh ekan» deb o‘tib ketishadi. Har doim shubhali papkada `ls -a` ni ishlatishni odat qiling. [[terminal|Terminalda]] farqni ko‘ring:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: touch oddiy.txt .sir
    note: bitta oddiy va bitta yashirin fayl yaratildi
  - cmd: ls
    out: challenges  oddiy.txt
    note: oddiy ls da .sir fayli ko‘rinmadi
  - cmd: ls -a
    out: .  ..  .sir  challenges  oddiy.txt
    note: -a bayrog‘i yashirin faylni ham ko‘rsatdi
::end

:::simpler
Linuxda nuqta bilan boshlangan fayllar ko‘zdan pana turadi. `ls -a` buyrug‘i papkadagi hamma narsani — jumladan yashirin fayllarni ham — darhol yuzaga chiqaradi.
:::

:::terminal-task
instruction: Terminalda `touch .sir` bilan yashirin fayl yarating, so‘ng `ls -a` buyrug‘i bilan uni ko‘ring.
matchCommand: ^ls\s+-(?:[al]*a[al]*)$
checkFile: ~/.sir
:::

## Vazifa 2: Ichma-ich papkalardan find bilan qidirish

Agar kerakli fayl o‘nlab pastki [[katalog|kataloglardan]] birining ichida yotgan bo‘lsa, `ls` bilan birma-bir kirib chiqish o‘rniga `find` [[buyruq|buyrug‘idan]] foydalaniladi. `find` ko‘rsatilgan boshlang‘ich papkadan boshlab barcha ichki papkalarni [[rekursiv]] tarzda (eng tubigacha) aylanib chiqadi.

`find` ga uchta narsa aytiladi: **qayerdan qidirish** (masalan, `arxiv` yoki hozirgi papka uchun `.`), **qaysi mezon** (`-name`) va **[[qidiruv-shabloni]]** (masalan, `"*.log"`). Yulduzcha (`*`) istalgan uzunlikdagi belgilar o‘rnini bosadi, so‘roq belgisi (`?`) esa bitta belgi o‘rnini bosadi. Demak `find arxiv -name "*.log"` buyrug‘i `arxiv` ichidagi barcha `.log` bilan tugaydigan fayllarning to‘liq yo‘lini topib beradi.

Yangi o‘rganuvchilar bu yerda bitta texnik xatoga yo‘l qo‘yishadi: `"*.log"` shablonini qo‘shtirnoqqa olmay yozishadi. Qo‘shtirnoq qo‘yish juda muhim, aks holda shell `*` belgisini `find` ga yetib bormasidan oldin joriy papkada kengaytirib yuborishi mumkin.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: mkdir -p arxiv/kun1 arxiv/kun2
    note: ichma-ich ikkita papka yaratildi
  - cmd: touch arxiv/kun1/dars.txt arxiv/kun2/xato.log
    note: turli papkalarga fayllar qo‘yildi
  - cmd: find arxiv -name "*.log"
    out: arxiv/kun2/xato.log
    note: find kerakli log faylining to‘liq yo‘lini topdi
::end

:::simpler
`find` buyrug‘i barcha qutilar va kichik qutichalarni birma-bir ochib qaraydigan yordamchiga o‘xshaydi. `find arxiv -name "*.log"` desangiz, barcha `.log` fayllarni manzili bilan topib keladi.
:::

:::terminal-task
instruction: Avval `mkdir -p arxiv/kun2 && touch arxiv/kun2/xato.log` bilan fayl yarating, so‘ng `find arxiv -name "*.log"` buyrug‘ini bajaring.
matchCommand: ^find\s+\S+\s+-i?name\s+['"]?\*\.log['"]?$
checkFile: ~/arxiv/kun2/xato.log
:::

## Vazifa 3: Barcha fayllar ichida matn qidirish (`grep -r`)

Ba'zan siz faylning nomini umuman bilmaysiz — masalan, loyiha ichida 40 ta fayl bor va ularning qaysidir birida `OGOH` yoki `parol=` degan yozuv qolib ketgan. Bunday paytda `find` emas, `grep -r` (`recursive` — [[rekursiv]] qidiruv) ishlatiladi.

`grep -r OGOH arxiv` buyrug‘i `arxiv` papkasidagi barcha pastki kataloglarga kirib, har bir [[fayl|faylning]] ichki matnini o‘qib chiqadi. Qaysi faylda `OGOH` so‘zi uchrasa, ekranga `fayl_yoli:mos_qator` ko‘rinishida natija chiqaradi: `arxiv/kun2/xato.log:OGOH kirish`.

Bu buyruq kiberxavfsizlik auditida juda qimmatli: dasturchilar kodni internetga chiqarishdan oldin `grep -r` bilan loyiha ichida tasodifan qolib ketgan parol, API kalit yoki shaxsiy manzillarni qidirib tozalashadi. Yangi boshlovchilar ko‘pincha papka nomini berib `-r` bayrog‘ini unutishadi (`grep OGOH arxiv`) — shunda terminal `Is a directory` xatosini qaytaradi, chunki oddiy `grep` papka ichini emas, faqat bitta faylni o‘qiydi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "OGOH kirish" > arxiv/kun2/xato.log
    note: log fayliga sinov yozuvini kiritdik
  - cmd: grep -r OGOH arxiv
    out: arxiv/kun2/xato.log:OGOH kirish
    note: grep qaysi faylda va qaysi qatorda topilganini chiqardi
::end

:::simpler
Faylning nomini eslasangiz `find` yozing. Fayl ichidagi biror so‘zni barcha papkalardan qidirmoqchi bo‘lsangiz `grep -r` yozing.
:::

:::terminal-task
instruction: Avval `echo "OGOH kirish" > arxiv/kun2/xato.log` deb yozing, keyin `grep -r OGOH arxiv` buyrug‘i bilan uni toping.
matchCommand: ^grep\s+(?:-[rRincv]*[rR][rRincv]*\s+)+['"]?[Oo][Gg][Oo][Hh]['"]?\s+['"]?(?:arxiv|\.)['"]?$
:::

## Vazifa 4: find va grep -r farqi

Yangi o‘rganuvchilar ko‘pincha `find` va `grep -r` buyruqlarini adashtirib yuborishadi, chunki ikkalasi ham butun katalog daraxtini chuqur aylanib chiqadi. Ammo ular mutlaqo ikki xil narsani qidiradi: `find` **fayl nomi va turini**, `grep -r` esa **fayllarning ichki matnini** izlaydi.

Masalan, agar `hisobot.txt` fayli ichida `XATO` so‘zi yozilgan bo‘lsa, `find . -name XATO` uni topa olmaydi, chunki faylning nomi `XATO` emas. Aksincha, `xato.log` nomli bo‘sh fayl bor bo‘lsa, `grep -r xato .` uni topa olmaydi, chunki fayl ichida hech qanday matn yo‘q. Shuning uchun avval o‘zingizga bitta savol bering: «Men qidirayotgan narsa faylning **nomida**mi (`find`) yoki faylning **ichidagi qatorda**mi (`grep -r`)?» Ikkalasining farqini aniq bilish sizga har qanday tizimda kerakli dalilni soniyalar ichida topish imkonini beradi.

::compare
leftTitle: find -name
rightTitle: grep -r
rows:
  - label: Nimani izlaydi
    left: Fayl yoki papka nomini (va turini)
    right: Fayl ichidagi matn qatorlarini
    diff: true
  - label: Misol buyruq
    left: find arxiv -name "*.log"
    right: grep -r OGOH arxiv
    diff: true
  - label: Natija ko‘rinishi
    left: Mos fayllarning yo‘llari ro‘yxati
    right: "Fayl yo‘li: mos kelgan matn qatori"
    diff: true
::end

:::simpler
Kitob javonida muqova nomiga qarab kitob qidirish — `find`. Hamma kitoblarni varaqlab ichidan aniq bir jumlani topish esa — `grep -r`.
:::

:::question
prompt: O‘nlab papkalar ichidagi qaysi fayl ichida `XATO` so‘zi yozilganini topish uchun qaysi buyruq mos keladi?
options:
  - find . -name XATO
  - grep -r XATO .
  - ls -a XATO
  - touch XATO
answer: grep -r XATO .
explanation: "`find . -name XATO` fayl ichidagi matnni emas, faqat nomi `XATO` bo‘lgan faylni izlaydi; `ls -a` fayl ichini qidirmaydi; `touch` esa yangi fayl yaratadi. Pastki papkalardagi barcha fayllar ichidan matn qidiradigan buyruq — `grep -r XATO .`."
:::

## Vazifa 5: Fayl turi (`-type`) va katta-kichik harfga befarq qidiruv (`-iname`)

Haqiqiy serverda `find arxiv` desangiz, u ham fayllarni, ham papkalarni aralash chiqarib beradi. Agar sizga **faqat fayllar** kerak bo‘lsa `-type f` (`file`), **faqat kataloglar** kerak bo‘lsa `-type d` (`directory`) qo‘shiladi. Masalan, `find arxiv -type f` barcha papkalarni chetga surib, faqat fayllar ro‘yxatini beradi.

Ikkinchi juda foydali parametr — `-iname` (case-insensitive name). Oddiy `-name "*.log"` faqat kichik harfli `.log` ni topadi va `QAYD.LOG` yoki `Hisobot.Log` kabi fayllarni o‘tkazib yuboradi. Hujumchilar yoki foydalanuvchilar fayllarni katta harflar bilan nomlagan bo‘lsa, `-iname "*.log"` barcha variantlarni (`log`, `LOG`, `Log`) xatosiz topib beradi.

Yangi o‘rganuvchilar ko‘pincha Windowsdan kelgan odat bilan katta-kichik harf farqsiz deb o‘ylab `-name` ishlatib muhim faylni topolmay qolishadi. Linuxda katta-kichik harf aniq bo‘lmagan hamma vaziyatda `-iname` ishlatish ishonchliroqdir.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: find arxiv -type d
    out: |-
      arxiv
      arxiv/kun1
      arxiv/kun2
    note: faqat kataloglar ro‘yxati chiqdi
  - cmd: touch arxiv/kun1/QAYD.LOG
    note: katta harfli kengaytma bilan fayl yaratdik
  - cmd: find arxiv -iname "*.log"
    out: |-
      arxiv/kun1/QAYD.LOG
      arxiv/kun2/xato.log
    note: -iname ham .LOG, ham .log fayllarini topdi
::end

:::simpler
`-type f` faqat fayllarni, `-type d` faqat papkalarni ajratadi. `-iname` esa katta-kichik harflarga qaramasdan nom bo‘yicha qidiradi.
:::

:::terminal-task
instruction: Terminalda `find arxiv -type f` buyrug‘ini ishga tushirib, `arxiv` ichidagi barcha fayllarni ro‘yxatga oling.
matchCommand: ^find\s+arxiv\s+-type\s+f$
:::

## Vazifa 6: `grep -rin` bilan aniq manzil va qator raqamini topish

Katta loyiha yoki log arxivida biror so‘zni izlaganingizda odatda uchta narsa birdan kerak bo‘ladi: barcha pastki papkalarni tekshirish (`-r`), katta-kichik harflarni farqlamaslik (`-i`) va aynan nechanchi qatorda turganini ko‘rish (`-n`). Linuxda bu uchta bayroqni bitta qisqa ko‘rinishga birlashtirish mumkin: `grep -rin`.

Masalan, `grep -rin ogoh arxiv` buyrug‘i ham `ogoh` (kichik harfli), ham `OGOH` (katta harfli) yozuvlarini barcha ichki papkalardan topib, har birining aniq fayl yo‘li va qator raqamini (`arxiv/kun2/xato.log:1:OGOH kirish`) chiqarib beradi.

Bu odat kiberxavfsizlikda ham, dasturlashda ham vaqtingizni ancha tejaydi. Ayniqsa xavfsizlik tekshiruvida kod ichida `password`, `PASSWORD` yoki `Password` deb qolib ketgan zaif joylarni bitta `grep -rin password .` buyrug‘i darhol aniqlaydi.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "ogoh qator" > arxiv/kun1/dars.txt
    note: kichik harfli ogoh yozuvini qo‘shdik
  - cmd: grep -rin ogoh arxiv
    out: |-
      arxiv/kun1/dars.txt:1:ogoh qator
      arxiv/kun2/xato.log:1:OGOH kirish
    note: -rin ham fayl yo‘lini, ham qator raqamini, ham katta-kichik harfni topdi
::end

:::simpler
`grep -rin` — uchta qulaylikni birlashtirgan kuchli qidiruv: `-r` hamma papkalarga kiradi, `-i` katta-kichik harfni farqlamaydi, `-n` esa aniq qator raqamini aytadi.
:::

:::question
prompt: Loyiha papkasidagi barcha pastki kataloglardan katta-kichik harfiga qaramay `parol` so‘zini topish va uning qaysi qatorda turganini ko‘rish uchun qaysi buyruq eng qulay?
options:
  - find . -type d parol
  - ls -a parol
  - grep -rin parol .
  - cat -n parol
answer: grep -rin parol .
explanation: "`find -type d` faqat papkalarni izlaydi, `ls -a` fayl ichini o‘qimaydi, `cat -n` esa faqat `parol` nomli bitta faylni ko‘rsatishga urinadi. `grep -rin parol .` barcha papkalarda katta-kichik harfga qaramay matnni topib qator raqamini chiqaradi."
:::

## Vazifa 7: Kichik ish: Ichki papkadagi yashirin fayldan dalil topish

Tasavvur qiling, CTF mashqi yoki server tekshiruvida `tekshir` papkasi ichida bir necha pog‘ona pastda yashirin `.kalit` fayli qoldirilgan va uning ichida `TOPILDI=ok` degan yozuv bor.

Bu kichik ishda siz ikki xil qidiruv usulining qanday uyg‘un ishlashini amalda ko‘rasiz: avval `mkdir -p tekshir/ichki` bilan ichma-ich papka oching va `echo "TOPILDI=ok" > tekshir/ichki/.kalit` bilan yashirin faylni yarating. Endi oddiy `ls tekshir/ichki` desangiz, u yer bo‘shdek ko‘rinadi. Ammo `grep -rn TOPILDI tekshir` buyrug‘i yashirin `.kalit` faylining ham ichini o‘qib, uning aniq yo‘li va qator raqamini darhol chiqarib beradi.

Bu juda muhim xavfsizlik sabog‘i: nuqta bilan boshlangan fayl oddiy `ls` dan yashirinsa ham, `ls -a`, `find` va `grep -r` uni bir soniyada topadi.

::steps
- title: 1. Ichki papka va yashirin fayl yarating
  body: "`mkdir -p tekshir/ichki` va `echo \"TOPILDI=ok\" > tekshir/ichki/.kalit` buyruqlarini bajaring."
- title: 2. Rekursiv matn qidiruvini ishga tushiring
  body: "`grep -rn TOPILDI tekshir` buyrug‘i bilan yashirin fayl ichidagi dalilni toping."
- title: 3. Natijani tahlil qiling
  body: Ekranda `tekshir/ichki/.kalit:1:TOPILDI=ok` chiqqanini ko‘rib, yashirin fayl ham topilishiga ishonch hosil qiling.
::end

:::simpler
Fayl nomi nuqta bilan boshlanib ichki papkaga berkitilgan bo‘lsa ham, `grep -rn` barcha pastki papkalarni tintib uni qator raqami bilan topib beradi.
:::

:::terminal-task
instruction: Avval `mkdir -p tekshir/ichki` va `echo "TOPILDI=ok" > tekshir/ichki/.kalit` yarating, so‘ng `grep -rn TOPILDI tekshir` buyrug‘i bilan yashirin fayldagi qatorni toping.
matchCommand: ^grep\s+-[rRincv]*r[rRincv]*\s+['"]?TOPILDI['"]?\s+['"]?tekshir['"]?$
checkFile: ~/tekshir/ichki/.kalit
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz Linux fayl tizimidagi har qanday murakkab papka daraxtida yo‘qolib qolmaysiz. Bitta papkadagi yashirin fayllarni `ls -a`, barcha pastki papkalardagi fayl yoki katalog nomlarini `find` (`-name`, `-iname`, `-type f/d`), fayllar ichidagi aniq so‘zlarni esa `grep -rin` bilan bir necha soniyada topasiz.

Amaliyotda qaysi buyruqni tanlash bo‘yicha qisqa tekshiruv:
- Papkada nuqta bilan boshlanadigan yashirin fayllar (`.env`, `.kalit`) bor-yo‘qligini tekshirish uchun doim `ls -a` ishlating.
- Kengaytma yoki fayl nomining katta-kichik harfiga ishonchingiz komil bo‘lmasa, `-name` o‘rniga `-iname` yozing (`find . -type f -iname "*.log"`).
- O‘nlab fayl ichidan ma'lum bir IP, foydalanuvchi yoki xato so‘zini izlaganda `grep -rin` bitta buyruqda ham fayl yo‘lini, ham aniq qator raqamini ko‘rsatib beradi.

Keyingi darsda shu qidiruv va matn buyruqlarini [[quvur]] (`|`) hamda [[yonaltirish]] (`>`, `>>`, `tee`) orqali birlashtirib, haqiqiy tahlil zanjirlari qurishni chuqur o‘rganasiz.

::steps
- title: 1. Yashirin fayllarni unutmang
  body: "Shubhali papkada oddiy `ls` emas, har doim `ls -a` yozib tekshiring."
- title: 2. Nom va tur bo‘yicha qidirish — find
  body: "Fayl nomi uchun `find . -iname \"*.log\"`, faqat fayllar uchun `-type f`, faqat papkalar uchun `-type d` ishlating."
- title: 3. Ichki matn bo‘yicha qidirish — grep -rin
  body: "Qaysi fayl ichida kerakli so‘z borligini bilmasangiz, `grep -rin soz papka` sizga fayl yo‘li va qator raqamini topib beradi."
::end

:::simpler
Papkadagi hamma fayl uchun `ls -a`, nom bo‘yicha chuqur qidirish uchun `find`, fayllar ichidagi matnni topish uchun esa `grep -rin`.
:::

:::question
prompt: Serverdagi `/home/ali/loyiha` papkasi ichida katta yoki kichik harf bilan nomlangan barcha `.conf` fayllarini (masalan, `sayt.conf` va `BAZA.CONF`) topish uchun qaysi buyruq to‘g‘ri?
options:
  - find /home/ali/loyiha -type f -iname "*.conf"
  - grep -r "*.conf" /home/ali/loyiha
  - ls /home/ali/loyiha
  - find /home/ali/loyiha -type d -name "*.conf"
answer: find /home/ali/loyiha -type f -iname "*.conf"
explanation: "`grep -r` fayl nomi emas, fayl ichidagi matnni izlaydi; `ls` pastki papkalarga kirmaydi; `-type d` esa fayllarni emas, faqat kataloglarni izlaydi. `-type f -iname \"*.conf\"` barcha pastki papkalardagi katta-kichik harfli `.conf` fayllarini topadi."
:::
