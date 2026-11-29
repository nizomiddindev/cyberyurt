---
id: yangilanish-va-zaxira
title: Yangilanish va zaxira
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 5
prerequisites:
  - kuchli-parol
  - fayl-nima
hasTerminal: false
---

## Senariy

Loyiha topshirishdan bir kun oldin Farruxning noutbugidagi barcha hujjatlar ochilmay qoldi:

::scene chat
title: Loyiha jamoasi
subtitle: 4 a'zo
time: "20:30"
messages:
  - from: Farrux
    text: Yordam! Bir yildan beri yangilanishni kechiktirib yurardim, bugun fayllarim qulflanib qoldi!
  - from: Gulnoza
    text: Fizika taqdimotining nusxasi fleshkada yoki bulutda bormi?
  - from: Farrux
    text: Yo‘q, faqat shu noutbukda saqlagan edim...
  - from: Siz
    me: true
    text: Shuning uchun tizimni vaqtida yangilab, muhim fayllarni alohida joyda zaxiralash shart.
::end

Bitta buzilish yoki zararli dastur haftalik mehnatni bir daqiqada yo‘qotishi mumkin. Bu darsda dasturlarni xavfsiz yangilash va muhim fayllardan zaxira nusxa olishni o‘rganasiz.

## Vazifa 1: Nega dasturlarni yangilash kerak?

Har qanday dastur va operatsion tizimni odamlar yozadi, shuning uchun vaqt o‘tib ularda [[zaiflik|zaifliklar]] topiladi. Hujumchilar aynan shu eski xatolar orqali qurilmaga kirishga urinadi.

Ishlab chiquvchi muammoni topgach, [[yangilanish]] chiqaradi. «Keyinroq» tugmasini oylab bosib yurish eshikdagi singan qulfni tuzatmaslik bilan barobar.

::diagram flow
- Dasturda xavfsizlik zaifligi topiladi
- Ishlab chiquvchi tuzatish tayyorlaydi
- Foydalanuvchi yangilanishni o‘rnatadi
- Eski xavfsizlik teshigi yopiladi
::end

:::simpler
Yangilanish faqat yangi tugma qo‘shish uchun emas. Eng muhimi, u dasturdagi yashirin teshiklarni yopib, qurilmangizni hujumlardan asraydi.
:::

:::question
prompt: Telefon va kompyuterda xavfsizlik yangilanishlarini vaqtida o‘rnatish nima uchun muhim?
options:
  - Qurilmaning plastik korpusini mustahkamlash uchun
  - Dasturdagi topilgan xavfsizlik zaifliklarini yopish uchun
  - Barcha saqlangan rasmlarni avtomatik o‘chirib yuborish uchun
answer: Dasturdagi topilgan xavfsizlik zaifliklarini yopish uchun
explanation: Dastur yangilanishi qurilmaning jismoniy korpusiga ta'sir qilmaydi va rasmlaringizni o‘chirmaydi. Uning asosiy vazifasi topilgan xato va zaifliklarni tuzatishdir.
:::

## Vazifa 2: Qayerdan yangilash xavfsiz?

Yangilanishni faqat qurilmaning o‘z sozlamalari, rasmiy ilovalar do‘koni yoki dasturning o‘z rasmiy saytidan o‘rnatish kerak.

Begona saytlarda to‘satdan chiqadigan «Brauzeringiz eskirgan, hozir yuklab oling!» oynalari ko‘pincha [[zararli-dastur]] tarqatadi. Bunday soxta faylni ko‘ring:

::scene file
name: brauzer_yangila.zip.exe
looks: Rasmiy yangilanish arxivi
really: Noma'lum dastur fayli
note: Yangilanishni begona saytdagi oynadan emas, faqat dasturning o‘z sozlamasidan o‘rnating.
::end

:::simpler
Agar notanish sayt «dasturingiz eskirgan, mana buni yuklang» desa, darhol oynani yoping. Haqiqiy yangilanish faqat rasmiy sozlamalar orqali keladi.
:::

:::question
prompt: Yangiliklar saytida «Brauzeringiz eskirgan, yangila.exe faylini yuklang» degan oyna chiqsa nima qilasiz?
options:
  - Faylni darhol yuklab olib, ishga tushirasiz
  - Havolani do‘stlaringizga yuborib, ularga ham yangilatirasiz
  - Oynani yopib, yangilanishni brauzer sozlamasidan tekshirasiz
answer: Oynani yopib, yangilanishni brauzer sozlamasidan tekshirasiz
explanation: Begona saytdan .exe fayl yuklash qurilmaga zararli dastur olib kiradi, uni tarqatish esa do‘stlaringizni ham xavfga qo‘yadi. Yangilanish faqat brauzerning o‘z sozlamasidan tekshiriladi.
:::

## Vazifa 3: Zaxira nusxa va 3-2-1 qoidasi

Ba'zan kompyuter diski kutilmaganda ishdan chiqadi yoki [[tovlamachi-dastur]] barcha [[fayl|fayllarni]] [[shifrlash|shifrlab]] qulflab qo‘yadi. Bunday paytda sizni faqat oldindan olingan [[zaxira-nusxa]] qutqaradi.

Mutaxassislar oddiy **3-2-1 qoidasini** tavsiya qilishadi:

::steps
- title: 1. Uchta nusxa saqlang
  body: Asl fayl va undan tashqari ikkita qo‘shimcha nusxa bo‘lsin.
- title: 2. Ikki xil qurilmada
  body: Masalan, biri noutbukda, ikkinchisi tashqi fleshka yoki xavfsiz bulutda tursin.
- title: 3. Biri alohida uzilgan holda
  body: Bir nusxa kompyuterga doimiy ulanmagan joyda tursa, zararli dastur unga yeta olmaydi.
::end

:::simpler
Muhim loyiha va rasmlarni bitta joyda saqlamang. Bitta nusxasini fleshkaga ko‘chirib, ish tugagach fleshkani kompyuterdan chiqarib qo‘ying.
:::

:::question
prompt: Nima uchun zaxira nusxaning kamida bittasi kompyuterga doimiy ulanmagan holda saqlanishi kerak?
options:
  - Tovlamachi dastur tushsa, uzilgan nusxa zararlanmaydi
  - Fleshka doim ulanib tursa, barcha matnlar lotinchaga aylanadi
  - Uzilgan fleshka ichidagi fayllar hajmi o‘n barobar kichrayadi
answer: Tovlamachi dastur tushsa, uzilgan nusxa zararlanmaydi
explanation: Fleshkani uzish fayl tilini ham, hajmini ham o‘zgartirmaydi. Tovlamachi dastur kompyuterga ulangan barcha disklarni qulflay oladi, uzilgan zaxira esa omon qoladi.
:::

## Vazifa 4: Oddiy ko‘chirish va haqiqiy zaxira farqi

Faylni o‘sha kompyuterdagi boshqa papkaga nusxalab qo‘yish haqiqiy zaxira emas. Agar disk buzilsa yoki noutbuk yo‘qolsa, ikkala papka ham birga yo‘qoladi.

Haqiqiy zaxira nusxani vaqti-vaqti bilan ochib tekshirish ham kerak, shunda kerak paytda chindan ham tiklanishiga ishonch hosil qilasiz.

::compare
leftTitle: Shu diskda nusxalash
rightTitle: Alohida zaxira nusxa
rows:
  - label: Disk ishdan chiqsa
    left: Ikkala nusxa ham yo‘qoladi
    right: Tashqi nusxa saqlanib qoladi
    diff: true
  - label: Tovlamachi dastur tushsa
    left: Hamma papkalar qulflanadi
    right: Uzilgan zaxira omon qoladi
    diff: true
  - label: Qurilma yo‘qolsa
    left: Hamma mehnat ketadi
    right: Yangi qurilmaga tiklanadi
    diff: true
::end

:::simpler
Bitta ryukzakning ikki cho‘ntagiga nusxa solish xavfsiz emas, chunki ryukzak yo‘qolsa hammasi ketadi. Nusxani alohida joyda saqlang.
:::

:::question
prompt: Quyidagilardan qaysi biri maktab loyihasi uchun haqiqiy zaxira nusxa hisoblanadi?
options:
  - Faylni o‘sha noutbukning Ish stoli papkasiga qayta nusxalash
  - Faylni tashqi fleshkaga ko‘chirib, fleshkani chiqarib saqlash
  - Fayl nomini loyiha_muhim.pptx deb o‘zgartirib qo‘yish
answer: Faylni tashqi fleshkaga ko‘chirib, fleshkani chiqarib saqlash
explanation: O‘sha diskdagi boshqa papkaga ko‘chirish yoki nomini o‘zgartirish disk buzilganda yordam bermaydi. Haqiqiy zaxira alohida va uzilgan tashuvchida saqlanadi.
:::
