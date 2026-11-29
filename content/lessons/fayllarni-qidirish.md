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

O‘nlab papkani birma-bir `cd` bilan ochib chiqish ko‘p vaqt oladi. Bu darsda `ls -a`, `find` va `grep -r` yordamida kerakli fayl va matnni bir soniyada topishni mashq qilasiz.

## Vazifa 1: Yashirin fayllarni ko‘rish

Linuxda nomi nuqta (`.`) bilan boshlanadigan fayl [[yashirin-fayl]] deyiladi. Oddiy `ls` buyrug‘i ularni ko‘rsatmaydi, lekin `ls -a` barcha fayllarni chiqaradi.

Nuqta qo‘yish faylni himoyalamaydi, shunchaki ko‘zdan chetda tutadi. [[terminal|Terminalda]] farqni ko‘ring:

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
Linuxda nuqta bilan boshlangan fayllar ko‘zdan yashirin turadi. `ls -a` buyrug‘i papkadagi hamma narsani, jumladan yashirin fayllarni ham chiqaradi.
:::

:::terminal-task
instruction: Terminalda `touch .sir` bilan yashirin fayl yarating, so‘ng `ls -a` buyrug‘i bilan uni ko‘ring.
matchCommand: ^ls\s+-(?:[al]*a[al]*)$
checkFile: ~/.sir
:::

## Vazifa 2: Ichma-ich papkalardan find bilan qidirish

Agar fayl qaysi pastki [[katalog|katalogda]] turganini bilmasangiz, `find` [[buyruq|buyrug‘idan]] foydalaniladi. `-name` bayrog‘i yonida [[qidiruv-shabloni]] (masalan, `"*.log"`) yoziladi.

Yulduzcha (`*`) istalgan belgilar o‘rnini bosadi. Demak `"*.log"` barcha `.log` bilan tugaydigan fayllarni topadi:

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
`find` buyrug‘i barcha pastki papkalarni aylanib chiqadi. `find arxiv -name "*.log"` desangiz, `arxiv` ichidagi barcha `.log` fayllarni topib beradi.
:::

:::terminal-task
instruction: Avval `mkdir -p arxiv/kun2 && touch arxiv/kun2/xato.log` bilan fayl yarating, so‘ng `find arxiv -name "*.log"` buyrug‘ini bajaring.
matchCommand: ^find\s+\S+\s+-i?name\s+['"]?\*\.log['"]?$
checkFile: ~/arxiv/kun2/xato.log
:::

## Vazifa 3: Barcha fayllar ichida matn qidirish

Ba'zan fayl nomini emas, uning ichidagi bitta so‘zni (masalan, `OGOH`) bilasiz. Bunday paytda `grep -r` [[rekursiv]] qidiruvni ishga tushiradi.

U ko‘rsatilgan papkadagi barcha [[fayl|fayllarni]] o‘qib chiqadi va mos qatorni fayl nomi bilan birga chiqaradi:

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
Fayl nomini topish uchun `find`, fayl ichidagi so‘zni barcha papkalardan topish uchun `grep -r` ishlatiladi.
:::

:::terminal-task
instruction: Avval `echo "OGOH kirish" > arxiv/kun2/xato.log` deb yozing, keyin `grep -r OGOH arxiv` buyrug‘i bilan uni toping.
matchCommand: ^grep\s+(?:-[rRincv]*[rR][rRincv]*\s+)+['"]?[Oo][Gg][Oo][Hh]['"]?\s+['"]?(?:arxiv|\.)['"]?$
:::

## Vazifa 4: find va grep -r farqi

Ikkala buyruq ham ko‘p papkalar ichida tez ishlaydi, ammo vazifasi boshqa. Biri fayl nomini, ikkinchisi fayl ichidagi matnni izlaydi.

::compare
leftTitle: find -name
rightTitle: grep -r
rows:
  - label: Nimani izlaydi
    left: Fayl yoki papka nomini
    right: Fayl ichidagi matnni
    diff: true
  - label: Misol
    left: find arxiv -name "*.log"
    right: grep -r OGOH arxiv
    diff: true
  - label: Natija
    left: Mos fayllar yo‘li
    right: Fayl yo‘li va mos qator
    diff: true
::end

:::simpler
Faylning nomi esingizda bo‘lsa `find` yozing. Fayl ichidagi biror so‘z esingizda bo‘lsa `grep -r` yozing.
:::

:::question
prompt: O‘nlab papkalar ichidagi qaysi faylda XATO so‘zi yozilganini topish uchun qaysi buyruq mos keladi?
options:
  - find . -name XATO
  - grep -r XATO .
  - ls -a XATO
answer: grep -r XATO .
explanation: find . -name XATO fayl ichidagi matnni emas, faqat XATO nomli faylni izlaydi, ls -a esa papkadagi fayllar ro‘yxatini ko‘rsatadi. Barcha pastki papkalardagi fayllar ichidan matn qidiradigan buyruq — grep -r.
:::
