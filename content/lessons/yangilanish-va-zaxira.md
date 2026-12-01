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

Bitta buzilish, yo‘qolgan qurilma yoki zararli dastur haftalik va hatto yillik mehnatni bir daqiqada yo‘qotishi mumkin. Bu darsda dasturlarni nima uchun va qayerdan xavfsiz yangilash kerakligi, tovlamachi dasturlar qanday ishlashi, 3-2-1 zaxira qoidasi va zaxira nusxalarni tekshirish odatlarini o‘rganasiz.

## Vazifa 1: Nega dasturlarni yangilash kerak?

Telefon, kompyuter, brauzer va barcha ilovalarni insonlar dasturlash tillarida yozadi. Millionlab qator kod ichida vaqt o‘tib xatolar — ya'ni xavfsizlik [[zaiflik|zaifliklari]] topilishi tabiiy holatdir. Ba'zi zaifliklar hujumchilarga foydalanuvchi parolini bilmasdan turib ham qurilmaga kod kiritish yoki fayllarga kirish imkonini berib qo‘yadi.

Xavfsizlik tadqiqotchilari yoki ishlab chiquvchilar bunday muammoni topgan zahoti tuzatish — [[yangilanish]] (patch / update) chiqarishadi. Qizig‘i shundaki, yangilanish chiqqandan so‘ng hujumchilar ham o‘sha tuzatilgan xato nimada ekanini o‘rganib, hali yangilanmagan eski qurilmalarga hujum boshlashadi.

Yangi o‘rganuvchilar ko‘pincha «yangilanish faqat tugmalarning rangini o‘zgartiradi, vaqt yo‘q» deb «Keyinroq eslatish» tugmasini oylab bosib yurishadi. Bu xuddi uy qulfining kaliti singanini bila turib, usta chaqirmasdan eshikni ochiq qoldirish bilan barobar. Avtomatik xavfsizlik yangilanishlarini yoqib qo‘yish — qurilmangizni eng oson va samarali himoya qilish usulidir.

::diagram flow
- Dastur yoki tizimda xavfsizlik zaifligi topiladi
- Ishlab chiquvchi xatoni tuzatuvchi yangilanish chiqaradi
- Foydalanuvchi yangilanishni vaqtida o‘rnatadi
- Eski xavfsizlik teshigi yopiladi va hujum o‘tmaydi
::end

:::simpler
Yangilanish faqat yangi bezak qo‘shish uchun emas. Eng muhimi, u dasturdagi topilgan yashirin teshiklarni yamab, hujumchilar kiradigan yo‘lni yopib qo‘yadi.
:::

:::question
prompt: Telefon va kompyuterda xavfsizlik yangilanishlarini vaqtida o‘rnatish nima uchun muhim?
options:
  - Qurilmaning plastik korpusini jismonan mustahkamlash uchun
  - Dastur va tizimda topilgan xavfsizlik zaifliklarini yopish uchun
  - Barcha saqlangan rasmlarni avtomatik o‘chirib yuborish uchun
  - Internet provayderini bepul almashtirish uchun
answer: Dastur va tizimda topilgan xavfsizlik zaifliklarini yopish uchun
explanation: Dastur yangilanishi qurilmaning jismoniy korpusiga ta'sir qilmaydi, rasmlaringizni o‘chirmaydi va internet provayderini almashtirmaydi. Uning asosiy vazifasi topilgan xavfsizlik xato va zaifliklarini tuzatishdir.
:::

## Vazifa 2: Qayerdan yangilash xavfsiz?

Yangilanish juda muhim, lekin uni **qayerdan olish** undan ham muhimroq. Firibgarlar odamlarning «yangilash kerak» degan odatidan foydalanib, begona saytlarda vahimali soxta oynalar chiqarishadi: *«DIQQAT! Brauzeringiz eskirgan! Hoziroq `brauzer_yangila.zip.exe` faylini yuklab oling!»*.

Bu oynalarning hech biri haqiqiy yangilanish emas — ular [[zararli-dastur]] tarqatadigan tuzoqdir. Haqiqiy brauzer, operatsion tizim yoki antivirus hech qachon tasodifiy yangiliklar, film yoki o‘yin saytidagi qalqib chiquvchi (pop-up) oyna orqali `.exe` yoki `.apk` fayl yuklashni talab qilmaydi.

Xavfsiz yangilashning faqat uchta ishonchli manbasi bor: (1) operatsion tizimning o‘z rasmiy «Sozlamalar -> Yangilanish» bo‘limi; (2) rasmiy ilovalar do‘koni; (3) dasturning o‘z ichidagi «Dastur haqida / Yangilanishni tekshirish» menyusi. Yana bir keng tarqalgan xato — «bepul buzilgan (cracked) o‘yin yoki dastur» yuklab olish. Bunday norasmiy fayllar ko‘pincha ichiga yashirin zararli kod qo‘shilgan bo‘ladi va avtomatik yangilanish ham olmaydi.

::scene file
name: brauzer_yangila.zip.exe
looks: Rasmiy yangilanish arxivi
really: Noma'lum dastur fayli
note: Yangilanishni begona saytdagi oynadan emas, faqat dasturning o‘z sozlamasidan o‘rnating.
::end

:::simpler
Notanish saytda «dasturingiz eskirgan, mana buni yuklang» degan oyna chiqsa, darhol yoping. Haqiqiy yangilanish faqat qurilmangizning o‘z sozlamalari va rasmiy do‘kondan keladi.
:::

:::question
prompt: Film yoki yangiliklar saytida «Brauzeringiz eskirgan, `yangila.exe` faylini yuklang» degan oyna chiqsa nima qilasiz?
options:
  - Faylni darhol yuklab olib, ishga tushirasiz
  - Havolani do‘stlaringizga yuborib, ularga ham yangilatirasiz
  - Soxta oynani yopib, brauzerning o‘z rasmiy sozlamalaridan yangilanish bor-yo‘qligini tekshirasiz
  - Fayl nomini `yangila.pdf` deb o‘zgartirib ochib ko‘rasiz
answer: Soxta oynani yopib, brauzerning o‘z rasmiy sozlamalaridan yangilanish bor-yo‘qligini tekshirasiz
explanation: Begona saytdan `.exe` yuklash zararli dastur olib kiradi, havolani tarqatish do‘stlarni xavfga qo‘yadi, fayl nomini `.pdf` qilish esa uning ichki kodini zararsizlantirmaydi. Yangilanish faqat rasmiy sozlamadan tekshiriladi.
:::

## Vazifa 3: Zaxira nusxa va 3-2-1 qoidasi

Hatto eng ehtiyotkor odamning ham qattiq diski kutilmaganda ishdan chiqishi, noutbugi suvga tushishi, telefoni yo‘qolishi yoki qurilmasiga [[tovlamachi-dastur]] tushishi mumkin. Bunday paytda sizning oylar davomida yozgan loyihalaringiz va oilaviy suratlaringizni faqat oldindan olingan [[zaxira-nusxa]] (backup) qutqarib qoladi.

Dunyo bo‘yicha xavfsizlik mutaxassislari eng sodda va ishonchli qoidani — **3-2-1 qoidasini** qo‘llashadi. Bu qoida uchta raqamdan iborat: muhim [[fayl|fayllaringizning]] kamida **3 ta** nusxasi bo‘lsin (asl fayl + 2 ta zaxira); ular kamida **2 xil** saqlash vositasida tursin (masalan, noutbuk diski va tashqi fleshka/disk yoki ishonchli bulut); va kamida **1 ta** nusxa kompyuterdan **alohida uzilgan (oflayn)** yoki boshqa joyda saqlansin.

Nima uchun kamida bitta nusxa kompyuterga doimiy ulanib turmasligi kerak? Chunki agar kompyuterga tovlamachi dastur tushsa, u kompyuterdagi fayllarni ham, unga o‘sha paytda ulangan fleshka va avtomatik sinxronlanadigan papkalarni ham [[shifrlash|shifrlab]] qulflab qo‘yadi. Kompyuterdan chiqarib qo‘yilgan fleshkaga esa hech qanday zararli dastur yeta olmaydi!

::steps
- title: 1. Uchta nusxa (3)
  body: Muhim faylning asl nusxasi va undan tashqari ikkita qo‘shimcha zaxira nusxasi bo‘lsin.
- title: 2. Ikki xil vosita (2)
  body: Masalan, biri noutbukda, ikkinchisi tashqi fleshka/qattiq diskda yoki himoyalangan bulutda tursin.
- title: 3. Biri uzilgan holda (1)
  body: Kamida bitta nusxa kompyuterga doimiy ulanmagan holda (oflayn) saqlansin — shunda zararli dastur unga tegolmaydi.
::end

:::simpler
Muhim loyiha va rasmlarni bitta joyda qoldirmang. Nusxasini fleshkaga ko‘chirib, ish tugagan zahoti fleshkani kompyuterdan chiqarib javonga qo‘ying.
:::

:::question
prompt: 3-2-1 qoidasiga ko‘ra nima uchun zaxira nusxaning kamida bittasi kompyuterga doimiy ulanmagan (oflayn) holda saqlanishi kerak?
options:
  - Tovlamachi dastur kompyuterga tushsa, uzilgan zaxira nusxa shifrlanmasdan omon qoladi
  - Fleshka doim ulanib tursa, barcha o‘zbekcha matnlar o‘zgarib ketadi
  - Uzilgan fleshka ichidagi fayllar hajmi o‘n barobar kichrayadi
  - Internetga ulangan fleshkalar avtomatik yangilanish o‘rnatadi
answer: Tovlamachi dastur kompyuterga tushsa, uzilgan zaxira nusxa shifrlanmasdan omon qoladi
explanation: Fleshkani uzish fayl tilini ham, hajmini ham o‘zgartirmaydi va yangilanish o‘rnatmaydi. Tovlamachi dastur ulangan barcha disklarni qulflay olgani uchun uzilgan oflayn nusxa yagona kafolatlangan najotdir.
:::

## Vazifa 4: Oddiy ko‘chirish va haqiqiy zaxira farqi

Yangi o‘rganuvchilar juda tez-tez bitta xato qilishadi: muhim `loyiha.pptx` faylini o‘sha kompyuterning o‘zida «Hujjatlar» papkasidan «Ish stoli» papkasiga nusxalab qo‘yib, «mana, zaxira qildim!» deyishadi. Yoki bitta qattiq diskni `C:` va `D:` qismlariga bo‘lib, ikkinchisiga nusxalashadi.

Bu **haqiqiy zaxira nusxa emas**. Nega? Chunki ikkala papka ham bitta jismoniy diskda va bitta kompyuter ichida turibdi. Agar disk kuysa, noutbuk o‘g‘irlansa yoki tizimga tovlamachi dastur kirsa, «Hujjatlar» ham, «Ish stoli» ham, `D:` diski ham bir soniyada birga yo‘qoladi.

Haqiqiy zaxira nusxa boshqa jismoniy qurilmada (tashqi disk, fleshka) yoki alohida bulutli xotirada bo‘lishi kerak. Shuningdek, zaxira nusxa olishni har yilda bir marta emas, muhim loyiha ustida ishlaganda har hafta yoki katta o‘zgarishdan keyin muntazam bajarish odatini shakllantiring.

::compare
leftTitle: Shu diskda nusxalash
rightTitle: Alohida zaxira nusxa
rows:
  - label: Disk ishdan chiqsa
    left: Ikkala papkadagi nusxa ham yo‘qoladi
    right: Tashqi diskdagi nusxa saqlanib qoladi
    diff: true
  - label: Tovlamachi dastur tushsa
    left: Kompyuterdagi barcha papkalar qulflanadi
    right: Uzilgan zaxira omon qoladi
    diff: true
  - label: Noutbuk yo‘qolsa yoki buzilsa
    left: Hamma mehnat abadiy ketadi
    right: Yangi qurilmaga osongina tiklanadi
    diff: true
::end

:::simpler
Bitta ryukzakning ikki cho‘ntagiga nusxa solish xavfsiz emas — ryukzak yo‘qolsa ikkalasi ham ketadi. Zaxirani alohida joyda va alohida qurilmada saqlang.
:::

:::question
prompt: Quyidagilardan qaysi biri maktab loyihasi uchun haqiqiy zaxira nusxa hisoblanadi?
options:
  - Faylni o‘sha noutbukning Ish stoli papkasiga qayta nusxalash
  - Faylni tashqi fleshkaga ko‘chirib, so‘ng fleshkani kompyuterdan uzib xavfsiz joyda saqlash
  - Fayl nomini `loyiha_muhim_ochirma.pptx` deb o‘zgartirib qo‘yish
  - Faylni xuddi shu diskdagi `D:` bo‘limiga ko‘chirib qo‘yish
answer: Faylni tashqi fleshkaga ko‘chirib, so‘ng fleshkani kompyuterdan uzib xavfsiz joyda saqlash
explanation: Xuddi shu diskdagi boshqa papka yoki `D:` bo‘limiga ko‘chirish va nomini o‘zgartirish disk buzilganda yoki tovlamachi dastur tushganda yordam bermaydi. Haqiqiy zaxira alohida va uzilgan tashuvchida saqlanadi.
:::

## Vazifa 5: Tovlamachi dastur (ransomware) qanday ishlaydi?

Senariyda Farruxning barcha hujjatlari kutilmaganda qulflanib qoldi. Bunga sabab bo‘ladigan zararli dastur [[tovlamachi-dastur]] (ransomware) deb ataladi. U ichkarida qanday ishlaydi?

Avval tovlamachi dastur qurilmaga biror zaif eshikdan kiradi — ko‘pincha yangilanmagan eski dasturdagi [[zaiflik]] orqali, [[fishing]] xatidagi `.pdf.exe` ilovasi orqali yoki norasmiy saytdan yuklangan «bepul buzilgan» dastur orqali. Ishga tushgach, u kompyuterdagi hujjatlar, rasmlar, taqdimotlar va ulangan barcha fleshka/tarmoq papkalarini qidirib topadi.

So‘ng u kuchli [[shifrlash]] yordamida har bir faylni yashirin kalit bilan qulflaydi (ko‘pincha fayl oxiriga g‘alati `.locked` kabi qo‘shimcha qo‘shadi) va ekranga pul talab qiluvchi oyna chiqaradi. Eng muhim qoida: **jinoyatchilarga hech qachon pul to‘lamang!** To‘lov qilsangiz ham ular fayllarni qaytarib ochib berishiga hech qanday kafolat yo‘q — aksincha, ular sizni yana pul beradigan nishon deb belgilab qo‘yishadi. Tovlamachi dasturga qarshi yagona haqiqiy davo — oldindan **yangilanish + oflayn zaxira nusxa**dir.

::diagram flow
- Soxta fayl yoki yangilanmagan zaiflik orqali tizimga kiradi
- Kompyuter va ulangan disklardagi hujjatlarni topib shifrlaydi
- Ekranda pul talab qiluvchi vahimali oyna ko‘rsatadi
- Oflayn zaxira nusxa bo‘lsa — tizim tozalanib fayllar bepul tiklanadi
::end

:::simpler
Tovlamachi dastur — bu xonangizga kirib hamma daftarlaringizni qulfli sandiqqa solib, kalit uchun pul so‘raydigan o‘g‘ri. Agar daftarlaringizning nusxasi boshqa xonada (uzilgan fleshkada) bo‘lsa, uning shantaji ishlamaydi.
:::

:::question
prompt: Tovlamachi dastur (ransomware) kompyuterdagi fayllarni qulflab pul talab qilganda nima uchun pul to‘lash noto‘g‘ri qaror hisoblanadi?
options:
  - Pul to‘lasangiz ham jinoyatchilar fayllarni qaytarib berishiga hech qanday kafolat yo‘q va bu yangi hujumlarni rag‘batlantiradi
  - Chunki tovlamachi dastur pul olgach internet tezligini pasaytirib qo‘yadi
  - Chunki banklar faqat tungi soatlarda ishlaydi
  - Chunki qulflangan faylning kengaytmasini `.txt` qilib o‘zgartirsangiz o‘zi ochilib ketadi
answer: Pul to‘lasangiz ham jinoyatchilar fayllarni qaytarib berishiga hech qanday kafolat yo‘q va bu yangi hujumlarni rag‘batlantiradi
explanation: Fayl kengaytmasini o‘zgartirish shifrlangan faylni ochmaydi, internet tezligi yoki bank vaqti ham sabab emas. Jinoyatchilarga pul to‘lash fayllar qaytishini kafolatlamaydi — haqiqiy himoya oldindan olingan oflayn zaxira nusxadir.
:::

## Vazifa 6: Zaxira nusxani sinash va bulutli xotira xavfsizligi

Ko‘pchilik zaxira nusxa olishni boshlaydi, lekin ikkita muhim bosqichni unutib qo‘yadi. Birinchisi — **zaxira nusxani tekshirish**. Odamlar fleshkaga bir marta fayl tashlab qo‘yib, bir yil qaramaydi; falokat bo‘lganda esa fleshka buzilgani yoki fayl chala ko‘chgani ma'lum bo‘ladi. Mutaxassislar orasida maqol bor: *«Tekshirilmagan zaxira — zaxira emas»*. Oyda bir marta fleshkani ulab, bir-ikkita muhim fayl chindan ham ochilishini tekshirib turing.

Ikkinchisi — **bulutli zaxira xavfsizligi**. Bulutli xotira (cloud drive) juda qulay, chunki noutbuk yo‘qolsa ham fayllaringiz boshqa qurilmadan ochiladi. Ammo bulut hisobingizda zaif [[parol]] tursa va [[ikki-bosqichli-himoya]] yoqilmagan bo‘lsa, hujumchi barcha zaxira fayllaringizni o‘qishi yoki o‘chirib tashlashi mumkin. Shuningdek, nima narsani zaxiralash kerakligini ham ajrating: dasturlarni keyin qayta o‘rnatish mumkin, eng avval qayta tiklab bo‘lmaydigan narsalarni — maktab loyihalari, shaxsiy kodlar, hujjatlar va oilaviy suratlarni zaxiralang.

::diagram tree
id: zaxira-tizimi
title: Ishonchli zaxira tizimi
description: Yaxshi zaxira rejasi nima, qayerda va qanday tekshirilishini aniq belgilaydi.
children:
  - id: nima-zaxira
    title: Nimani zaxiralash kerak
    description: Qayta yuklab bo‘lmaydigan fayllar — loyihalar, insholar, kodlar va oilaviy suratlar.
  - id: qayerda-zaxira
    title: Ikki xil manzil
    description: Biri kuchli parol va 2FA li bulutda, ikkinchisi uzib qo‘yiladigan tashqi fleshkada.
  - id: sinov-zaxira
    title: Muntazam sinov
    description: Har oy bir nechta zaxira faylini ochib, buzilmaganini va to‘liq ko‘chganini tekshiring.
::end

:::simpler
Zaxira qutisiga hujjat solib qo‘yishning o‘zi yetmaydi — vaqti-vaqti bilan qutini ochib qog‘ozlar nam tortib buzilmaganini tekshirib turish kerak.
:::

:::question
prompt: Nima uchun mutaxassislar «tekshirilmagan zaxira nusxa — haqiqiy zaxira emas» deyishadi?
options:
  - Chunki fleshka yoki bulutdagi nusxa chala ko‘chgan yoki buzilgan bo‘lishi mumkin va buni faqat oldindan ochib sinab ko‘rish orqali bilasiz
  - Chunki har bir zaxira fayli har kuni o‘zidan-o‘zi parolga aylanib qoladi
  - Chunki zaxira nusxani ochmasangiz, kompyuter uni virus deb o‘chirib yuboradi
  - Chunki zaxira nusxa faqat bitta kun davomida ishlaydi
answer: Chunki fleshka yoki bulutdagi nusxa chala ko‘chgan yoki buzilgan bo‘lishi mumkin va buni faqat oldindan ochib sinab ko‘rish orqali bilasiz
explanation: Zaxira fayllari o‘zidan-o‘zi parolga aylanmaydi, virus deb o‘chirilmaydi va bir kunda eskirib qolmaydi. Asosiy sabab — ko‘chirishda xato bo‘lgan yoki fleshka shikastlangan bo‘lsa, buni falokatdan oldin sinab ko‘rib aniqlash zarur.
:::

## Vazifa 7: Kichik ish: Tovlamachi dastur chiqqanda tezkor harakat

Tasavvur qiling, informatika to‘garagidagi umumiy noutbukda kutilmaganda qizil ekran chiqdi: *«Barcha fayllaringiz shifrlangan! 2 soat ichida pul yuboring!»*. Noutbuk hozir maktab Wi-Fi tarmog‘iga ulangan, uning yon portiga esa jamoaning loyiha fleshkasi tiqilib turibdi.

::scene monitor
title: Noutbuk xavfsizlik holati
time: "16:15"
metric: Shifrlanayotgan fayllar soni
from: 5
to: 420
alert: "Ogohlantirish: Hujjatlar papkasida ommaviy shifrlash aniqlandi"
action: Wi-Fi o‘chirildi va tashqi fleshka darhol ajratildi
result: Tarmoqdagi boshqa kompyuterlar zararlanishdan saqlab qolindi.
::end

Bu vaziyatda har bir soniya muhim! Yangi o‘rganuvchilar vahimaga tushib, ekran ko‘rsatmasiga binoan pul yuborish yo‘lini qidirishadi yoki zararlangan fleshkani boshqa kompyuterga ulab tekshirib ko‘rmoqchi bo‘lishadi — bu esa zararli dasturni boshqa kompyuterlarga ham tarqatadi.

To‘g‘ri mudofaa ketma-ketligi: (1) darhol internet/Wi-Fi ni o‘chiring va tarmoq kabelini uzing (hujum boshqa kompyuterlarga va bulutga o‘tmasin); (2) ulangan tashqi fleshkani ehtiyotkorlik bilan ajrating va uni tozalanmaguncha boshqa sog‘lom kompyuterga ulamang; (3) hech qachon pul to‘lamang; (4) darhol informatika ustoziga yoki ota-onangizga xabar bering; (5) mutaxassis yordamida tizimni to‘liq tozalab qayta o‘rnating va so‘nggi toza oflayn zaxira nusxadan fayllarni tiklang.

::steps
- title: 1. Tarmoqdan darhol uzing
  body: Wi-Fi ni o‘chiring va internet kabelini sug‘uring — zararli dastur boshqa kompyuterlarga o‘tmasin.
- title: 2. Zararlangan fleshkani boshqa joyga ulamang
  body: Ulangan fleshkani chiqaring, lekin uni tekshirmasdan sog‘lom kompyuterga tiqmang.
- title: 3. Pul to‘lamang va kattalarga ayting
  body: Shantajga uchmang; darhol ustoz yoki ota-onangizni chaqiring.
- title: 4. Tozalab zaxiradan tiklang
  body: Tizim to‘liq tozalangandan so‘ng avvaldan uzib qo‘yilgan toza oflayn zaxira nusxadan fayllarni qaytaring.
::end

:::simpler
Yong‘in chiqqanda avval eshikni yopib olov boshqa xonaga o‘tishini to‘xtatasiz. Tovlamachi dasturda ham avval Wi-Fi ni o‘chiring, kattalarni chaqiring, pul to‘lamang va toza zaxiradan tiklang.
:::

:::question
prompt: Kompyuterda tovlamachi dastur fayllarni qulflayotganini sezgan zahoti ENG BIRINCHI qaysi chora ko‘rilishi kerak?
options:
  - Zarar boshqa kompyuterlar va bulutga tarqalmasligi uchun Wi-Fi va tarmoqni darhol uzish
  - Ulangan fleshkani olib, boshqa sinfdoshning noutbugiga ulab fayllarni tekshirish
  - Shantaj oynasidagi hisob raqamiga tezda pul o‘tkazish
  - Oynani yashirib qo‘yib, hech kimga aytmasdan kompyuterda ishlashda davom etish
answer: Zarar boshqa kompyuterlar va bulutga tarqalmasligi uchun Wi-Fi va tarmoqni darhol uzish
explanation: Fleshkani sog‘lom kompyuterga ulash zararli dasturni tarqatadi, pul o‘tkazish fayllar qaytishini kafolatlamaydi, yashirish esa zararni kattalashtiradi. Eng birinchi qadam — tarmoqdan uzib cheklash (containment) va kattalarga xabar berishdir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Yangilanish va zaxira nusxa — kiberxavfsizlikdagi ikkita bir-birini to‘ldiruvchi qalqon: **[[yangilanish]]** [[zaiflik|zaifliklarni]] yopib hujumning oldini oladi, **[[zaxira-nusxa]]** esa hatto disk buzilsa yoki [[tovlamachi-dastur]] tushsa ham mehnatingizni saqlab qoladi.

Esda tuting: yangilanishlarni faqat rasmiy sozlamalar va rasmiy ilovalar do‘konidan o‘rnating, begona saytlardagi «brauzeringiz eskirgan» oynalariga ishonmang. Muhim fayllaringiz uchun 3-2-1 qoidasiga amal qiling — kamida bitta nusxa uzilgan oflayn tashuvchida tursin va uni vaqti-vaqti bilan ochib sinab ko‘ring. Shu bilan siz 0-daraja yo‘lining barcha asosiy ko‘nikmalarini egalladingiz!

::compare
leftTitle: Hujumdan oldingi himoya (Yangilanish)
rightTitle: Falokatdan keyingi najot (Zaxira)
rows:
  - label: Asosiy vazifasi
    left: Dasturdagi xavfsizlik teshiklarini yopish
    right: Yo‘qolgan yoki qulflangan fayllarni tiklash
    diff: true
  - label: To‘g‘ri usuli
    left: Rasmiy sozlamalar orqali avtomatik yangilash
    right: 3-2-1 qoidasi (kamida 1 ta uzilgan oflayn nusxa)
    diff: true
  - label: Eng katta xato
    left: Begona saytdan soxta yangilanish yuklash
    right: Nusxani faqat shu diskning boshqa papkasida saqlash
    diff: true
::end

:::simpler
Yangilanish — uyingizning singan derazasini vaqtida tuzatish. Zaxira nusxa — muhim hujjatlarning nusxasini alohida xavfsiz joyda saqlash. Ikkalasi birga bo‘lsa, xotirjam bo‘lasiz.
:::

:::question
prompt: Quyidagi rejalardan qaysi biri yangilanish va zaxira nusxa qoidalariga TO‘LIQ mos keladi?
options:
  - Tizim va brauzerda rasmiy avtomatik yangilanishlarni yoqish, muhim loyihalarni esa ham 2FA li bulutda, ham kompyuterdan uzib saqlanadigan fleshkada zaxiralab, har oy tekshirib turish
  - Yangilanishlarni bir yilga o‘chirib qo‘yish, fayllarni esa Ish stolida ikki marta nusxalab saqlash
  - Yangilanishlarni har qanday yangiliklar saytidagi qalqib chiquvchi oynadan yuklab olib o‘rnatish
  - Zaxira fleshkasini yil bo‘yi noutbukdan chiqarmasdan ulangan holda ushlab turish
answer: Tizim va brauzerda rasmiy avtomatik yangilanishlarni yoqish, muhim loyihalarni esa ham 2FA li bulutda, ham kompyuterdan uzib saqlanadigan fleshkada zaxiralab, har oy tekshirib turish
explanation: Yangilanishni kechiktirish va Ish stolida nusxalash himoya bermaydi, begona saytdan yangilanish yuklash zararli dastur keltiradi, doim ulangan fleshka esa tovlamachi dasturda birga shifrlanadi. Faqat rasmiy yangilanish + tekshirilgan 3-2-1 oflayn zaxira to‘liq himoya beradi.
:::
