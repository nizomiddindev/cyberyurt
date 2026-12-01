---
id: insidentga-javob
title: Insidentga javob berish
pathId: kiber-izquvar
pathTitle: Kiber izquvar
pathOrder: 6
moduleId: dalillar
moduleTitle: Dalillarni o‘qish
moduleOrder: 1
lessonOrder: 1
prerequisites:
  - soc-nima
  - log-oqish
hasTerminal: true
---

## Senariy

Seshanba kuni soat 14:20 da maktab o‘quv portalining xavfsizlik ekrani birdan qizil signal berdi. Birgina foydalanuvchi hisobidan odatda kuniga 3-4 ta darslik ochilar edi, ammo hozir bir daqiqada yuzlab fayl yuklab olinmoqda:

::scene monitor
title: O‘quv portali xavfsizlik markazi
time: "14:20"
metric: Bir hisobdan yuklab olingan fayllar (1 daqiqada)
from: 4
to: 240
alert: "Ogohlantirish: 198.51.100.77 manzilidan 240 ta fayl yuklab olindi"
action: Tahlilchi 6 bosqichli insidentga javob rejasini ishga tushirdi
result: Hisob vaqtincha bloklandi, dalillar saqlandi, zarar to‘xtatildi.
::end

Hujum sodir bo‘lganda vahimaga tushib, darhol kompyuterni o‘chirib qo‘yish yoki hamma fayllarni tozalab tashlash ko‘pincha eng muhim dalillarni yo‘qotadi. Bu darsda xalqaro amaliyotda qo‘llaniladigan [[insidentga-javob]] jarayonining olti bosqichini va terminalda dalillarni qanday muhrlashni o‘rganasiz.

## Vazifa 1: Insidentga javobning 6 bosqichi nima uchun kerak?

Har qanday g‘alati hodisa darhol kiberhujum bo‘lavermaydi: ba'zan foydalanuvchi parolini unutadi yoki elektr uziladi. Haqiqiy xavfsizlik qoidasi buzilgan, ruxsatsiz kirish yoki ma'lumot o‘g‘irlash sodir bo‘lgan hodisa [[insident]] deb ataladi. Bunday paytda tartibsiz harakat qilmaslik uchun xavfsizlik jamoalari ([[soc]] va insident javobgarlari) olti bosqichli [[insidentga-javob]] rejasiga amal qilishadi.

Bu olti bosqich mantiqiy ketma-ketlikda qurilgan:
1. **Tayyorgarlik (Preparation)** — hujum boshlanishidan avval bajariladi: zaxira nusxa olish, loglarni yoqish, aloqa ro‘yxatini va asboblarni tayyorlab qo‘yish.
2. **Aniqlash (Identification)** — g‘alati signal yolg‘onmi yoki haqiqiy hujummi ekanini loglar orqali tasdiqlash.
3. **Cheklash (Containment)** — zararlangan qurilma yoki hisobni ajratib, hujum boshqa tizimlarga o‘tishini to‘xtatish.
4. **Yo‘qotish (Eradication)** — hujumning tub sababini (zararli fayl, o‘g‘irlangan parol, yopilmagan zaiflik) butunlay olib tashlash.
5. **Tiklash (Recovery)** — toza zaxira nusxadan tizimni xavfsiz ishga qaytarish va diqqat bilan kuzatish.
6. **Saboq olish (Lessons Learned)** — hisobot yozish va kelajakda bunday hujum takrorlanmasligi uchun himoyani kuchaytirish.

Yangi boshlovchilar ko‘p qiladigan xato — birinchi bosqich bo‘lgan «Tayyorgarlik»ni e'tiborsiz qoldirishdir. Agar hujumdan oldin loglar yoqilmagan va [[zaxira-nusxa]] olinmagan bo‘lsa, hujum paytida izquvar ko‘r-ko‘rona ishlashga majbur bo‘ladi.

::steps
- title: 1. Tayyorgarlik (Preparation)
  body: Hujumdan oldin loglarni yoqish, zaxira nusxa olish va javob rejasini tayyorlash.
- title: 2. Aniqlash (Identification)
  body: Ogohlantirishlarni va loglarni tekshirib, haqiqiy insident va uning ko‘lamini aniqlash.
- title: 3. Cheklash (Containment)
  body: Zararlangan kompyuter yoki hisobni tarmoqdan ajratib, tarqalishni darhol to‘xtatish.
- title: 4. Yo‘qotish (Eradication)
  body: Zararli dasturni o‘chirish, parollarni almashtirish va zaiflikni yopish.
- title: 5. Tiklash (Recovery)
  body: Tizimni toza holatda qayta ishga tushirish va takroriy hujum yo‘qligini kuzatish.
- title: 6. Saboq olish (Lessons Learned)
  body: Nima yaxshi ishlagani va nimani yaxshilash kerakligini yozib, himoyani kuchaytirish.
::end

:::simpler
Olti bosqich uydagi yong‘in xavfsizligiga o‘xshaydi: oldindan o‘t o‘chirgich olib qo‘yish (tayyorgarlik), tutunni payqash (aniqlash), eshiklarni yopib olovni to‘sish (cheklash), olovni o‘chirish (yo‘qotish), xonani ta'mirlash (tiklash) va nega yong‘in chiqqanini tahlil qilish (saboq olish).
:::

:::question
prompt: Insidentga javobning qaysi bosqichi kiberhujum sodir bo‘lishidan oldin bajariladi?
options:
  - Yo‘qotish (Eradication)
  - Tayyorgarlik (Preparation)
  - Tiklash (Recovery)
  - Cheklash (Containment)
answer: Tayyorgarlik (Preparation)
explanation: Cheklash, yo‘qotish va tiklash hujum aniqlangandan keyin bajariladi. Tayyorgarlik esa oldindan — loglarni yoqish, zaxira nusxalar yaratish va jamoa rejasini tuzib qo‘yish bosqichidir.
:::

## Vazifa 2: Aniqlash va dastlabki dalillarni yig‘ish

Hujum haqida signal kelganda birinchi vazifa — taxmin qilmasdan, dalilga qarab hodisani tasdiqlashdir. Buning uchun tahlilchi [[log]] fayllarini ko‘radi va [[buzilish-belgisi|buzilish belgilarini]] (IOC — Indicator of Compromise) qidiradi. Masalan, begona [[ip-manzil]], qisqa vaqtda takrorlangan xato parollar va shubhali fayl yuklab olishlari muhim belgilar hisoblanadi.

Keling, o‘ng tomondagi [[terminal|terminalda]] maktab portalining kichik voqea jurnalini yaratib, undagi xato kirish urinishlarini sanab ko‘ramiz. Avval buyruqlar qanday natija berishini kuzating:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "14:18 FAIL ali 198.51.100.77" > hodisa.log
    note: birinchi xato urinish yozildi
  - cmd: echo "14:19 FAIL ali 198.51.100.77" >> hodisa.log
    note: ikkinchi xato urinish qo‘shildi
  - cmd: echo "14:20 OK ali 198.51.100.77" >> hodisa.log
    note: muvaffaqiyatli kirish qayd etildi
  - cmd: echo "14:21 DLOAD ali 198.51.100.77" >> hodisa.log
    note: fayl yuklab olish yozuvi qo‘shildi
  - cmd: grep FAIL hodisa.log | wc -l
    out: "2"
    note: xato urinishlar soni aniqlandi
::end

Bu to‘rt qatorda butun voqea zanjiri ko‘rinib turibdi: bitta begona IP manzildan (`198.51.100.77`) ikki marta xato kirish (`FAIL`), keyin kirish muvaffaqiyatli bo‘lgan (`OK`) va bir daqiqadan so‘ng fayl yuklab olish (`DLOAD`) boshlangan. Amaliyotda tahlilchi bu belgilarni darhol yozib oladi: qaysi hisob zararlangan (`ali`), hujum qaysi IP dan kelgan (`198.51.100.77`) va qaysi daqiqada boshlangan (`14:18`). Boshlovchilar qiladigan xato — faqat bitta qatorga qarab «bu oddiy kirish ekan» deb o‘tib ketishdir. Har doim voqeadan oldingi va keyingi qatorlarni birga o‘qing, shunda hujumning to‘liq manzarasi aniq ko‘rinadi.

:::simpler
Aniqlash bosqichi — bu shifokor davolashni boshlashdan oldin haroratni o‘lchab, aniq tashxis qo‘yishiga o‘xshaydi. Avval logda nima bo‘lganini aniq ko‘rib olamiz.
:::

:::terminal-task
instruction: Terminalda `echo "14:18 FAIL ali 198.51.100.77" > hodisa.log`, `echo "14:19 FAIL ali 198.51.100.77" >> hodisa.log`, `echo "14:20 OK ali 198.51.100.77" >> hodisa.log` va `echo "14:21 DLOAD ali 198.51.100.77" >> hodisa.log` buyruqlari bilan jurnal yarating, so‘ng `grep FAIL hodisa.log | wc -l` buyrug‘ini bajaring.
matchCommand: (?:^|\|\s*)wc\s+-l$
checkFile: ~/hodisa.log
:::

## Vazifa 3: Cheklash (Containment) — qisqa muddatli va uzoq muddatli

Insident tasdiqlangach, eng shoshilinch qadam — [[cheklash]]. Uning maqsadi hujumni darhol to‘xtatish va boshqa kompyuterlarga o‘tishiga yo‘l qo‘ymaslikdir. Cheklash odatda ikki darajada olib boriladi: **qisqa muddatli** (tezkor) va **uzoq muddatli**.

Qisqa muddatli cheklash bir necha daqiqada bajariladi: masalan, hujum kelayotgan `198.51.100.77` IP manzilini bloklash, buzilgan `ali` hisobini vaqtincha to‘xtatish yoki zararlangan kompyuterni Wi-Fi va tarmoq kabelidan uzish. Uzoq muddatli cheklash esa tizim vaqtincha xavfsiz ishlashda davom etishi uchun vaqtinchalik qoidalar qo‘yish, zararlangan serverni alohida tarmoq qismiga o‘tkazish va barcha boshqa hisoblarda shubhali sessiyalarni tekshirishni o‘z ichiga oladi.

Juda muhim qoida va keng tarqalgan xato: ko‘p boshlovchilar zararlangan kompyuterni darhol elektrdan sug‘urib o‘chirib qo‘yish kerak deb o‘ylashadi. Aslida **tarmoqdan uzish** (kabelni chiqarish yoki Wi-Fi ni o‘chirish) elektrdan o‘chirishdan ancha afzalroq! Nima uchun? Chunki kompyuterni o‘chirsangiz, tezkor xotirada (RAM) turgan hujumchi dasturlari va ochiq ulanish izlari bir soniyada yo‘qolib ketadi. Tarmoqdan uzilganda esa hujumchi boshqa mashinalarga o‘tolmaydi, lekin tezkor xotiradagi dalillar mutaxassislar tahlil qilishi uchun to‘liq saqlanib qoladi.

::compare
leftTitle: Tarmoqdan uzish (To‘g‘ri cheklash)
rightTitle: Elektrdan sug‘urib o‘chirish (Xato)
rows:
  - label: Hujum tarqalishi
    left: Darhol to‘xtaydi
    right: To‘xtaydi
    diff: false
  - label: Tezkor xotira (RAM) dalillari
    left: Saqlanib qoladi, tahlil qilish mumkin
    right: Bir soniyada butunlay yo‘qoladi
    diff: true
  - label: Zararli jarayon izlari
    left: Mutaxassis ko‘ra oladi
    right: Qayta tiklab bo‘lmaydi
    diff: true
::end

:::simpler
Cheklash paytida kompyuterni elektrdan o‘chirish — jinoyat joyini tekshirmasdan polni yuvib tashlashga o‘xshaydi. Avval eshikni yoping (tarmoqdan uzing), izlar esa joyida qolsin.
:::

:::question
prompt: Zararlangan kompyuterni cheklash bosqichida elektrdan sug‘urib o‘chirish o‘rniga tarmoqdan uzish nima uchun afzalroq?
options:
  - Chunki tarmoqdan uzilganda hujum tarqalishi to‘xtaydi, shu bilan birga tezkor xotiradagi (RAM) muhim dalillar saqlanib qoladi
  - Chunki elektrdan o‘chirilsa monitor rangi o‘zgarib qoladi
  - Chunki tarmoqdan uzilgan kompyuter o‘z-o‘zidan virusni o‘chirib tashlaydi
  - Chunki tarmoq kabeli elektrdan ko‘ra ko‘proq quvvat beradi
answer: Chunki tarmoqdan uzilganda hujum tarqalishi to‘xtaydi, shu bilan birga tezkor xotiradagi (RAM) muhim dalillar saqlanib qoladi
explanation: Tarmoqdan uzish virusni o‘zi o‘chirmaydi, lekin zararli dasturning boshqa qurilmalarga va hujumchi serveriga chiqishini to‘sadi, ayni paytda RAM dagi vaqtinchalik dalillarni izquvarlar uchun saqlab qoladi.
:::

## Vazifa 4: Dalil zanjiri va xesh bilan butunlikni muhrlash

Raqamli tergovda ([[forensika]]) bitta qat'iy qoida bor: **asl dalilga hech qachon o‘zgartirish kiritilmaydi**. Tahlilchi avval dalil faylining nusxasini oladi va uning [[sha256]] [[xesh|xeshini]] hisoblab qayd daftariga yozib qo‘yadi. Bu tartib [[dalil-zanjiri]] (Chain of Custody) deb ataladi.

Nima uchun xesh kerak? Chunki fayl ichida bitta bo‘sh joy yoki bitta harf o‘zgarsa ham, uning SHA-256 xeshi butunlay boshqacha chiqadi. Agar bir haftadan keyin rahbariyat yoki sud «bu log faylini kimdir keyinchalik tahrirlamaganiga qanday ishonch bor?» deb so‘rasa, faylning xeshi qayta hisoblanadi va birinchi kungi xesh bilan solishtiriladi. Ikkalasi bir xil chiqsa, dalilning [[butunlik|butunligi]] 100 foiz isbotlanadi.

Keling, oldingi vazifada yaratgan `hodisa.log` faylining xeshini `sha256sum` buyrug‘i bilan hisoblab muhrlaymiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: sha256sum hodisa.log
    out: 1704522075d1d02845c5eddd85843f5baf8afdee82388c499fb52aca8bbd5645  hodisa.log
    note: dalilning noyob SHA-256 barmoq izi olindi
  - cmd: sha256sum hodisa.log > dalil.sha256
    note: xesh alohida hisobot fayliga saqlandi
  - cmd: cat dalil.sha256
    out: 1704522075d1d02845c5eddd85843f5baf8afdee82388c499fb52aca8bbd5645  hodisa.log
    note: endi fayl o‘zgarmaganini istalgan payt tekshirish mumkin
::end

Yangi boshlovchilar ko‘p qiladigan xato — log faylini ochib, qulay bo‘lsin deb ichiga o‘z izohlarini yozib saqlab qo‘yishdir. Asl dalil fayliga hech qachon qo‘l tekkizmang; barcha izohlarni alohida tahlil daftariga yozing! Yana bir muhim odat — dalil xeshini olish bilan birga, fayl qaysi kompyuterdan, qaysi soatda va kim tomonidan olinganini qisqa qaydnoma sifatida saqlab qo‘yishdir. Shunda dalil zanjiri to‘liq va ishonchli bo‘ladi.

:::simpler
Dalil zanjiri — bu topilgan ashyoviy dalilni muhrlangan konvertga solib, ustiga kim, qachon olganini va muhr raqamini (SHA-256 xeshni) yozib qo‘yishga o‘xshaydi.
:::

:::terminal-task
instruction: Terminalda `sha256sum hodisa.log > dalil.sha256` buyrug‘i bilan dalil xeshini saqlang, so‘ng `cat dalil.sha256` buyrug‘i bilan uni tekshiring.
matchCommand: ^sha256sum\s+hodisa\.log(?:\s*>\s*dalil\.sha256)?$
checkFile: ~/dalil.sha256
:::

## Vazifa 5: Yo‘qotish (Eradication) va Tiklash (Recovery)

Hujum cheklanib, dalillar muhrlangach, tizimni tozalash vaqti keladi. **Yo‘qotish (Eradication)** bosqichida faqat ko‘rinib turgan zararli faylni o‘chirish kifoya emas — hujumchi qanday kirib kelganini (tub sababni) yo‘q qilish kerak. Masalan, agar hujumchi zaif parol orqali kirib, tizimda o‘zi uchun yashirin zaxira hisob ochib qo‘ygan bo‘lsa, siz faqat eski parolni almashtirsangiz, u ertaga o‘sha yashirin hisobdan yana kirib oladi.

Yo‘qotish paytida bajariladigan asosiy ishlar: zararli dastur va ruxsatsiz yaratilgan hisoblarni o‘chirish, hujum foydalangan dasturiy [[zaiflik|zaiflikni]] [[yangilanish]] orqali yopish, hamda barcha xavf ostidagi parollar va sessiya kalitlarini almashtirish.

Shundan keyingina **Tiklash (Recovery)** bosqichi boshlanadi. Tizim hujumdan **oldingi** toza [[zaxira-nusxa|zaxira nusxadan]] qayta tiklanadi va oddiy ishga tushiriladi. Lekin ish shu bilan tugamaydi: tiklashdan keyin bir necha kun davomida loglar odatdagidan diqqatliroq kuzatiladi, chunki hujumchi qaytib kirishga urinishi mumkin.

Boshlovchilarning keng tarqalgan xatosi — hujumdan *keyingi* kun olingan zaxira nusxani tiklab qo‘yishdir. Agar zaxira nusxa zararlanish boshlanganidan keyin olingan bo‘lsa, u bilan birga zararli dastur ham tizimga qaytib keladi! Shuning uchun avval hujum qachon boshlanganini aniqlab, undan avvalgi toza nusxani tanlash shart.

::diagram flow
- Hujumning tub sababi (zaiflik va yashirin hisob) topiladi
- Zararli fayllar o‘chiriladi, zaiflik yangilanish bilan yopiladi
- Barcha tegishli parollar va sessiyalar yangilanadi
- Hujumdan avvalgi toza zaxira nusxa tiklanadi
- Tizim qayta yoqilib, loglar kuchaytirilgan tartibda kuzatiladi
::end

:::simpler
Yo‘qotish — uydagi suv toshqinini keltirib chiqargan teshik quvurni almashtirishdir. Tiklash esa polni quritib, mebellarni joyiga qo‘yishdir. Quvurni tuzatmasdan polni artsangiz, suv yana toshaveradi.
:::

:::question
prompt: Tiklash (Recovery) bosqichida zaxira nusxani tanlayotganda nima uchun hujum aniqlangan sanadan oldingi toza nusxani olish shart?
options:
  - Chunki eski zaxira nusxalar hajmi doim 1 kilobayt bo‘ladi
  - Chunki hujum boshlanganidan keyin olingan zaxira nusxa ichida ham zararli dastur yoki hujumchi izi qolgan bo‘lishi mumkin
  - Chunki yangi zaxira nusxalar Linuxda ochilmaydi
  - Chunki faqat eski nusxalarda parollar saqlanadi
answer: Chunki hujum boshlanganidan keyin olingan zaxira nusxa ichida ham zararli dastur yoki hujumchi izi qolgan bo‘lishi mumkin
explanation: Hujum boshlangan paytdan keyin olingan nusxani qayta tiklash zararli dasturni tizimga o‘z qo‘lingiz bilan qaytarib olib kelish demakdir. Shu bois avval zararlanish boshlangan vaqtni bilib, undan oldingi toza nusxa ishlatiladi.
:::

## Vazifa 6: Saboq olish (Lessons Learned) — himoyani kuchaytirish

Ko‘p tashkilotlar tizim qayta ishlab ketishi bilan yengil nafas olib, hodisani unutib qo‘yishadi. Aslida oltinchi bosqich — **Saboq olish (Lessons Learned)** jamoani keyingi hujumlarga nisbatan ancha kuchli qiladi. Insident yakunlangandan bir necha kun o‘tib, barcha ishtirokchilar xotirjam yig‘ilishadi va aybdor qidirmasdan, jarayonni tahlil qilishadi.

Saboq olish yig‘ilishida to‘rtta savolga aniq javob yoziladi:
1. Hujum aniq qanday va qachon boshlandi?
2. Uni nega darhol yoki qancha vaqtda payqadik?
3. Javob berishda nimalar yaxshi ishladi va qayerda vaqt yo‘qotdik?
4. Kelajakda xuddi shu hujum o‘tmasligi uchun qanday aniq texnik va tashkiliy o‘zgarish qilamiz? (Masalan: barcha hisoblarga [[ikki-bosqichli-himoya]] majburiy qilish, log saqlash muddatini oshirish, o‘quvchilarga [[fishing]] bo‘yicha mashg‘ulot o‘tkazish.)

Yangi boshlovchilar ko‘p qiladigan xato — bu bosqichda «hamma ayb parolini unutgan yoki havolani bosgan Alida» deb yakun yasashdir. Yaxshi xavfsizlik madaniyati bitta odamni ayblash o‘rniga tizimni yaxshilaydi: «Nega bitta o‘g‘irlangan parol bilan 240 ta fayl yuklab olish mumkin edi? Nega 2FA yoqilmagan va yuklab olish limiti qo‘yilmagan edi?»

::diagram tree
id: saboq-olish
title: Saboq olish hisobotining 3 ustuni
description: Yaxshi yakuniy hisobot aybdor izlamaydi, tizimni kuchaytiradi.
children:
  - id: nima-boldi
    title: Aniq xronologiya
    description: Hodisa qachon boshlangani, qachon aniqlangani va qachon cheklangani daqiqama-daqiqa yoziladi.
  - id: sabab
    title: Tub sabab (Root Cause)
    description: Hujumga yo‘l ochgan texnik yoki tashkiliy bo‘shliq (masalan, 2FA yo‘qligi) ko‘rsatiladi.
  - id: chora
    title: Aniq yaxshilash rejasi
    description: Keyingi safar bunday hodisa bo‘lmasligi uchun bajariladigan aniq vazifalar va muddatlar belgilanadi.
::end

:::simpler
Saboq olish — bu futbol o‘yinidan keyin murabbiy bilan o‘yin yozuvini ko‘rib, «qayerda himoya bo‘sh qoldi va keyingi o‘yinda buni qanday tuzatamiz?» deb tahlil qilishga o‘xshaydi.
:::

:::question
prompt: Insidentga javobning «Saboq olish (Lessons Learned)» bosqichida qaysi yondashuv eng to‘g‘ri va foydali?
options:
  - Faqat xato qilgan bitta foydalanuvchini ayblab, tizim sozlamalarini o‘zgarishsiz qoldirish
  - Hodisa sababini xolis tahlil qilib, 2FA yoqish, cheklovlar qo‘yish va monitoringni yaxshilash kabi aniq choralar belgilash
  - Barcha log fayllarini hech kim ko‘rmasligi uchun darhol o‘chirib tashlash
  - Keyingi safar hujum bo‘lsa hech kimga aytmaslikka kelishish
answer: Hodisa sababini xolis tahlil qilib, 2FA yoqish, cheklovlar qo‘yish va monitoringni yaxshilash kabi aniq choralar belgilash
explanation: Bitta odamni ayblash tizimdagi zaiflikni yopmaydi, loglarni o‘chirish yoki yashirish esa xavfni yanada oshiradi. Saboq olishning maqsadi — tizimli bo‘shliqlarni tuzatib, kelajakdagi hujumlarni oldindan to‘sishdir.
:::

## Vazifa 7: Kichik ish — Maktab laboratoriyasidagi shubhali kompyuter

Quyidagi haqiqiyga yaqin vaziyatni o‘qing va bosqichlarni to‘g‘ri tanlang.

Juma kuni soat 11:00 da informatika xonasidagi 7-kompyuterda g‘alati holat kuzatildi:
- Kompyuter ekranida noma'lum oyna chiqib, mahalliy tarmoq orqali qo‘shni kompyuterlardagi umumiy papkalarga ulanishga urinmoqda.
- Tarmoq logida 7-kompyuterdan (`192.168.1.17`) bir daqiqada 15 ta qo‘shni kompyuterga so‘rov ketgani qayd etildi.
- O‘quvchilardan biri «hozir elektrdan sug‘urib o‘chirib tashlaylik, keyin diskni format qilamiz» dedi.

Siz kiber izquvar sifatida 6 bosqich bo‘yicha to‘g‘ri reja taklif qilasiz:
1. **Aniqlash**: tarmoq logidagi 15 ta so‘rovni va shubhali oynani qayd etib, haqiqiy insident ekanini tasdiqlaysiz.
2. **Cheklash**: kompyuterni elektrdan **o‘chirmasdan**, uning tarmoq kabelini darhol ajratasiz (Wi-Fi ni o‘chirasiz). Shunda qo‘shni kompyuterlar himoyalanadi va RAM dagi dalillar saqlanadi.
3. **Dalil saqlash**: log fayllaridan nusxa olib, `sha256sum` bilan [[dalil-zanjiri]] uchun xeshlaysiz.
4. **Yo‘qotish va tiklash**: zararli fayl qayerdan kelganini aniqlab (masalan, begona USB fleshka), tizimni toza tasvirdan tiklaysiz.
5. **Saboq olish**: laboratoriyada begona USB dan avtomatik ishga tushishni cheklash va muntazam zaxira olishni yo‘lga qo‘yasiz.

::compare
leftTitle: Shoshilinch xato qaror
rightTitle: Tartibli insidentga javob
rows:
  - label: Birinchi harakat
    left: Elektrdan sug‘urib darhol formatlash
    right: Tarmoqdan ajratish (cheklash) va dalillarni saqlash
    diff: true
  - label: Sababni topish
    left: Qayerdan kelgani noma'lum qoladi
    right: Log va dalil orqali kirish yo‘li aniqlanadi
    diff: true
  - label: Kelajak himoyasi
    left: Ertaga o‘sha fleshka yana kompyuterni zararlashi mumkin
    right: USB siyosati va zaxira nusxa kuchaytiriladi
    diff: true
::end

:::simpler
Laboratoriyada zararlangan kompyuterni darhol formatlab yuborish — kasallik sababini aniqlamasdan dori berishga o‘xshaydi. Avval uni tarmoqdan ajrating, dalilni saqlang, sababini toping va shundan keyingina toza tiklang.
:::

:::question
prompt: Yuqoridagi kichik ishda 7-kompyuter qo‘shni kompyuterlarga tarqalishini to‘xtatish va ayni paytda dalillarni saqlab qolish uchun eng to‘g‘ri birinchi qadam qaysi?
options:
  - Kompyuterni darhol elektrdan sug‘urib, qattiq diskni formatlab yuborish
  - Kompyuterni elektrdan o‘chirmasdan tarmoqdan (kabel va Wi-Fi dan) ajratib cheklash
  - Barcha qo‘shni kompyuterlarda ham o‘sha faylni ochib tekshirib ko‘rish
  - Hech narsa qilmasdan dars tugashini kutish
answer: Kompyuterni elektrdan o‘chirmasdan tarmoqdan (kabel va Wi-Fi dan) ajratib cheklash
explanation: Elektrdan sug‘urish va formatlash dalillarni yo‘qotadi, qo‘shni kompyuterda ochish hujumni tarqatadi, kutish esa boshqa mashinalarni xavf ostida qoldiradi. Tarmoqdan uzish tarqalishni darhol to‘xtatib, dalillarni saqlab qoladi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz haqiqiy xavfsizlik mutaxassislari kiberhujum paytida qanday sovuqqon, dalilga tayangan va tartibli ishlashini bilasiz. Olti bosqichli [[insidentga-javob]] modeli kutilmagan hodisa paytidagi vahimani aniq harakat rejasiga aylantiradi va har bir jamoa a'zosining vazifasini belgilab beradi.

Asosiy qoidalar:
- **6 bosqich ketma-ketligi**: Tayyorgarlik -> Aniqlash -> [[cheklash]] -> Yo‘qotish -> Tiklash -> Saboq olish. Birorta bosqichni o‘tkazib yubormang.
- **Cheklashda tarmoqdan uzing**: zararlangan kompyuterni elektrdan darhol sug‘urmang, aks holda RAM dagi vaqtinchalik dalillar va tarmoq ulanishlari izi butunlay yo‘qoladi.
- **[[dalil-zanjiri|Dalil zanjirini]] saqlang**: asl log faylini hech qachon tahrirlamang, faqat nusxasi bilan ishlang va `sha256sum` bilan uning butunligini muhrlab qo‘ying.
- **Tub sababni yo‘qoting**: faqat alomatni emas, hujumchi kirgan bo‘shliqni hamda yashirin hisoblarni yo‘q qiling va hujumdan *oldingi* toza zaxiradan tiklang.
- **Tizimni kuchaytiring**: har bir hodisadan keyin bitta odamni ayblash o‘rniga 2FA, cheklovlar va monitoringni yaxshilang.

Ushbu olti bosqichni amalda sinab ko‘rish uchun keyingi darslarda xat sarlavhalari, operatsion tizim loglari va zararli fayllar bilan bevosita ishlashga o‘tamiz. Har bir yangi ko‘nikma shu umumiy jarayonning muhim qismidir.

::diagram flow
- Tayyorgarlik -> Aniqlash -> Cheklash -> Yo‘qotish -> Tiklash -> Saboq olish
::end

:::simpler
Olti bosqichli reja izquvarning kompasidir: oldindan tayyorlan, dalil bilan aniqla, tarmoqdan ajratib chekla, sababini yo‘qot, toza zaxiradan tikla va saboq chiqar.
:::

:::question
prompt: Insidentga javobning olti bosqichi qaysi javobda to‘g‘ri tartibda joylashtirilgan?
options:
  - Tiklash -> Cheklash -> Tayyorgarlik -> Aniqlash -> Yo‘qotish -> Saboq olish
  - Tayyorgarlik -> Aniqlash -> Cheklash -> Yo‘qotish -> Tiklash -> Saboq olish
  - Aniqlash -> Saboq olish -> Yo‘qotish -> Cheklash -> Tayyorgarlik -> Tiklash
  - Cheklash -> Tiklash -> Saboq olish -> Aniqlash -> Tayyorgarlik -> Yo‘qotish
answer: Tayyorgarlik -> Aniqlash -> Cheklash -> Yo‘qotish -> Tiklash -> Saboq olish
explanation: Jarayon har doim hujumdan oldingi Tayyorgarlikdan boshlanadi, so‘ng hodisani Aniqlash, tarqalishini Cheklash, tub sababini Yo‘qotish, tizimni toza holatda Tiklash va oxirida Saboq olish bilan yakunlanadi.
:::
