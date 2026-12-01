---
id: terminal-bilan-tanishuv
title: Terminal bilan tanishuv
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: kompyuter-asoslari
moduleTitle: Kompyuter asoslari
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - fayl-nima
hasTerminal: true
---

## Senariy

Maktabingiz sayti ishlaydigan serverni tekshirish kerak bo‘ldi. U yerda sichqoncha ham, ish stoli ham, chiroyli tugmalar ham yo‘q — faqat matnli oyna:

::scene terminal
prompt: ali@maktab-server:~$
title: maktab-server
lines:
  - prompt: ali@uy-kompyuter:~$
    cmd: ssh ali@maktab-server
    out: Ulanish o‘rnatildi. maktab-server ga xush kelibsiz!
    note: uzoqdagi serverga faqat matn orqali ulanamiz
  - cmd: whoami
    out: ali
    note: '"men kimman?" — server bizni qaysi nom bilan tanidi'
  - cmd: ls
    out: index.html  rasmlar  sayt.conf
    note: '"bu papkada nima bor?" — sayt fayllari ko‘rindi'
  - cmd: cat sayt.conf
    out: |-
      sayt_nomi=21-maktab
      holati=ishlayapti
    note: faylni ochmasdan, ichini ekranga chiqaramiz
::end

Xavfsizlik mutaxassislari deyarli har kuni serverlar va CTF masalalarida aynan shu oynadan foydalanishadi. Bu darsda brauzeringizdagi Linux terminalida o‘zingizni aniqlash, kataloglar aro harakatlanish, fayl yaratish, o‘qish, nusxalash va xavfsiz o‘chirishni amalda mashq qilasiz.

## Vazifa 1: Terminalda o‘zingizni va joyingizni aniqlang

[[terminal|Terminal]] — bu kompyuterga sichqoncha o‘rniga matn orqali [[buyruq]] beradigan oyna. Siz buyruq yozib **Enter** tugmasini bossangiz, terminal ichidagi qobiq (shell) uni o‘qiydi, mos dasturni ishga tushiradi va natijani ekranga qaytaradi. Grafik oynasiz ishlaydigan [[server|serverlar]] deyarli doimo shu usulda boshqariladi, chunki matnli aloqa tez, kam trafik sarflaydi va yuzlab amalni avtomatlashtirish imkonini beradi.

Terminalga kirganingizda eng avval ikki savolga javob bilishingiz kerak: «Men qaysi foydalanuvchi nomidan ishlayapman?» va «Hozir qaysi papkada turibman?». Birinchi savolga `whoami` buyrug‘i, ikkinchisiga esa `pwd` (Print Working Directory — joriy ishchi katalogni chiqarish) buyrug‘i javob beradi. Masalan, o‘ng tomondagi terminalda `whoami` yozsangiz `ali`, `pwd` yozsangiz `/home/ali` chiqadi.

Yangi o‘rganuvchilar ko‘pincha bitta xatoga yo‘l qo‘yishadi: Linux terminali **katta-kichik harflarni farqlaydi**. Agar `WHOAMI` yoki `Pwd` deb yozsangiz, tizim bunday buyruqni topa olmaydi. Yana bir odat: xavfsizlik nuqtayi nazaridan begona yoki notanish serverga ulanganda birinchi bo‘lib `whoami` va `pwd` ni tekshirish kerak — shunda kutilmaganda tizimning muhim papkasida xato buyruq berishning oldini olasiz.

::steps
- title: 1. Buyruq yozasiz
  body: O‘ng tomondagi terminalga kichik harflar bilan `whoami` yoki `pwd` deb yozib Enter bosasiz.
- title: 2. Shell uni tushunadi
  body: Terminal qobig‘i (shell) siz yozgan so‘zni mavjud buyruqlar ro‘yxatidan topib bajaradi.
- title: 3. Natija qaytadi
  body: Tizim foydalanuvchi nomingizni yoki hozir turgan [[katalog|katalogning]] to‘liq [[yol|yo‘lini]] ekranga chiqaradi.
::end

:::simpler
Terminal — kompyuter bilan matnli yozishma oynasi. `whoami` yozsangiz «men kimman?» degan savolga, `pwd` yozsangiz «hozir qayerdaman?» degan savolga javob olasiz.
:::

Mana shu ikki buyruq qanday ishlashini ko‘ring:

::scene terminal
prompt: ali@yurt:~$
lines:
  - cmd: whoami
    out: ali
    note: '"men kimman?" — tizim foydalanuvchi nomini aytadi'
  - cmd: pwd
    out: /home/ali
    note: '"hozir qayerdaman?" — joriy katalogning to‘liq yo‘li'
::end

O‘ng tomondagi terminalda `whoami` buyrug‘ini ishga tushiring.

:::terminal-task
instruction: Terminalda `whoami` buyrug‘ini yozib Enter bosing.
matchCommand: ^whoami$
:::

## Vazifa 2: Katalog ichini ko‘rish va fayl yaratish

Joriy papkangizda qanday fayl va kataloglar borligini ko‘rish uchun `ls` (list — ro‘yxat) buyrug‘i ishlatiladi. Agar `ls` ni hech qanday qo‘shimchasiz yozsangiz, u faqat oddiy fayl va papkalarni alifbo tartibida ko‘rsatadi. Agar `ls -a` yozsangiz, nomi nuqta bilan boshlanadigan [[yashirin-fayl|yashirin fayllar]] ham ko‘rinadi.

Yangi bo‘sh [[fayl]] yaratish uchun `touch` buyrug‘i ishlatiladi. Masalan, `touch salom.txt` buyrug‘i joriy katalogda `salom.txt` nomli bo‘sh fayl hosil qiladi. Agar bunday fayl allaqachon mavjud bo‘lsa, `touch` uning ichidagi matnni o‘chirmaydi, faqat oxirgi o‘zgartirilgan vaqtini yangilaydi.

Linux terminalida muhim qoida bor: **sukunat — muvaffaqiyat belgisi**. `touch salom.txt` bajarilganda ekran hech qanday «Fayl yaratildi!» degan xabar chiqarmaydi, shunchaki yangi qator ochiladi. Yangi boshlovchilar ko‘pincha buni xato deb o‘ylab buyruqni qayta-qayta yozishadi. Aslida natijani tekshirish uchun ketidan `ls` yozish kifoya. Yana bir keng tarqalgan xato — fayl nomida bo‘sh joy qoldirish (`touch mening faylim.txt`). Bunday yozilsa, `touch` bitta emas, ikkita alohida fayl (`mening` va `faylim.txt`) yaratadi. Shuning uchun terminalda bo‘sh joy o‘rniga pastki chiziq (`mening_faylim.txt`) yoki chiziqcha ishlatish eng to‘g‘ri odatdir.

:::simpler
`ls` — quti ichiga qarab nima borligini ko‘rish. `touch salom.txt` — o‘sha qutiga `salom.txt` nomli yangi bo‘sh varaq qo‘shish.
:::

Fayl yaratilishini kuzating — `touch` hech narsa yozmaydi, lekin `ls` yangi faylni ko‘rsatadi:

::scene terminal
prompt: ali@yurt:~$
lines:
  - cmd: ls
    out: challenges
    note: hozircha papkada bitta katalog bor
  - cmd: touch salom.txt
    note: yangi bo‘sh fayl yaratildi, terminal jim turadi
  - cmd: ls
    out: challenges  salom.txt
    note: yangi fayl ro‘yxatda paydo bo‘ldi
::end

Terminalda `touch salom.txt` buyrug‘ini bajarib yangi fayl yarating.

:::terminal-task
instruction: Joriy uy papkangizda `salom.txt` faylini yarating (`touch salom.txt`).
checkFile: ~/salom.txt
:::

## Vazifa 3: Buyruq tuzilishi: buyruq, bayroq va argument

Terminalda har bir [[buyruq]] uchta oddiy qismdan iborat bo‘lishi mumkin: **buyruq nomi**, **bayroq (opsiya)** va **argument (nishon)**. Masalan, `ls -a /home/ali` qatorida `ls` — nima qilish kerakligi, `-a` — qanday bajarish kerakligi (yashirin fayllarni ham qo‘shib), `/home/ali` esa qaysi obyekt ustida ishlash kerakligidir.

Bu qismlar bir-biridan **kamida bitta bo‘sh joy** bilan ajratiladi. Ko‘pchilik yangi boshlovchilar `ls-a` yoki `cd..` deb bo‘sh joysiz yozib xatolik olishadi — chunki shell `ls-a` ni bitta noma'lum buyruq nomi deb qabul qiladi. Xuddi shuningdek, qaysi katalogda turganingizni unutib ketish ham tez-tez uchraydi: `touch`, `ls` va `rm` kabi buyruqlar argument sifatida faqat fayl nomi berilsa, aynan joriy katalogda ishlaydi.

Shuning uchun murakkabroq amallarni bajarishdan oldin `pwd` bilan joyingizni aniqlash va buyruq yozayotganda bo‘sh joy hamda kichik harflarga diqqat qilish sizni ko‘p xatolardan asraydi.

::diagram flow
- Buyruq nomi (masalan: ls)
- Bayroq / opsiya (masalan: -a)
- Argument / manzil (masalan: /home/ali)
- Enter va natija
::end

:::simpler
Buyruq xuddi o‘zbekcha gapga o‘xshaydi: «ko‘rsat (`ls`) hammasini (`-a`) uy papkasidan (`/home/ali`)». So‘zlar orasida albatta bo‘sh joy bo‘lishi kerak.
:::

:::question
prompt: Joriy katalogning to‘liq manzilini ko‘rsatadigan buyruq qaysi?
options:
  - ls
  - clear
  - pwd
  - touch
answer: pwd
explanation: ls papka ichidagi fayllar ro‘yxatini ko‘rsatadi, clear ekranni tozalaydi, touch esa bo‘sh fayl yaratadi. Hozir turgan katalogning to‘liq yo‘lini (Print Working Directory) ko‘rsatadigan buyruq — pwd.
:::

## Vazifa 4: Papka yaratish va kataloglar aro harakat (mkdir, cd)

Fayllarni tartibda saqlash uchun yangi [[papka|papkalar]] yaratish va ular ichiga kirib-chiqish kerak bo‘ladi. Yangi katalog yaratish buyrug‘i — `mkdir` (make directory). Masalan, `mkdir mashq` joriy joyda `mashq` papkasini ochadi. Agar bir yo‘la ichma-ich papka (`loyiha/2026/matn`) yaratmoqchi bo‘lsangiz, `-p` bayrog‘i qo‘shiladi: `mkdir -p loyiha/2026/matn`.

Katalogdan katalogga o‘tish uchun `cd` (change directory) buyrug‘i ishlatiladi. `cd mashq` sizni `mashq` papkasi ichiga olib kiradi. Orqaga, ya'ni bir pog‘ona yuqori papkaga qaytish uchun `cd ..` yoziladi. Qayerda yurgan bo‘lsangiz ham bir zumda shaxsiy uy papkangizga (`/home/ali`) qaytish uchun `cd ~` yoki shunchaki `cd` yozish kifoya.

Yangi o‘rganuvchilar ko‘pincha `cd` bilan ichki papkaga kirib ketib, keyin o‘sha yerda ekanini unutib qo‘yishadi va uy papkasidagi faylni topolmay qolishadi. Buning oldini olish uchun terminal satri boshidagi ko‘rsatkichga (prompt) qarang yoki `pwd` yozib qayerda turganingizni tekshiring.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: mkdir mashq
    note: yangi mashq papkasi yaratildi
  - cmd: cd mashq
    note: mashq papkasining ichiga kirdik
  - cmd: pwd
    out: /home/ali/mashq
    note: endi joriy manzil /home/ali/mashq bo‘ldi
  - cmd: cd ..
    note: bir pog‘ona yuqoriga qaytdik
  - cmd: pwd
    out: /home/ali
    note: yana uy papkasidamiz
::end

:::simpler
`mkdir mashq` — yangi quti yasash. `cd mashq` — o‘sha qutining ichiga kirish. `cd ..` — qutidan chiqib orqaga qaytish.
:::

:::terminal-task
instruction: Yangi papka yaratish uchun `mkdir mashq` buyrug‘ini bajaring, so‘ng `ls` bilan tekshiring.
matchCommand: ^mkdir\s+(?:-p\s+)?['"]?mashq['"]?$
checkFile: ~/mashq
:::

## Vazifa 5: Faylga matn yozish va ichini o‘qish (echo, cat)

Bo‘sh fayl yaratishni o‘rgandingiz, endi uning ichiga matn yozish va o‘qishni ko‘ramiz. `echo` buyrug‘i siz bergan matnni ekranga chiqaradi. Agar uning yoniga `>` ([[yonaltirish]]) belgisini va fayl nomini qo‘ysangiz, matn ekranga emas, o‘sha fayl ichiga yoziladi: `echo "1-dars tayyor" > mashq/eslatma.txt`.

Fayl ichidagi matnni ekranga chiqarish uchun `cat` (concatenate) buyrug‘i ishlatiladi. Masalan, `cat mashq/eslatma.txt` fayl mazmunini darhol ko‘rsatadi. Agar qator raqamlari ham kerak bo‘lsa, `cat -n` yoziladi.

Kiberxavfsizlikda `cat` juda foydali odat beradi: notanish skript yoki matnli faylni ishga tushirmasdan avval `cat` orqali ichida nima yozilganini xavfsiz ko‘rib chiqish mumkin. Lekin bitta keng tarqalgan xatodan ehtiyot bo‘ling: bitta `>` belgisi mavjud faylning **eski mazmunini to‘liq o‘chirib**, ustidan yangisini yozadi. Agar eski qatorlarni saqlab, pastidan yangi qator qo‘shmoqchi bo‘lsangiz, albatta ikkita `>>` belgisidan foydalaning.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "1-dars tayyor" > mashq/eslatma.txt
    note: matnni yangi faylga yozdik
  - cmd: cat mashq/eslatma.txt
    out: 1-dars tayyor
    note: faylni ochmasdan ichini o‘qidik
::end

:::simpler
`echo "matn" > fayl.txt` — varaqqa qalam bilan yozib qo‘yish (eski yozuv bo‘lsa o‘chirib yuboradi). `cat fayl.txt` esa o‘sha varaqni ovoz chiqarib o‘qib berish.
:::

:::terminal-task
instruction: Terminalda `echo "1-dars tayyor" > mashq/eslatma.txt` deb faylga yozing, keyin `cat mashq/eslatma.txt` bilan uni o‘qing.
matchCommand: ^cat\s+(?:-n\s+)?['"]?mashq/eslatma\.txt['"]?$
checkFile: ~/mashq/eslatma.txt
:::

## Vazifa 6: Nusxalash, ko‘chirish va ehtiyotkor o‘chirish (cp, mv, rm)

Kundalik ishda fayllardan nusxa olish, nomini o‘zgartirish va keraksizlarini o‘chirish kerak bo‘ladi. Terminalda buning uchun uchta qisqa buyruq bor: `cp` (copy — nusxalash), `mv` (move — ko‘chirish yoki qayta nomlash) va `rm` (remove — o‘chirish).

`cp mashq/eslatma.txt mashq/nusxa.txt` buyrug‘i asl faylni qoldirib, yonida uning aniq nusxasini yaratadi. `mv mashq/nusxa.txt mashq/reja.txt` esa fayl nomini `reja.txt` ga almashtiradi (agar ikkinchi argument boshqa papka bo‘lsa, faylni o‘sha papkaga ko‘chiradi). `rm mashq/reja.txt` esa faylni o‘chiradi.

Bu yerda eng muhim xavfsizlik ogohlantirishi bor: **Linux terminalidagi `rm` buyrug‘ida «Savat» (Recycle Bin / Trash) yo‘q.** O‘chirilgan fayl darhol va qaytmas bo‘lib yo‘qoladi. Ayniqsa `rm -r` (papkani ichidagi hamma narsasi bilan o‘chirish) buyrug‘i juda ehtiyotkorlik talab qiladi. Yangi boshlovchilar ko‘pincha noto‘g‘ri papkada turib `rm` berib muhim loyihasini yo‘qotib qo‘yishadi. O‘zingizni himoya qilish uchun `rm` ishlatishdan oldin doim `pwd` va `ls` bilan aniq nima o‘chirilishini tekshiring, muhim fayllardan esa oldindan [[zaxira-nusxa]] oling.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: cp mashq/eslatma.txt mashq/nusxa.txt
    note: eslatma.txt dan nusxa yaratildi
  - cmd: mv mashq/nusxa.txt mashq/reja.txt
    note: nusxa.txt nomi reja.txt ga o‘zgartirildi
  - cmd: ls mashq
    out: eslatma.txt  reja.txt
    note: papkada ikkita fayl bor
  - cmd: rm mashq/reja.txt
    note: reja.txt butunlay o‘chirildi
  - cmd: ls mashq
    out: eslatma.txt
    note: faqat eslatma.txt qoldi
::end

::compare
leftTitle: Buyruq
rightTitle: Vazifasi va ehtiyot choralari
rows:
  - label: cp manba maqsad
    left: Fayldan yangi nusxa oladi (papka uchun -r)
    right: Asl fayl saqlanib qoladi, xavfsiz
    diff: false
  - label: mv manba maqsad
    left: Faylni ko‘chiradi yoki nomini o‘zgartiradi
    right: Maqsadda shu nomli fayl bo‘lsa, ustidan yozishi mumkin
    diff: true
  - label: rm fayl
    left: Faylni darhol o‘chiradi (papka uchun -r)
    right: Savat yo‘q — avval pwd va ls bilan tekshiring
    diff: true
::end

:::simpler
`cp` — qog‘ozdan nusxa olish. `mv` — qog‘ozni boshqa papkaga solish yoki sarlavhasini almashtirish. `rm` esa qog‘ozni maydalagichga tashlash — keyin qayta tiklab bo‘lmaydi.
:::

:::question
prompt: Linux terminalida `rm` buyrug‘i bilan fayl o‘chirilganda nima uchun alohida ehtiyot bo‘lish kerak?
options:
  - Chunki `rm` faqat rasm fayllarini o‘chiradi va matnlarga ta'sir qilmaydi
  - Chunki `rm` faylni Savatga emas, darhol va qaytmas qilib o‘chiradi
  - Chunki `rm` buyrug‘i kompyuterni har safar qayta ishga tushirib yuboradi
  - Chunki `rm` faylni o‘chirmaydi, shunchaki uni yashirin faylga aylantiradi
answer: Chunki `rm` faylni Savatga emas, darhol va qaytmas qilib o‘chiradi
explanation: "`rm` barcha turdagi fayllarni o‘chiradi, kompyuterni qayta yuklamaydi va faylni shunchaki yashirib qo‘ymaydi. U Savatsiz to‘g‘ridan-to‘g‘ri o‘chirgani uchun oldin `pwd` va `ls` bilan tekshirish shart."
:::

## Vazifa 7: Kichik ish: Maktab loyihasi papkasini tartibga keltirish

Tasavvur qiling, ustozingiz sizdan maktab loyihasi uchun alohida `loyiha` papkasini ochishni, oldingi vazifada yaratgan `mashq/eslatma.txt` faylini o‘sha yerga `hisobot.txt` nomi bilan nusxalashni va nusxa chindan ham to‘g‘ri ko‘chganini ekranda tekshirishni so‘radi.

Bu kichik ishda siz hozirgacha o‘rgangan to‘rtta ko‘nikmani birga qo‘llaysiz: avval `mkdir -p loyiha` bilan kerakli papkani yaratasiz (`-p` bayrog‘i papka allaqachon bor bo‘lsa ham xato bermaydi). Keyin `cp mashq/eslatma.txt loyiha/hisobot.txt` orqali asl nusxaga tegmasdan yangi nusxa olasiz — agar nimadir xato ketsa, `mashq/eslatma.txt` omon qoladi. Oxirida `cat loyiha/hisobot.txt` bilan fayl ichidagi matn butun ekanini tasdiqlaysiz.

Bunday tartibli qadamlar — avval papka tayyorlash, keyin nusxa olish, oxirida `cat` bilan tekshirish — real serverlarda ishlashda ham eng ishonchli usul hisoblanadi.

::steps
- title: 1. Papka ochish
  body: "`mkdir -p loyiha` buyrug‘i bilan `loyiha` katalogini yarating."
- title: 2. Xavfsiz nusxa olish
  body: "`cp mashq/eslatma.txt loyiha/hisobot.txt` yordamida asl faylni saqlagan holda nusxalang."
- title: 3. Natijani tekshirish
  body: "`cat loyiha/hisobot.txt` bilan yangi fayl ichidagi matnni ekranda tekshiring."
::end

:::simpler
Muhim faylni darhol ko‘chirib yuborish o‘rniga avval yangi quti oching (`mkdir`), ichiga nusxasini soling (`cp`) va to‘g‘ri tushganini ochib tekshiring (`cat`).
:::

:::terminal-task
instruction: Avval `mkdir -p loyiha` bilan papka oching, so‘ng `cp mashq/eslatma.txt loyiha/hisobot.txt` bilan nusxa oling va `cat loyiha/hisobot.txt` buyrug‘i bilan tekshiring.
matchCommand: ^cat\s+(?:-n\s+)?['"]?loyiha/hisobot\.txt['"]?$
checkFile: ~/loyiha/hisobot.txt
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Siz Linux [[terminal|terminalida]] ishlashning eng muhim asosiy buyruqlarini o‘z qo‘lingiz bilan sinab ko‘rdingiz. Endi siz tizimda o‘zingizni (`whoami`) va joyingizni (`pwd`) aniqlaysiz, papka tarkibini (`ls`, `ls -a`) tekshirasiz, kataloglar yaratib (`mkdir`) ular aro harakatlanasiz (`cd`) hamda fayllarni yaratish (`touch`, `echo`), o‘qish (`cat`), nusxalash (`cp`), ko‘chirish (`mv`) va ehtiyotkor o‘chirish (`rm`) amallarini bilasiz.

Terminal bilan do‘stlashish kiberxavfsizlikdagi barcha keyingi bosqichlar — loglarni o‘qish, yashirin fayllarni qidirish, quvurlar tuzish va forensika tahlili uchun mustahkam poydevor bo‘ladi. Har safar xato chiqsa qo‘rqmang: xato xabarini diqqat bilan o‘qing, ko‘pincha bitta bo‘sh joy, katta harf yoki noto‘g‘ri katalog sabab bo‘ladi.

Har bir terminal sessiyasida foydali uch odat:
- O‘zgartirish yoki `rm` qilishdan oldin `pwd` va `ls` yozib, aniq qaysi papkada turganingizni tekshiring.
- Faylga eski matnni yo‘qotmasdan yangi qator qo‘shishda bitta `>` emas, ikkita `>>` ishlating.
- Notanish fayl nomida bo‘sh joy qoldirmay, pastki chiziq (`fayl_nomi.txt`) qo‘llang.

::diagram tree
id: terminal-asoslari
title: Asosiy terminal buyruqlari
description: Kundalik ishda eng ko‘p ishlatiladigan buyruqlar uch guruhga bo‘linadi.
children:
  - id: joylashuv
    title: O‘rningizni bilish
    description: whoami (foydalanuvchi), pwd (joriy yo‘l), ls va ls -a (fayllar ro‘yxati), cd (papka almashtirish).
  - id: yaratish-oqish
    title: Yaratish va o‘qish
    description: mkdir (papka), touch (bo‘sh fayl), echo > (yozish), cat (ichini ko‘rish).
  - id: boshqarish
    title: Nusxalash va o‘chirish
    description: cp (nusxalash), mv (ko‘chirish/nomlash), rm (qaytmas o‘chirish — doim ehtiyot bo‘ling).
::end

:::simpler
Terminalda 10 ta asosiy buyruqni bilsangiz, sichqonchasiz ham istalgan serverda bemalol harakatlana olasiz. Doim avval `pwd` va `ls` bilan atrofingizni ko‘ring, keyin o‘zgarish qiling.
:::

:::question
prompt: Siz mavjud `kundalik.txt` faylidagi eski yozuvlarni o‘chirmasdan, uning oxiriga yangi qator qo‘shmoqchisiz. Qaysi buyruq to‘g‘ri?
options:
  - echo "Yangi qator" >> kundalik.txt
  - echo "Yangi qator" > kundalik.txt
  - rm kundalik.txt
  - touch kundalik.txt
answer: echo "Yangi qator" >> kundalik.txt
explanation: Bitta `>` belgisi fayldagi eski matnni o‘chirib ustidan yozadi, `rm` faylni butunlay yo‘qotadi, `touch` esa ichiga yangi matn qo‘shmaydi. Eski matnni saqlab oxiriga qo‘shish uchun ikkita `>>` ishlatiladi.
:::
