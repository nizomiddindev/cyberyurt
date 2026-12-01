---
id: oyin-va-dokon-firibgarligi
title: O‘yin va do‘kon firibgarligi
pathId: raqamli-hayot
pathTitle: Raqamli hayot
pathOrder: 5
moduleId: aldovlar
moduleTitle: Aldov va sun'iy intellekt
moduleOrder: 1
lessonOrder: 3
prerequisites:
  - havolani-oqish
  - fishingni-tanish
hasTerminal: false
---

## Senariy

Juma kuni kechqurun jamoaviy onlayn o‘yindan keyin lobbi chatida yangi tanishgan o‘yinchi sizga juda qiziq taklif yozdi:

::scene chat
title: O‘yin jamoa chati
subtitle: 2 a'zo
time: "21:05"
messages:
  - from: ProSkin_77
    text: "Zo‘r o‘ynading! Men o‘yinni tashlayapman, noyob pichoq skinimni senga tekinga beraman. Faqat o‘yin saytida tasdiqla: oyin-almash.example/sovga"
  - from: ProSkin_77
    text: "Tezroq kir, 5 daqiqada boshqa odamga berib yuboraman. Login, parol va SMS kodni yozsang skin darhol tushadi."
  - from: Siz
    me: true
    text: Rasmiy o‘yin ichida savdo bo‘limi bor, begona saytga parol kiritish shart emas. Bu akkaunt o‘g‘irlash tuzog‘i.
::end

O‘yin ichidagi skinlar, bepul tangalar va internet-do‘konlardagi «arzon» gadjetlar o‘smirlar eng ko‘p duch keladigan [[skam]] turlaridir. Bu darsda o‘yin hisobingizni va cho‘ntak pulingizni firibgarlardan qanday saqlashni o‘rganasiz.

## Vazifa 1: «Bepul tanga, olmos va skin» tuzoqlari qanday ishlaydi?

Ko‘plab onlayn o‘yinlarda maxsus valyuta (tanga, olmos, kristall) va bezak buyumlari (skinlar) faqat rasmiy o‘yin ichida olinadi yoki sotib olinadi. Firibgarlar esa o‘yinchilarning noyob buyumga tez va bepul ega bo‘lish istagidan foydalanib, «tanga generatori», «bepul 5 000 olmos» yoki «yashirin sovg‘a kodi» deb nomlangan sahifalar yaratishadi.

Bunday tuzoqlar uchta usuldan biri bilan ishlaydi. Birinchi usul — [[fishing]] sahifasi: sayt o‘yinning rasmiy kirish oynasiga o‘xshatib chiziladi va sizdan o‘yin login-parolini so‘raydi. Parolni kiritishingiz bilan hisobingiz firibgar qo‘liga o‘tadi. Ikkinchi usul — [[zararli-dastur]]: «bepul tanga dasturi» nomi ostida `.exe` yoki `.apk` fayl yuklatiladi, u esa qurilmangizdagi barcha parollarni o‘g‘irlaydi. Uchinchi usul — «tekshiruv vazifasi»: cheksiz reklama bosdiradi yoki noma'lum raqamlarga pulli SMS yubortiradi.

Boshlovchilarning eng ko‘p uchraydigan xatosi — «video ostida 50 ta odam rahmat, menga tushdi deb izoh yozibdi-ku!» deb ishonishdir. Bu izohlarning deyarli barchasi firibgar yaratgan soxta akkauntlar (botlar) tomonidan yoziladi. Eslab qoling: hech bir tashqi sayt rasmiy o‘yin serveridagi hisobingizga bepul valyuta qo‘shib bera olmaydi, chunki balans faqat o‘yin kompaniyasining himoyalangan serverida saqlanadi.

::diagram flow
- O‘yinchi «bepul olmos» reklamasiga ko‘zi tushadi
- Begona domenli (oyin-bepul.example) sahifaga o‘tadi
- Sahifa o‘yin logini, paroli va 2FA kodini so‘raydi
- Ma'lumot firibgar serveriga ketadi, olmos tushmaydi
- Firibgar parolni o‘zgartirib, hisobni va buyumlarni egallaydi
::end

:::simpler
O‘yin balansi bank seyfida saqlanadi. Ko‘chadagi begona odam «kalitingni ber, senga seyfga bepul pul solib beraman» desa ishonmaysiz — «bepul olmos» sayti ham xuddi shunday.
:::

:::question
prompt: Nima uchun uchinchi tomon saytlari rasmiy onlayn o‘yin hisobingizga haqiqatan ham «bepul olmos» qo‘shib bera olmaydi?
options:
  - Begona o‘yin saytlari texnik sababga ko‘ra faqat tungi soatlarda ishlaydi
  - O‘yin ichidagi olmos va tangalar faqat telefon xotira kartasida saqlanadi
  - O‘yin balansi faqat kompaniyaning himoyalangan rasmiy serverida saqlanadi
  - Bunday begona saytlarda olmos qo‘shadigan maxsus rangli tugmalar ishlamaydi
answer: O‘yin balansi faqat kompaniyaning himoyalangan rasmiy serverida saqlanadi
explanation: Tashqi saytlarning ish vaqti yoki dizayni bunga aloqador emas, onlayn o‘yin balansi esa telefonda emas, kompaniya serverida yuritiladi. Shuning uchun begona saytning «bepul tanga» va'dasi faqat parol yoki zararli fayl tuzog‘idir.
:::

## Vazifa 2: Skin almashish va «vosita bilan savdo» hiylalari

O‘yin buyumlarini sotish yoki almashishda firibgarlar bir necha ayyor usullardan foydalanishadi. Eng keng tarqalgani — «avval sen yubor» usuli: begona o‘yinchi sizga qimmat skin taklif qiladi, lekin «ishonch uchun avval o‘zingning buyumingni tashlab ber» deydi. Buyumni yuborishingiz bilan u sizni do‘stlar ro‘yxatidan o‘chirib bloklaydi.

Ikkinchi keng tarqalgan usul — **soxta kafolat (garant) guruhi**. Firibgar «keling, mashhur kafolatchi orqali almashamiz» deb sizni uchinchi odam bor chatga qo‘shadi. Aslida o‘sha «kafolatchi» ham firibgarning o‘zi yoki uning sherigidir. Uchinchi usul — **soxta almashuv havolasi**: o‘yin ichidagi rasmiy almashuv oynasi o‘rniga tashqi [[url]] yuboriladi va u yerda [[ikki-bosqichli-himoya]] kodingizni kiritishingiz so‘raladi.

Yangi boshlovchilar ko‘pincha «uning profilida chiroyli nishonlar va yuqori daraja bor, demak halol odam» deb o‘ylashadi. Biroq firibgarlar ko‘pincha aynan boshqa o‘yinchilardan o‘g‘irlab olingan yuqori darajali akkauntlardan foydalanishadi. Himoyalanish qoidasi qat'iy: buyum almashishni faqat o‘yinning o‘z ichidagi rasmiy almashuv tizimi orqali bajaring, hech qachon «avval sen yubor» shartiga ko‘nmang va begona kafolatchilarga ishonmang.

::compare
leftTitle: Xavfsiz o‘yin savdosi
rightTitle: Firibgarlik belgisi
rows:
  - label: Qayerda bajariladi
    left: Faqat o‘yinning rasmiy ichki tizimida
    right: Tashqi chat yoki begona sayt havolasida
    diff: true
  - label: Buyum almashish tartibi
    left: Ikki tomon bir vaqtning o‘zida tasdiqlaydi
    right: «Avval sen yubor, keyin men tashlayman»
    diff: true
  - label: Taklif narxi
    left: Odatiy bozor qiymatiga yaqin
    right: Qimmat skinni deyarli tekinga taklif qiladi
    diff: true
  - label: Shoshirish
    left: O‘ylab ko‘rishga vaqt bor
    right: «5 daqiqada javob bermasang boshqaga beraman»
    diff: true
::end

:::simpler
Rasmiy o‘yin almashuvi ikki kishi bir vaqtning o‘zida qo‘lma-qo‘l buyum almashtirishiga o‘xshaydi. «Avval sen narsangni ber, men uydan olib chiqaman» degan begona odamga esa ishonib bo‘lmaydi.
:::

:::question
prompt: O‘yinda notanish foydalanuvchi qimmat buyumini sizning oddiy buyumingizga almashishni taklif qilib, «ishonch uchun avval sen yubor» desa, qaysi qaror to‘g‘ri?
options:
  - Taklifni rad etib, faqat o‘yin ichidagi rasmiy almashuv tizimidan foydalanish
  - Darhol buyumni yuborish, chunki bunday foydali taklif o‘yinda kam uchraydi
  - O‘yin parolingizni unga berib, almashuvni o‘zi yakunlab qo‘yishini so‘rash
  - U tavsiya qilgan notanish «kafolatchi» chatiga o‘tib, buyumni unga topshirish
answer: Taklifni rad etib, faqat o‘yin ichidagi rasmiy almashuv tizimidan foydalanish
explanation: Avval buyum yuborish ham, parol berish ham, firibgar tanlagan notanish kafolatchiga topshirish ham buyumingiz va akkauntingizni yo‘qotishga olib keladi. Xavfsiz almashuv faqat rasmiy o‘yin mexanizmi orqali bir vaqtning o‘zida amalga oshiriladi.
:::

## Vazifa 3: Soxta internet-do‘konlarni qanday tanish mumkin?

Ijtimoiy tarmoqlar va qidiruv reklamalarida «yangi quloqchin 80 foiz chegirmada», «faqat bugun smartfon yarim narxda» degan e'lonlar tez-tez chiqadi. Bunday e'lonlar ko‘pincha bir kunlik soxta do‘konlarga olib boradi. Firibgarlar chiroyli rasmlar, soxta xaridor izohlari va «chegirma tugashiga 04:12 qoldi» degan taymer qo‘yib, sizni tez qaror qabul qilishga majburlashadi.

Soxta onlayn do‘konning beshta yaqqol belgisi bor. Birinchidan, **aqlga sig‘maydigan arzon narx**: hamma rasmiy do‘konlarda bir xil turgan mahsulot bu yerda 3-4 barobar arzon bo‘ladi. Ikkinchidan, **faqat oldindan shaxsiy kartaga to‘lov**: rasmiy to‘lov tizimi, kassa cheki yoki mahsulotni qo‘lga olganda to‘lash imkoniyati bo‘lmaydi, buning o‘rniga noma'lum jismoniy shaxs kartasiga pul o‘tkazish so‘raladi. Uchinchidan, **domen va kontaktlar**: [[domen]] yangi va g‘alati (`arzon-texnika-24.example`), do‘konning haqiqiy yuridik manzili, ishlaydigan telefoni va qaytarish shartlari yo‘q. To‘rtinchidan, **soxta taymer**: sahifani yangilasangiz, «5 daqiqa qoldi» taymeri yana boshidan boshlanadi. Beshinchidan, **o‘g‘irlangan suratlar**: mahsulot rasmlarini [[teskari-rasm-qidiruvi]] orqali tekshirsangiz, boshqa saytlardan ko‘chirilgani chiqadi.

Ko‘p boshlovchilar «bu sahifaning 15 ming obunachisi bor, demak haqiqiy do‘kon» deb xato qiladi. Obunachilar va ijobiy izohlarni pulga sotib olish mumkin. Shuning uchun xarid qilishdan oldin har doim ota-onangiz bilan maslahatlashing va faqat tekshirilgan rasmiy do‘konlardan foydalaning.

::diagram tree
id: soxta-dokon
title: Soxta internet-do‘kon belgilari
description: Xarid tugmasini bosishdan oldin quyidagi uchta jihatni tekshiring.
children:
  - id: narx-va-vaqt
    title: Narx va shoshirish
    description: Bozor narxidan 2-3 barobar arzon narx va har yangilanganda qaytadan boshlanadigan chegirma taymeri.
  - id: tolov-usuli
    title: To‘lov usuli
    description: Kassa chekisiz faqat begona jismoniy shaxs kartasiga oldindan pul o‘tkazish talabi.
  - id: aloqa-manzil
    title: Aloqa va qaytarish
    description: Haqiqiy do‘kon manzili yo‘q, qaytarish qoidalari yozilmagan, izohlar yopib qo‘yilgan.
::end

:::simpler
Soxta onlayn do‘kon — bu bozor chetida bir soatga stol qo‘yib, «pulni oldindan ber, molni ertaga olib kelaman» deb turgan notanish sotuvchiga o‘xshaydi. Ertasi kuni u yerda na stol, na sotuvchi qoladi.
:::

:::question
prompt: Quyidagi belgilardan qaysi biri onlayn do‘konning firibgarlik ekanini eng aniq ko‘rsatadi?
options:
  - Do‘kon mahsulotni qo‘lga olganda to‘lash va rasmiy chek berishni taklif qilsa
  - Saytda do‘konning haqiqiy manzili, telefoni va qaytarish shartlari yozilsa
  - Mahsulot narxi boshqa rasmiy do‘konlardagi o‘rtacha bozor narxiga yaqin bo‘lsa
  - Telefonni 75 foiz arzon qilib, notanish shaxsiy kartaga oldindan to‘lov so‘rasa
answer: Telefonni 75 foiz arzon qilib, notanish shaxsiy kartaga oldindan to‘lov so‘rasa
explanation: Qo‘lga olganda to‘lash, chek, aniq manzil va bozor narxiga yaqinlik ishonchli do‘kon belgilaridir. Haddan tashqari arzon narx bilan faqat shaxsiy kartaga oldindan pul so‘rash esa pulni olib g‘oyib bo‘luvchi firibgarlarning asosiy usulidir.
:::

## Vazifa 4: Soxta yetkazib berish va «karta tasdiqlash» tuzoqlari

E'lonlar taxtasi orqali eski velosiped, kitob yoki o‘yin konsolini sotmoqchi bo‘lganingizda ham firibgarlikka uchrashingiz mumkin. Bu usulda firibgar o‘zini xaridor qilib ko‘rsatadi. U mahsulotni ko‘rmasdan, savdolashmasdan darhol sotib olishga rozi bo‘ladi va «men boshqa shahardaman, kuryer orqali rasmiylashtirdim, mana shu havolaga kirib pulni qabul qilib oling» deb [[url]] yuboradi.

Havola bosilganda mashhur pochta xizmatiga juda o‘xshash sahifa ochiladi. Sahifada «pulni olish uchun karta raqamingiz, muddati, orqasidagi 3 xonali CVV kod va kartangizdagi qoldiq summani kiriting» deb yozilgan bo‘ladi. Keyin esa telefoningizga kelgan SMS kodni kiritishni so‘raydi. Aslida bu sahifa pul tushirish uchun emas, balki kartangizdan bor pulni yechib olish uchun tuzilgan.

Yangi boshlovchilar bilishi shart bo‘lgan qat'iy qoida bor: **kartaga pul tushishi uchun hech qachon CVV kod, SMS tasdiqlash kodi yoki karta balansi kerak bo‘lmaydi**. Pul qabul qilish uchun faqat 16 xonali karta raqamining o‘zi yetarli (yoki rasmiy ilovadagi to‘lov so‘rovi). Agar «xaridor» pul o‘tkazish uchun sizga havola yuborib, u yerda karta ma'lumotlarini to‘ldirishni so‘rasa, bu aniq [[fishing]].

::steps
- title: 1. Soxta xaridor yozadi
  body: Mahsulotni ko‘rmasdan tez rozi bo‘ladi va suhbatni rasmiy saytdan tashqi chatga ko‘chiradi.
- title: 2. Kuryer havolasini yuboradi
  body: «Pulni to‘lab qo‘ydim, mana bu havoladan qabul qilib oling» deb begona domenli havola beradi.
- title: 3. CVV va SMS kod so‘raladi
  body: Soxta sahifada karta raqami bilan birga CVV va SMS kodni kiritish talab qilinadi.
- title: 4. Himoya chorasi
  body: Havolani ochmang, yozishmani to‘xtating va kartaga pul olish uchun hech qachon CVV yoki SMS kod bermang.
::end

:::simpler
Birov sizga pul bermoqchi bo‘lsa, hamyoningizning kalitini so‘ramaydi. CVV va SMS kod — bu bank kartangizning kaliti; ularni kiritish pul olish emas, pul berib yuborish demakdir.
:::

:::question
prompt: Internetda narsa sotayotganingizda «xaridor» pulni olish uchun havola yuborib, u yerda karta CVV kodi va SMS kodni kiritishni so‘rasa, nima bo‘lyapti?
options:
  - Pochta xizmati sizga pul o‘tkazish uchun bank kartangizni tekshiryapti
  - Firibgar pul o‘tkazish bahonasida kartangizdan pul yechishga urinyapti
  - Bank tizimi xariddan keyin kartangizga qo‘shimcha keshbek qo‘shyapti
  - Kuryer xizmati yetkazib berish uchun uy manzilingizni aniqlayapti
answer: Firibgar pul o‘tkazish bahonasida kartangizdan pul yechishga urinyapti
explanation: Pul qabul qilish uchun hech qachon CVV kodi va SMS tasdiqlash kodi kerak bo‘lmaydi — ular faqat kartadan pul yechish operatsiyasini tasdiqlaydi. Bunday havola orqali firibgar kartadagi mablag‘ni o‘g‘irlaydi.
:::

## Vazifa 5: Soxta «o‘yin sinovchisi» va zararli fayllar

O‘smirlar orasida yana bir makkor hiyla keng tarqalgan: o‘yin guruhlarida yoki messenjerda notanish odam «Men mustaqil o‘yin yaratuvchisiman, yangi o‘yinimni sinab ko‘rib fikr bildirsang, senga sovg‘a beraman» deb yozadi. Keyin u sizga `yangi_oyin_beta.zip` yoki `sinov_oyin.exe` faylini yuklab olishni taklif qiladi va ko‘pincha arxivga parol qo‘yib, parolni chatda yozadi.

Nima uchun firibgar arxivga parol qo‘yadi? Chunki antivirus va pochta filtrlarining ko‘pchiligi parol bilan yopilgan arxiv ichini tekshira olmaydi. Siz faylni chiqarib ishga tushirganingizda esa hech qanday o‘yin ochilmaydi yoki oddiy qora oyna yonib o‘chadi. Shu bir soniya ichida [[troyan]] yoki [[josus-dastur]] brauzeringizda saqlangan barcha parollar, o‘yin sessiyalari va pochta kirish ma'lumotlarini o‘g‘irlab, hujumchiga jo‘natib yuboradi.

Ko‘pchilik yo‘l qo‘yadigan xato — «bu mening do‘stimning akkauntidan keldi-ku, u menga yomonlik qilmaydi» deb o‘ylashdir. Aslida do‘stingizning o‘zi ham xuddi shunday faylni ochib qo‘ygan, endi esa uning akkauntidan zararli dastur barcha do‘stlariga avtomatik xabar tarqatayotgan bo‘lishi mumkin. Shuning uchun notanish fayllarni, ayniqsa parolli arxiv ichidagi `.exe` va `.apk` fayllarni hech qachon ishga tushirmang. O‘yinlarni faqat [[rasmiy-dokon|rasmiy do‘konlardan]] yuklab oling.

::scene file
name: yangi_oyin_sinov.pdf.exe
looks: O‘yin qo‘llanmasi (PDF)
really: Parol o‘g‘irlovchi dastur (.exe)
note: Noma'lum «o‘yin sinovi» fayllarini hech qachon ishga tushirmang.
::end

:::simpler
Chatdan kelgan noma'lum `.exe` yoki `.apk` faylni ochish — ko‘chada begona odam bergan ochilmagan qutini uyingizga olib kirib ochishga o‘xshaydi. O‘yinlarni faqat rasmiy do‘kondan oling.
:::

:::question
prompt: Firibgarlar zararli faylni yuborayotganda nima uchun ko‘pincha uni parolli ZIP arxivga solib, parolni xabarning o‘zida yozishadi?
options:
  - Faylning umumiy hajmini keskin kattalashtirib, yuklashni sekinlashtirish uchun
  - Faqat parol bilan yopilgan arxiv fayllargina o‘yin sifatida ishga tushgani uchun
  - Antivirus va filtrlar arxiv ichidagi zararli faylni ko‘ra olmasligi uchun
  - Chat orqali yuborilganda internet tezligini ikki barobar oshirish uchun
answer: Antivirus va filtrlar arxiv ichidagi zararli faylni ko‘ra olmasligi uchun
explanation: Parol qo‘yish faylni kattalashtirmaydi, tezlikni oshirmaydi va o‘yin ishlashiga ham aloqasi yo‘q. Bu usulning yagona maqsadi — arxiv ichidagi zararli kodni antivirus tekshiruvidan yashirib o‘tkazishdir.
:::

## Vazifa 6: O‘yin hisobingizni ishonchli himoyalash va buzilganda chora ko‘rish

O‘yin hisobingizda oylab yig‘ilgan yutuqlar, do‘stlar va ba'zan bog‘langan to‘lov usullari bo‘ladi. Uni himoyalash uchun to‘rtta oddiy chorani hoziroq bajaring. Birinchidan, har bir o‘yin va unga ulangan elektron pochta uchun alohida, uzun [[parol-iborasi]] qo‘ying. Agar bitta saytda [[malumotlar-sizishi]] sodir bo‘lsa, bir xil parol ishlatilgan boshqa hisoblaringiz ham xavf ostida qoladi. Ikkinchidan, ham o‘yin hisobida, ham elektron pochtada [[ikki-bosqichli-himoya|ikki bosqichli himoyani]] (2FA) yoqing va [[zaxira-kod|zaxira kodlarni]] qog‘ozga yozib xavfsiz joyda saqlang. Uchinchidan, o‘yin hisobingizga ota-onangizning bank kartasini saqlab qoldirmang.

Agar ehtiyotsizlik bilan soxta saytga parol kiritib qo‘ysangiz yoki hisobingiz o‘g‘irlansa, vahimaga tushmang va yashirmang. Darhol quyidagi qadamlarni bajaring: avval elektron pochtangiz parolini almashtiring, keyin o‘yinning rasmiy yordam xizmatiga (faqat rasmiy sayt orqali) murojaat qiling va xarid cheklari yoki hisob yaratilgan sanani taqdim eting. Agar ota-onangiz kartasi kiritilgan bo‘lsa, shu zahoti ota-onangizga ayting — bank ilovasidan kartani vaqtincha bloklash pulni saqlab qoladi.

Boshlovchilarning og‘ir xatosi — uyalib ota-onaga aytmaslik yoki internetda «buzilgan hisobni pulga qaytarib beraman» degan reklamalarga ishonishdir. Bunday «qaytarib beruvchilar»ning o‘zi ikkinchi marta pul undiradigan firibgarlardir; hisobni faqat o‘yinning rasmiy qo‘llab-quvvatlash xizmati tiklay oladi.

::steps
- title: 1. Pochta parolini yangilang
  body: O‘yin ulangan elektron pochta parolini darhol kuchli yangi parolga o‘zgartiring.
- title: 2. Barcha sessiyalardan chiqing
  body: Hisob sozlamalaridan begona qurilmalarni o‘chiring va 2FA ni yoqing.
- title: 3. Rasmiy yordamga yozing
  body: Faqat o‘yinning rasmiy sayti orqali murojaat qiling, «pulga tiklayman» deganlarga ishonmang.
- title: 4. Karta aralashgan bo‘lsa
  body: Darhol ota-onangizga xabar bering va bank orqali kartani bloklang.
::end

:::simpler
Hisob buzilganda eng katta xato — uyalib jim o‘tirish. Qancha tez harakat qilib ota-onangizga va rasmiy yordam xizmatiga aytsangiz, hisob va pulni saqlab qolish imkoniyati shuncha yuqori bo‘ladi.
:::

:::question
prompt: O‘yin hisobingiz o‘g‘irlanib qolsa, qaysi harakat eng to‘g‘ri va xavfsiz?
options:
  - Messenjerda «hisob qaytarib beruvchi» notanish odam topib, unga pul o‘tkazish
  - Uyalib hech kimga aytmaslik va bir hafta davomida vaziyatni kutib turish
  - Xuddi o‘sha eski parol bilan yangi o‘yin hisobi ochib, o‘ynashda davom etish
  - Ulangan pochta parolini yangilab, o‘yinning rasmiy yordam xizmatiga murojaat qilish
answer: Ulangan pochta parolini yangilab, o‘yinning rasmiy yordam xizmatiga murojaat qilish
explanation: «Hisob qaytarib beruvchi» degan notanish odamlar firibgar bo‘ladi, kutib o‘tirish hujumchiga vaqt beradi, eski parolni qayta ishlatish esa yana xavf tug‘diradi. Pochta xavfsizligini tiklash va rasmiy yordamga murojaat qilish yagona to‘g‘ri yo‘ldir.
:::

## Vazifa 7: Kichik ish — «Katta chegirma va o‘yin sovg‘asi»

Sizning ukangiz telefonini ko‘rsatib maslahat so‘radi. U ikkita taklif ko‘rib qolibdi:
1. **Do‘kon sayti** `https://smartfon-arzon-bugun.example/aksiya`: bozor narxi 3 000 000 so‘mlik yangi quloqchin va telefon to‘plami «faqat 450 000 so‘m» deb yozilgan. Sahifa tepasida «02:59 qoldi» taymeri yuribdi, sahifani yangilaganingizda taymer yana 02:59 ga qaytdi. To‘lov faqat notanish odamning shaxsiy kartasiga oldindan o‘tkazish orqali qabul qilinadi.
2. **O‘yin chati xabari**: notanish o‘yinchi `bonus-tanga.example/olish` havolasini yuborib, «o‘yin logini va parolini yozsang, 10 000 tanga tushadi» debdi.

::scene monitor
title: Xarid va hisob tekshiruvi
time: "21:20"
metric: Aniqlangan firibgarlik belgilari
from: 1
to: 5
alert: "Ogohlantirish: soxta taymer, 85 foiz chegirma, shaxsiy karta va parol talabi"
action: Ikkala sahifa yopildi va ukangizga xavf belgilari tushuntirildi
result: Pul ham, o‘yin hisobi ham saqlab qolindi.
::end

Bu yerda ikkala holat ham [[skam]] ekani aniq: birinchisi soxta do‘kon (qayta boshlanuvchi taymer, bozor narxidan 85 foiz arzon aqlga sig‘mas narx, kassa chekisiz faqat shaxsiy kartaga oldindan to‘lov), ikkinchisi esa [[fishing]] (tashqi saytda o‘yin parolini so‘rash). Siz ukangizga xotirjam tushuntirasiz: agar birinchi saytga pul o‘tkazilsa, hech qanday telefon kelmaydi va sotuvchi g‘oyib bo‘ladi; ikkinchi saytga parol kiritilsa esa, uning butun o‘yin hisobi o‘g‘irlanadi. Ikkala sahifani yopish, firibgar profilini bloklash va xarid masalasini ota-ona bilan maslahatlashish eng to‘g‘ri yechimdir.

:::simpler
Aqlga sig‘mas arzon narx ham, begona saytdagi bepul tanga ham bitta qoidani buzadi: haqiqiy xizmat sizni shoshirib, begona kartaga pul yoki begona saytga parol so‘ramaydi.
:::

:::question
prompt: Yuqoridagi kichik ishda do‘kon sahifasini yangilaganda chegirma taymeri yana 02:59 ga qaytib qolgani nimani bildiradi?
options:
  - Taymer haqiqiy aksiya emas, xaridorlarni shoshirish uchun qo‘yilgan soxta skript
  - Do‘kon sizga ataylab xotirjam o‘ylab ko‘rish uchun qo‘shimcha vaqt bermoqda
  - Sayt serveri juda tezkor ishlagani uchun sahifa vaqti doim yangilanib turadi
  - Do‘kon omborida bu mahsulotdan hali juda ko‘p zaxira mavjudligini bildiradi
answer: Taymer haqiqiy aksiya emas, xaridorlarni shoshirish uchun qo‘yilgan soxta skript
explanation: Haqiqiy vaqt bilan cheklangan aksiya har sahifa yangilanganda boshidan boshlanmaydi. Qayta boshlanuvchi taymer faqat xaridorda shoshilinchlik hissi uyg‘otib, tekshirishga yo‘l qo‘ymaslik uchun ishlatiladigan hiyladir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz o‘yin dunyosi va onlayn do‘konlarda uchraydigan eng keng tarqalgan [[skam]] sxemalarini taniydigan bo‘ldingiz. Firibgarlar qiziqish, chegirma istagi va shoshilishdan foydalanadi, siz esa mantiq, domen tekshiruvi va rasmiy vositalar orqali ularni to‘xtatasiz.

Asosiy qoidalarni yodda tuting:
- **Bepul tanga va olmos generatorlari mavjud emas**: o‘yin balansi faqat rasmiy serverda saqlanadi, shuning uchun parolingizni faqat rasmiy ilovada kiriting.
- **Faqat rasmiy ichki almashuv**: «avval sen yubor» shartiga, tashqi havolalarga va begona kafolatchilarga hech qachon rozi bo‘lmang.
- **Soxta do‘konlarni ajrating**: haddan tashqari arzon narx, sahifa yangilanganda qaytadan boshlanadigan taymer va faqat shaxsiy kartaga oldindan to‘lov — aniq firibgarlik belgilari.
- **Pul olish uchun CVV va SMS kod kerak emas**: bu kodlar faqat kartadan pul yechish operatsiyasini tasdiqlaydi; ularni hech kimga bermang.
- **Hisobni himoyalang**: noyob parol va [[ikki-bosqichli-himoya]] yoqing, chatdan kelgan parolli arxivlarni ochmang, muammo chiqsa darhol ota-onangizga va rasmiy yordamga murojaat qiling.

Har safar onlayn xarid yoki o‘yin almashuvida shubha tug‘ilsa, avval to‘xtab ota-onangiz bilan maslahatlashing — shoshilmasdan qabul qilingan qaror doim foyda keltiradi.

::compare
leftTitle: Xavfsiz odat
rightTitle: Xavfli odat
rows:
  - label: O‘yin buyumlari
    left: Faqat o‘yin ichidagi rasmiy bo‘lim
    right: Tashqi «bepul olmos» saytlari
    diff: true
  - label: Onlayn xarid
    left: Ota-ona bilan maslahat, rasmiy do‘kon va chek
    right: Notanish reklama va shaxsiy kartaga oldindan to‘lov
    diff: true
  - label: Fayl yuklash
    left: Faqat rasmiy ilovalar do‘koni
    right: Chatdan kelgan parolli ZIP yoki .apk
    diff: true
::end

:::simpler
Bitta qisqa qoida sizni ko‘p yo‘qotishlardan saqlaydi: taklif haqiqat bo‘lish uchun haddan tashqari zo‘r ko‘rinsa, demak u tuzoq.
:::

:::question
prompt: O‘yin va onlayn xaridlarga oid quyidagi qoidalardan qaysi biri mutlaqo to‘g‘ri?
options:
  - Kartaga pul qabul qilish uchun xaridorga CVV kod va SMS kodni yuborish shart
  - O‘yin parolini faqat o‘yinning rasmiy ilovasida kiritish va 2FA ni yoqib qo‘yish kerak
  - Agar do‘konning ijtimoiy tarmoqdagi obunachilari ko‘p bo‘lsa, narxni tekshirmay oldindan pul o‘tkazsa bo‘ladi
  - Do‘stingiz akkauntidan kelgan har qanday parolli .zip faylni bemalol ishga tushirish mumkin
answer: O‘yin parolini faqat o‘yinning rasmiy ilovasida kiritish va 2FA ni yoqib qo‘yish kerak
explanation: Pul olish uchun CVV va SMS kod hech qachon kerak emas, obunachilar sonini sotib olish mumkin, do‘stingizning akkaunti esa buzilgan bo‘lishi mumkin. Rasmiy ilovadan foydalanish va ikki bosqichli himoya hisobingizning eng ishonchli qalqonidir.
:::
