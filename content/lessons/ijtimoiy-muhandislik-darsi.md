---
id: ijtimoiy-muhandislik-darsi
title: Ijtimoiy muhandislik
pathId: raqamli-hayot
pathTitle: Raqamli hayot
pathOrder: 5
moduleId: ozaro-munosabat
moduleTitle: Odamlar bilan onlayn
moduleOrder: 2
lessonOrder: 2
prerequisites:
  - fishingni-tanish
  - kiberbulling
hasTerminal: false
---

## Senariy

Chorshanba kuni tushdan keyin messenjeringizga o‘zini maktabning axborot texnologiyalari mutaxassisi deb tanishtirgan profil yozdi. U hatto sizning sinfingiz raqamini ham bilar ekan:

::scene chat
title: Maktab IT yordam
subtitle: Noma'lum profil
time: "14:12"
messages:
  - from: IT xodimi (soxta)
    text: "Assalomu alaykum! Men maktab IT bo‘limidanman. Bugun 9-sinflarning elektron kundaligini yangilayapmiz, sizga bepul tezkor internet bonusi ham ulanadi."
  - from: IT xodimi (soxta)
    text: "Direktorat 15:00 gacha hamma o‘quvchini tekshirishni buyurdi. Hozir elektron kundalik parolingiz va telefoningizga kelgan kodni aytsangiz, o‘zim yangilab beraman."
  - from: Siz
    me: true
    text: Rahmat, lekin IT bo‘limi hech qachon parol va SMS kod so‘ramaydi. Men hozir sinf rahbarimdan so‘rab aniqlashtiraman.
::end

Bu qisqa suhbatda hujumchi kompyuterni emas, inson psixologiyasini buzishga urindi. U bir vaqtning o‘zida to‘rtta hiylani ishga soldi: o‘ylab topilgan bahona, rahbar obro‘si, vaqt bosimi va sovg‘a va'dasi. Bu darsda [[ijtimoiy-muhandislik]] usullarini jonli dialoglar orqali tanish va ularga xotirjam «yo‘q» deyishni o‘rganasiz.

## Vazifa 1: Ijtimoiy muhandislik nima va nega u texnik hujumdan xavfliroq?

[[ijtimoiy-muhandislik]] — bu tizim zaifliklarini emas, insonning ishonuvchanligi, qo‘rquvi, shoshqaloqligi yoki yordam berish istagini ishga solib, maxfiy ma'lumot olish san'atidir. Hatto eng kuchli [[parol]] va eng zamonaviy antivirus ham foydalanuvchi o‘z qo‘li bilan SMS kodini yoki parolini begona odamga aytib qo‘ysa, hisobni saqlab qololmaydi.

Hujumchilar bu usulni uchta bosqichda amalga oshiradilar. Birinchi bosqichda ular [[osint]] orqali ozgina ma'lumot yig‘ishadi: masalan, ochiq profilingizdan maktabingiz nomi yoki qaysi to‘garakka borishingizni ko‘rib olishadi. Ikkinchi bosqichda shu tafsilotlarni suhbatga qo‘shib, o‘zlarini «ichkaridagi tanish odam»dek ko‘rsatishadi. Uchinchi bosqichda esa kichik iltimosdan boshlab, sekin-asta parol, [[bir-martalik-kod]] yoki fayl ochishni so‘rashadi.

Yangi boshlovchilar ko‘p qiladigan xato — «men aqlliman, bunday oddiy aldovga hech qachon tushmayman» deb o‘ylashdir. Aslida ijtimoiy muhandislik aqlsiz odamlarga emas, charchagan, shoshayotgan yoki boshqalarga yordam bergisi kelayotgan har qanday insonga ta'sir qilishi mumkin. Himoyalanish uchun o‘z xotirangizga emas, qat'iy qoidaga tayaning: «Hech qanday sharoitda parol, karta raqami va tasdiqlash kodini suhbatdoshga aytmayman va avval boshqa kanaldan tekshiraman.»

::diagram tree
id: psixologik-tugmalar
title: Hujumchilar bosadigan 4 psixologik tugma
description: Ijtimoiy muhandislar ko‘pincha quyidagi to‘rtta insoniy tuyg‘udan foydalanadi.
children:
  - id: pretekst
    title: Preteksting (soxta bahona)
    description: O‘zini IT xodimi, bank vakili, kuryer yoki o‘qituvchi deb tanishtirib ishonarli hikoya to‘qish.
  - id: shoshirish
    title: Vaqt bosimi (Shoshirish)
    description: "«10 daqiqada hisob yopiladi» deb tekshirishga imkon qoldirmaslik."
  - id: obru
    title: Obro‘ va qo‘rquv (Avtoritet)
    description: Direktor, bank xavfsizligi yoki nazorat organi nomidan buyruq berish.
  - id: minnatdorlik
    title: O‘zaro yaxshilik (Minnatdorlik)
    description: Avval «bepul bonus» yoki kichik yordam taklif qilib, evaziga ma'lumot so‘rash.
::end

:::simpler
Ijtimoiy muhandislik — bu qulfni buzmasdan turib, chiroyli gap va vahima bilan uy egasining o‘ziga eshikni ochtirib olishga o‘xshaydi.
:::

:::question
prompt: Nima uchun ijtimoiy muhandislik hatto kuchli paroli va antivirus dasturi bor foydalanuvchi uchun ham xavfli hisoblanadi?
options:
  - Chunki u telefon ekranini fizik jihatdan sindiradi
  - Chunki u texnik himoyani chetlab o‘tib, foydalanuvchining o‘zini parol yoki kodni berishga ko‘ndiradi
  - Chunki antivirus faqat kechasi ishlaydi
  - Chunki kuchli parollar 10 daqiqadan keyin o‘z-o‘zidan o‘chib ketadi
answer: Chunki u texnik himoyani chetlab o‘tib, foydalanuvchining o‘zini parol yoki kodni berishga ko‘ndiradi
explanation: Antivirus dasturi ham, uzun parol ham begona odamning tizimga bostirib kirishini to‘sadi, lekin foydalanuvchi o‘z qo‘li bilan maxfiy kodni aytib bersa, tizim uni haqiqiy egasi deb o‘ylaydi.
:::

## Vazifa 2: Preteksting — ishonarli soxta hikoya qanday tuziladi?

[[preteksting]] — bu hujumchi oldindan tayyorlab olgan rol va hikoya bilan sizga murojaat qilishidir. Oddiy «parolingni ber» degan gapga hech kim ishonmaydi. Ammo «Men o‘quv platformasi texnik bo‘limidanman, sizning 8-sinf guruhingizda xato chiqdi, shuni 1 daqiqada tuzatib beraman» degan hikoya ancha tabiiy eshitiladi.

Preteksting dialogini diqqat bilan kuzating: hujumchi sizni chalg‘itish uchun bir nechta to‘g‘ri ko‘ringan tafsilotlarni ishlatadi (masalan, ismingiz, maktabingiz yoki telefon operatoringiz nomi). Keyin u muammo borligini aytadi va o‘zini yagona yechim egasi sifatida ko‘rsatadi. Masalan, «Sizning profilingizda ikkita nusxa paydo bo‘libdi, bittasini o‘chirish uchun kelgan 6 xonali kodni aytib turing.»

Ko‘pchilik qiladigan xato — «u mening ismimni va qaysi sinfda o‘qishimni bildi, demak haqiqiy xodim ekan» deb o‘ylashdir. Unutmang: ismingiz, maktabingiz yoki telefon raqamingiz ochiq profildan yoki eski [[malumotlar-sizishi|ma'lumotlar sizishidan]] olingan bo‘lishi mumkin. Kimdir siz haqingizda 2-3 ta oddiy fakt bilishi uning rasmiy xodim ekanini mutlaqo isbotlamaydi. Himoyalanish uchun rolni emas, talabni tekshiring va [[qayta-aloqa-tekshiruvi]] qiling, shubhali suhbatni esa darhol tugating.

::scene chat
title: Noma'lum qo‘ng‘iroq matni
subtitle: Vishing ssenariysi
time: "16:05"
messages:
  - from: Noma'lum qo‘ng‘iroqchi
    text: "Salom, Azizbek! Men uyali aloqa markazidanman. SIM-kartangiz muddati bugun tugayapti, uzaytirib beraymi?"
  - from: Siz
    me: true
    text: SIM-kartaning bunday muddati bo‘lmaydi. Sizga hech qanday kod aytmayman, operatorning rasmiy ilovasida o‘zim tekshiraman.
  - from: Noma'lum qo‘ng‘iroqchi
    text: "Tezroq bo‘ling, hozir raqamingiz o‘chadi, faqat kelgan 4 xonali SMS kodni ayting!"
  - from: Siz
    me: true
    text: Bu preteksting va vishing. Suhbatni tugatdim va raqamni blokladim.
::end

:::simpler
Preteksting — bu aktyor kiyimini kiyib, o‘zini maktab xodimi yoki aloqa ustasi qilib ko‘rsatishga o‘xshaydi. Chiroyli hikoya aytgani bilan haqiqiy xodim hech qachon SMS kod so‘ramaydi.
:::

:::question
prompt: Telefon qilgan notanish kishi sizning ismingiz va maktabingizni aniq aytib, «hisobni saqlash uchun SMS kodni ayting» desa, nega unga ishonmaslik kerak?
options:
  - Chunki ismingiz va maktabingiz ochiq manbalardan topilishi mumkin, rasmiy xodim esa hech qachon SMS kod so‘ramaydi
  - Chunki haqiqiy xodimlar hech qachon telefon orqali salomlashmaydi
  - Chunki SMS kod faqat 10 soniyadan keyin paydo bo‘ladi
  - Chunki maktab nomi faqat pasportda yoziladi
answer: Chunki ismingiz va maktabingiz ochiq manbalardan topilishi mumkin, rasmiy xodim esa hech qachon SMS kod so‘ramaydi
explanation: Ism va maktab kabi ma'lumotlar ochiq profillar yoki sizib chiqqan bazalardan olinishi mumkin, shuning uchun ular shaxsni tasdiqlamaydi. SMS tasdiqlash kodini so‘rash esa firibgarlikning aniq belgisidir.
:::

## Vazifa 3: Shoshirish (Urgency) va sun'iy vahima mexanizmi

Inson miyasi xotirjam holatda mantiqiy o‘ylaydi: manzilni tekshiradi, savol beradi, shubhalanadi. Lekin kuchli qo‘rquv yoki vaqt tanqisligi paydo bo‘lganda miya «tez qutulish» rejimiga o‘tadi va tanqidiy fikrlash vaqtincha pasayadi. Ijtimoiy muhandislar aynan shu tabiiy xususiyatdan foydalanishadi.

Shoshirish xabarlari odatda ikki xil qolipda keladi. Birinchisi — **yo‘qotish qo‘rquvi**: «15 daqiqa ichida tasdiqlamasangiz, barcha fayllaringiz o‘chadi», «Hisobingizdan hozir pul yechilmoqda!». Ikkinchisi — **imkoniyatni boy berish qo‘rquvi**: «Faqat birinchi 5 kishiga bepul sovg‘a, 3 daqiqa qoldi!». Ikkala holatda ham maqsad bitta — sizni ota-onangizdan maslahat so‘rashga yoki rasmiy saytni ochib tekshirishga ulgurtirmaslik.

Yangi boshlovchilar ko‘p qiladigan xato — shoshilinch xabarga darhol, bir necha soniya ichida munosabat bildirishdir. O‘zingizga oddiy «30 soniya qoidasi»ni odat qiling: kimdir «hoziroq, zudlik bilan, o‘ylamay bajar» desa, siz aksincha telefonni 30 soniyaga stolga qo‘ying, chuqur nafas oling va «Agar haqiqatan ham muhim bo‘lsa, 2 daqiqa tekshirishga ham vaqt topiladi» deb o‘ylang. Shu qisqa pauza vahimani tarqatadi va firibgarlik belgilarini ko‘rishga yordam beradi.

::compare
leftTitle: Haqiqiy rasmiy bildirishnoma
rightTitle: Sun'iy shoshirish (Urgency)
rows:
  - label: Vaqt talabi
    left: Oqilona muddat beradi (masalan, 7 kun)
    right: «5 daqiqa qoldi!», «Hoziroq bajaring!»
    diff: true
  - label: Ohangi
    left: Xotirjam, faktlarga tayangan
    right: Vahima, tahdid va undov belgilari
    diff: true
  - label: Maslahat olish
    left: Ota-ona yoki rasmiy markaz bilan tekshirishga ruxsat beradi
    right: «Hech kimga aytmang, tez o‘zingiz qiling»
    diff: true
::end

:::simpler
Firibgar shoshirayotgan bo‘lsa, u sizning foydangiz uchun emas, siz tekshirishga ulgurmasligingiz uchun shoshilyapti. Shoshirish ko‘rsangiz, ataylab sekinlashing.
:::

:::question
prompt: Ijtimoiy muhandislar suhbatda «faqat 5 daqiqa vaqtingiz bor, hech kimga aytmang» deyishining asosiy sababi nima?
options:
  - Ularning telefon batareyasi 5 daqiqada tugashi
  - Sizga vaziyatni o‘ylab ko‘rish va kattalar bilan maslahatlashish uchun vaqt qoldirmaslik
  - Bank serverlari har 5 daqiqada qayta yuklanishi
  - Qisqa suhbatlarda internet trafigi arzonroq bo‘lishi
answer: Sizga vaziyatni o‘ylab ko‘rish va kattalar bilan maslahatlashish uchun vaqt qoldirmaslik
explanation: Batareya, server yoki trafik bu gapning asl sababi emas. Vaqt bosimi va sir saqlash talabi sizning tanqidiy fikrlashingizni o‘chirish hamda boshqalar sizni to‘xtatib qolishiga yo‘l qo‘ymaslik uchun qo‘llanadi.
:::

## Vazifa 4: Avtoritet (Obro‘) va «o‘zaro yaxshilik» (Reciprocity) hiylalari

O‘smirlar yoshlikdan kattalarni, o‘qituvchilarni va rasmiy xodimlarni hurmat qilishga o‘rgangan. Firibgarlar aynan shu go‘zal tarbiyadan g‘arazli foydalanishadi — bu **avtoritet usuli** deyiladi. Masalan, hujumchi profiliga rasmiy logotip yoki maktab direktorining suratini qo‘yadi va «Bu direktor topshirig‘i, zudlik bilan bajaring, aks holda muammo bo‘ladi» deb yozadi. Ko‘pchilik «katta rahbar xafa bo‘lmasin» deb shubhalansa ham buyruqni bajarib qo‘yishi mumkin.

Ikkinchi yumshoqroq, lekin juda ta'sirchan usul — **o‘zaro yaxshilik (reciprocity)**. Odam tabiatiga ko‘ra, kimdir unga yaxshilik yoki sovg‘a qilsa, javoban unga yordam bergisi keladi. Firibgar avval sizga kichik foyda taklif qiladi: «Senga dars tayyorlash uchun bepul konspekt topib berdim» yoki «O‘yinda jamoangni yutqazishdan qutqardim, endi sen ham menga kichkina yordam ber — mana bu havolada ovoz berib, kelgan kodni yozib yubor.»

Boshlovchilarning odatiy xatosi — «u menga yaxshilik qildi, endi rad etsam odobsizlik bo‘ladi» deb xavfli iltimosga rozi bo‘lishdir. Eslab qoling: xavfsizlik qoidasini himoya qilish hech qachon odobsizlik emas! Hatto haqiqiy ustoz yoki direktor ham sizdan shaxsiy parolingizni, SMS kodingizni yoki ota-onangizning karta raqamini so‘ramaydi.

::diagram flow
- Firibgar avval kichik «yordam» yoki rasmiy unvon ko‘rsatadi
- Odamda hurmat yoki qarzdorlik hissi uyg‘onadi
- Shu paytda «kichik iltimos» (kod, parol, havola) kiritiladi
- Xotirjam chegara qo‘yish: «Uzr, parol va kod bermayman»
- Rasmiy kanal orqali rahbar yoki ustozdan qayta tekshirish
::end

:::simpler
Hurmatli odam nomidan yozilgan xabar darhol uning o‘zi degani emas, bepul yaxshilik qilgan begona esa sizning parolingizga haqli emas. Muloyim «yo‘q» deyish — xavfsizlik madaniyatidir.
:::

:::question
prompt: Chatda o‘zini maktab direktori deb tanishtirgan akkaunt «tezda elektron kundalik parolingni yubor, jurnaldagi xatoni tuzataman» deb yozsa, qanday javob eng to‘g‘ri?
options:
  - Direktor buyrug‘ini tezda bajarib, parolni yuborish
  - Parolni bermaslik, chunki maktab ma'muriyati chatda parol so‘ramaydi, va buni sinf rahbari orqali tekshirish
  - Parolning faqat birinchi yarmini yuborish
  - Unga boshqa sinfdoshingizning parolini yuborish
answer: Parolni bermaslik, chunki maktab ma'muriyati chatda parol so‘ramaydi, va buni sinf rahbari orqali tekshirish
explanation: Haqiqiy maktab rahbariyati yoki texnik xodimlar o‘quvchilarning shaxsiy parolini hech qachon chat orqali so‘ramaydi. Parolning yarmini yoki birovning parolini berish ham xavfsizlikni buzadi; to‘g‘ri yo‘l — rad etib, rasmiy kanaldan tekshirishdir.
:::

## Vazifa 5: Vishing va smishing — telefon hamda SMS orqali suhbatlar

Ijtimoiy muhandislik nafaqat messenjerda, balki oddiy telefon qo‘ng‘iroqlari va SMS orqali ham keng qo‘llaniladi. Ovozli qo‘ng‘iroq orqali aldov [[vishing]], SMS matni orqali aldov esa [[smishing]] deb ataladi.

Vishing qo‘ng‘irog‘ida firibgar ko‘pincha bank xavfsizlik xizmati, uyali aloqa operatori yoki davlat xizmati xodimi rolini o‘ynaydi. Orqa fonda ofis shovqini eshitilib turishi ham mumkin — bu maxsus audio yozuv bo‘lib, qo‘ng‘iroqni rasmiy qo‘ng‘iroq markazidek ko‘rsatish uchun qo‘yiladi. U sizga «nomingizga kredit rasmiylashtirilmoqda» yoki «kartangizdan pul yechilmoqda, pulni xavfsiz hisobga ko‘chiring» deb aytadi. Unutmang: banklarda «xavfsiz hisob» degan narsa yo‘q — bu pulni firibgar kartasiga o‘tkazdirish bahonasidir.

Smishingda esa telefoningizga «posilkangiz ushlab qolindi», «jarima yozildi» yoki «sovg‘a yutdingiz» degan qisqa SMS va ichida qisqartirilgan [[url|havola]] keladi. Ko‘pchilik SMS oddiy internetdan tashqarida kelgani uchun uni xavfsizroq deb xato o‘ylaydi. Aslida SMS yuboruvchi nomini ham soxtalashtirish mumkin, ichidagi havola esa sizni to‘g‘ridan-to‘g‘ri [[fishing]] sahifasiga olib kiradi. Himoyalanish uchun bunday SMS dagi havolani hech qachon bosmang, balki tegishli bank yoki pochta ilovasini o‘zingiz alohida ochib tekshiring.

::compare
leftTitle: Vishing (ovozli qo‘ng‘iroq)
rightTitle: Smishing (SMS xabar)
rows:
  - label: Qanday yetib keladi
    left: Telefon qo‘ng‘irog‘i yoki ovozli xabar
    right: Oddiy matnli SMS xabarnoma
    diff: true
  - label: Odatiy bahona
    left: «Kartangizdan pul yechilyapti», «SIM muddati tugadi»
    right: «Posilka keldi», «Jarima bor», «Sovg‘a yutdingiz»
    diff: true
  - label: Nimani xohlaydi
    left: SMS kod aytish, pul o‘tkazish yoki dastur o‘rnatish
    right: Qisqa havolani bosib karta yoki parol kiritish
    diff: true
  - label: Eng yaxshi himoya
    left: Go‘shakni qo‘yib, rasmiy raqamga o‘zingiz qo‘ng‘iroq qilish
    right: Havolani bosmay, rasmiy ilovada o‘zingiz tekshirish
    diff: true
::end

:::simpler
Vishing — telefonda qo‘ng‘iroq qilib aldash, smishing — SMS yozib aldash. Ikkalasiga ham bitta javob bor: go‘shakni qo‘ying yoki SMSni yoping va rasmiy ilovani o‘zingiz ochib tekshiring.
:::

:::question
prompt: Telefon qilgan odam o‘zini bank xavfsizlik xodimi deb tanishtirib, «hisobingizga hujum bo‘lyapti, pulni zudlik bilan xavfsiz hisobga o‘tkazing» desa, nima qilishingiz kerak?
options:
  - Zudlik bilan uning aytgan karta raqamiga pul o‘tkazish
  - Suhbatni darhol tugatish, ota-onangizga aytish va bank kartasi orqasidagi rasmiy raqamga o‘zingiz qo‘ng‘iroq qilish
  - Unga bank ilovangiz parolini aytib, o‘zi himoya qilishini so‘rash
  - Uning ismini so‘rab, ofis shovqini borligiga qarab ishonish
answer: Suhbatni darhol tugatish, ota-onangizga aytish va bank kartasi orqasidagi rasmiy raqamga o‘zingiz qo‘ng‘iroq qilish
explanation: Banklarda mijoz pulini o‘tkazadigan «xavfsiz hisob» tushunchasi yo‘q, ofis shovqini esa oddiy yozuv bo‘lishi mumkin. Parol berish va pul o‘tkazish mablag‘ni yo‘qotishga olib keladi; go‘shakni qo‘yib rasmiy raqamdan tekshirish eng xavfsiz chora.
:::

## Vazifa 6: Qanday qilib «yo‘q» deyish va tekshirishni odat qilish kerak?

Ijtimoiy muhandislikka qarshi eng kuchli qurol — tayyor javob iboralari va xotirjam tekshiruv odatidir. Ko‘pchilik firibgar bilan gaplashganda o‘zini noqulay his qilib, rad etishga qiynaladi. Agar oldindan qisqa va aniq javob tayyorlab qo‘ysangiz, kerakli paytda ikkilanmasdan ayta olasiz:
- «Men telefon yoki chat orqali hech qachon kod va parol aytmayman.»
- «Hozir ota-onam bilan maslahatlashib, tashkilotning rasmiy raqamiga o‘zim qo‘ng‘iroq qilaman.»
- «Men notanish havolalarni ochmayman, rahmat.»

Esda tuting: haqiqiy bank xodimi, ustoz yoki mijozlarga xizmat ko‘rsatish markazi sizning «men hozir rasmiy raqamga qayta qo‘ng‘iroq qilib tekshiraman» degan gapingizdan **hech qachon jahli chiqmaydi**. Aksincha, haqiqiy xodim sizning ehtiyotkorligingizni qo‘llab-quvvatlaydi. Agar suhbatdosh «qo‘ng‘iroqni uzmang, yo‘qsa pulingiz kuyadi!» deb bosim o‘tkaza boshlasa, bu uning firibgar ekaniga 100 foiz dalildir.

Boshlovchilarning yana bir xatosi — firibgar bilan «hazillashib gaplashib turay» deb uzoq suhbatlashishdir. Bunga hojat yo‘q: uzoq suhbat paytida beixtiyor shaxsiy ma'lumot aytib qo‘yishingiz yoki [[ovoz-klonlash]] uchun ovoz namunasi qoldirishingiz mumkin. Shubha tug‘ildimi — darhol suhbatni to‘xtating.

::steps
- title: 1. Bosimni payqang
  body: Shoshirish, qo‘rqitish, obro‘ bilan bosim o‘tkazish yoki «sir tut» talabini darhol ilg‘ang.
- title: 2. Qisqa rad eting
  body: "Muloyim va qat'iy ayting: «Parol va kod bermayman, o‘zim rasmiy kanaldan tekshiraman.»"
- title: 3. Suhbatni tugating
  body: Uzoq bahslashmang va hazillashmang — qo‘ng‘iroqni o‘chiring yoki chatni yoping.
- title: 4. Qayta aloqa qiling
  body: Rasmiy ilova, sayt yoki ota-onangiz orqali vaziyatni xotirjam tekshiring.
::end

:::simpler
Haqiqiy xodim sizning tekshirishingizdan qo‘rqmaydi, faqat firibgar qo‘ng‘iroqni uzishingizdan qo‘rqadi. «O‘zim rasmiy raqamga qo‘ng‘iroq qilaman» degan gap firibgarni darhol fosh etadi.
:::

:::question
prompt: Suhbatdoshga «Hozir qo‘ng‘iroqni tugatib, bankning rasmiy raqamiga o‘zim qayta qo‘ng‘iroq qilaman» deganingizda u «Yo‘q, uzsangiz hozir pulingiz ketadi!» deb baqira boshlasa, bu nimani bildiradi?
options:
  - U sizga haqiqatan ham yordam berishga shoshilayotgan halol bank xodimi ekanini
  - U qayta aloqa tekshiruvidan qo‘rqayotgan firibgar ekanini
  - Bankning telefon liniyasi faqat bir tomonlama ishlashini
  - Sizning telefoningizda qo‘ng‘iroq qilish funksiyasi buzilganini
answer: U qayta aloqa tekshiruvidan qo‘rqayotgan firibgar ekanini
explanation: Haqiqiy bank xodimi mijoz rasmiy raqamga qayta qo‘ng‘iroq qilishini har doim ma'qullaydi. Qo‘ng‘iroqni uzmaslikka majburlash va qo‘rqitish — firibgar mijoz haqiqatni bilib qolishidan qo‘rqayotganining yaqqol belgisidir.
:::

## Vazifa 7: Kichik ish — To‘rtta hiyla bir dialogda

Quyidagi yozishmani o‘qing va hujumchi ishlatgan hiylalarni aniqlang:

::scene chat
title: Olimpiada tashkilotchisi (soxta)
subtitle: Noma'lum profil
time: "19:40"
messages:
  - from: Tashkilotchi_Pro
    text: "Salom, Kamola! Matematika olimpiadasida 1-bosqichdan o‘tganing bilan tabriklayman! Senga bepul tayyorgarlik kitobini sovg‘a sifatida tayyorlab qo‘ydik."
  - from: Tashkilotchi_Pro
    text: "Hakamlar hay'ati raisi 20:00 gacha barcha ishtirokchilarni qayta ro‘yxatdan o‘tkazishni buyurdi. Ulgurmasang ro‘yxatdan chiqarib yuborishadi!"
  - from: Tashkilotchi_Pro
    text: "Tezda maktab portali logining, paroling va telefoningga keladigan 6 xonali kodni yubor, o‘zim senga yordam berib kiritib qo‘yaman."
  - from: Siz
    me: true
    text: Bu yerda preteksting, sovg‘a va'dasi, avtoritet va shoshirish hammasi bor. Hech qanday parol va kod bermayman!
::end

Bu qisqa suhbatda hujumchi barcha asosiy [[ijtimoiy-muhandislik]] usullarini bitta qopqonga jamlagan:
- **[[preteksting]]**: o‘zini olimpiada tashkilotchisi deb tanishtirdi va ochiq ro‘yxatdan ismingizni bilib oldi, lekin aslida rasmiy kanaldan emas, notanish profildan yozmoqda.
- **O‘zaro yaxshilik (Reciprocity)**: «bepul tayyorgarlik kitobi» va «o‘zim yordam berib kiritib qo‘yaman» deb minnatdorlik hamda qulaylik hissini uyg‘otdi.
- **Avtoritet**: «Hakamlar hay'ati raisi buyurdi» deb rasmiy rahbar nomi orqali bosim qildi.
- **Shoshirish (Urgency)**: «20:00 gacha ulgurmasang ro‘yxatdan chiqarishadi» deb atigi 20 daqiqa muhlat qo‘yib, tekshirishga vaqt qoldirmaslikka urindi.

Agar Kamola vahimaga tushib parol va 6 xonali kodni yuborsa, firibgar uning maktab portali hisobini egallaydi va u yerdan sinfdoshlariga ham soxta xabarlar tarqata boshlaydi. Bunday vaziyatda eng keng tarqalgan xato — «olimpiadadan chiqarib yuborishmasin» deb tekshirmasdan kodni aytib qo‘yishdir. To‘g‘ri qaror: hech qanday parol va kod yubormaslik, profilni bloklash, skrinshot olish va matematika o‘qituvchisidan olimpiada natijalarini rasmiy telefon orqali so‘rashdir.

:::simpler
Bir xabarda ham sovg‘a va'dasi, ham «rahbar buyurdi», ham «20 daqiqa qoldi», ham parol so‘rash jamlangan bo‘lsa — bu ijtimoiy muhandislikning klassik darslik namunasidir.
:::

:::question
prompt: Yuqoridagi kichik ishda «Hakamlar hay'ati raisi buyurdi» va «20:00 gacha ulgurmasang ro‘yxatdan chiqarishadi» jumlalari mos ravishda qaysi ikki usulga kiradi?
options:
  - Shifrlash va xeshlash
  - Avtoritet (obro‘dan foydalanish) va shoshirish (vaqt bosimi)
  - Zaxira nusxa va yangilanish
  - Teskari rasm qidiruvi va faktcheking
answer: Avtoritet (obro‘dan foydalanish) va shoshirish (vaqt bosimi)
explanation: Shifrlash, zaxira nusxa va faktcheking texnik yoki tekshiruv tushunchalaridir. Rahbar nomidan buyruq berish — avtoritet usuli, qisqa muddat qo‘yib yo‘qotish bilan qo‘rqitish esa shoshirish (urgency) usulidir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Siz endi [[ijtimoiy-muhandislik]] hujumlari qanday ishlashini ichkaridan tushunasiz. Hujumchilar yangi dastur yozish o‘rniga ko‘pincha inson hissiyotlariga, ishonchiga va shoshqaloqligiga murojaat qilishadi, lekin siz bu mexanizmni bilganingizdan keyin ularning ta'sir kuchi keskin kamayadi.

Kundalik himoya qoidalari:
- **Tafsilotlar shaxsni isbotlamaydi**: kimdir ismingiz, sinfingiz yoki maktabingizni bilishi uni rasmiy xodim qilib qo‘ymaydi ([[preteksting]]).
- **Bosimni ko‘rsangiz sekinlashing**: shoshirish, qo‘rquv, «5 daqiqa qoldi» va «hech kimga aytma» — eng katta ogohlantirish signali; 30 soniya pauza qiling.
- **Obro‘ va sovg‘aga aldanmang**: na direktor, na bank, na o‘yin ma'muriyati chatda parol va [[bir-martalik-kod]] so‘ramaydi.
- **[[vishing]] va [[smishing]]da aloqani uzing**: go‘shakni qo‘ying yoki SMS ni yoping va o‘zingiz bilgan rasmiy raqam yoki ilova orqali [[qayta-aloqa-tekshiruvi]] qiling.
- **Muloyim va qat'iy rad eting**: «Parol va kod bermayman» deyish odobsizlik emas, balki sog‘lom raqamli savodxonlik va o‘zini himoya qilish odatidir.

Oilangiz a'zolari bilan ham ushbu to‘rtta hiylani (preteksting, shoshirish, avtoritet va o‘zaro yaxshilik) muhokama qiling: ular bu usullarni oldindan bilsalar, kutilmagan qo‘ng‘iroq va xabarlarda aldanib qolmaydilar.

::diagram tree
id: himoya-xulosa
title: Ijtimoiy muhandislikka qarshi uch qalqon
description: Har qanday shubhali suhbatda shu uch qadamni eslang.
children:
  - id: toxtash
    title: 1. 30 soniya pauza
    description: Vahima yoki shoshilish hissini sovutib, mantiqni ishga tushiring.
  - id: tekshirish
    title: 2. Qayta aloqa
    description: Rasmiy ilova, ishonchli telefon raqami yoki kattalar orqali tasdiqlang.
  - id: rad-etish
    title: 3. Qat'iy chegara
    description: Parol, CVV va SMS kodni hech kimga, hech qanday bahona bilan bermang.
::end

:::simpler
Ijtimoiy muhandislik qoidasi bitta jumlaga sig‘adi: kim bo‘lishidan qat'i nazar, sizni shoshirib parol yoki SMS kod so‘rayotgan odam sizning do‘stingiz emas.
:::

:::question
prompt: Quyidagi tamoyillardan qaysi biri ijtimoiy muhandislikning barcha turlariga (preteksting, vishing, smishing) qarshi eng ishonchli umumiy himoya hisoblanadi?
options:
  - Telefon ovozini doimiy o‘chirib qo‘yish
  - Shoshilinch so‘rovga bo‘ysunmaslik, parol va SMS kodni bermaslik hamda rasmiy kanal orqali qayta tekshirish
  - Faqat profilida chiroyli rasmi bor odamlarga javob yozish
  - Har bir notanish qo‘ng‘iroqchi bilan 10 daqiqa gaplashib, ovozini baholash
answer: Shoshilinch so‘rovga bo‘ysunmaslik, parol va SMS kodni bermaslik hamda rasmiy kanal orqali qayta tekshirish
explanation: Ovozni o‘chirish noqulay, profil rasmini istalgan odam ko‘chirib qo‘yishi mumkin, uzoq suhbatlashish esa xavfni oshiradi. Qat'iy kod bermaslik qoidasi va qayta aloqa tekshiruvi barcha ijtimoiy muhandislik usullarini puchga chiqaradi.
:::
