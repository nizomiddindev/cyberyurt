---
id: fishingni-tanish
title: Fishingni tanish
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 2
prerequisites:
  - havolani-oqish
  - kuchli-parol
hasTerminal: false
---

## Senariy

Kechqurun onangizning telefoniga kuryerlik xizmati nomidan shoshilinch xabar keldi:

::scene chat
title: Pochta xizmati
subtitle: Noma'lum raqam
time: "19:30"
messages:
  - from: Pochta yordam
    text: Posilkangiz 10 daqiqada qaytariladi! Manzilni tasdiqlash uchun chekni oching
    file: posilka_chek.pdf.apk
    size: 4,1 MB
  - from: Onam
    text: Voy, buvim yuborgan posilka bo‘lsa kerak! Hozir ochaymi?
  - from: Siz
    me: true
    text: To‘xtang! Oxiri .apk. Bu chek emas, telefon dasturi. Bu fishing!
    mark: .apk
::end

Hujumchi shoshiltirib qo‘rquv uyg‘otdi va telefon dasturini oddiy pochta cheki qilib ko‘rsatdi. Agar siz kengaytmani ko‘rib to‘xtatmaganingizda, telefonga zararli dastur o‘rnatilib qolar edi. Bu darsda [[fishing]] hujumlarining barcha ko‘rinishlarini — xabarlar, elektron pochta sarlavhalari, soxta fayllar, qo‘ng‘iroqlar va buzilgan do‘st akkauntlari orqali keladigan tuzoqlarni ajratishni o‘rganasiz.

## Vazifa 1: Fishing nima va nega odamlar ishonadi?

[[fishing|Fishing]] (inglizcha *phishing* — «baliq ovlash» so‘zidan olingan) — bu kompyuterdagi dasturiy xatoni emas, insonning ishonuvchanligi va hissiyotlarini nishonga oladigan hujum turi. Hujumchi texnik buzish bilan ovora bo‘lish o‘rniga [[ijtimoiy-muhandislik]] usullari bilan odamni o‘z qo‘li bilan [[parol]], karta ma'lumoti yoki [[bir-martalik-kod|tasdiqlash kodini]] berishga ko‘ndiradi.

Nega hatto aqlli va tajribali odamlar ham ba'zan fishingga tushib qolishadi? Chunki hujumchilar miyamizning tezkor reaksiya qismiga ta'sir qilishadi: ular sun'iy shoshilinchlik («10 daqiqada hisobingiz o‘chadi!»), qo‘rquv («Jarima yozildi!») yoki kutilmagan quvonch («Yangi telefon yutdingiz!») uyg‘otishadi. Odam kuchli hissiyot paytida tanqidiy fikrlashni va havolani tekshirishni unutadi.

Yangi boshlovchilar ko‘pincha «fishing xabarlari doim imlo xatolari ko‘p va g‘alati tilda yoziladi» deb o‘ylashadi. Zamonaviy firibgarlar xabarlarni juda chiroyli, bexato o‘zbek tilida, hatto rasmiy logotip va dizayn nusxasi bilan tayyorlashadi. Shuning uchun chiroyli ko‘rinishga emas, **xabar sizni nimaga undayotganiga** va **haqiqiy manzilga** qarang. Quyidagi uchta asosiy hissiyot tuzog‘ini bosib o‘qing:

::diagram tree
id: ijtimoiy-muhandislik
title: Ijtimoiy muhandislik
description: Hujumchilar odamni xotirjam tekshirishdan to‘xtatish uchun ko‘pincha uchta hissiyotdan foydalanadi.
children:
  - id: shoshilish
    title: Shoshiltirish
    description: "«10 daqiqa qoldi» yoki «Hoziroq tasdiqlang» deb yozadi, odam o‘ylashga va tekshirishga ulgurmasin."
  - id: qorquv
    title: Qo‘rquv uyg‘otish
    description: "«Hisobingiz bloklandi» yoki «Posilka qaytariladi» deb vahima soladi."
  - id: sovga
    title: Soxta sovg‘a va qiziqish
    description: "«Bepul bonus yutdingiz» yoki «Siz haqingizdagi video» deb havolani bosishga undaydi."
::end

:::simpler
Fishing tizimni emas, odamni aldaydi. Vahima, shoshilish yoki bepul sovg‘a va'dasi bilan sizni chalg‘itib, kalitingizni o‘z qo‘lingiz bilan so‘rab oladi.
:::

:::question
prompt: Fishing xabarlarida hujumchilar nima uchun doim tezroq harakat qilishni talab qiladi?
options:
  - Mobil internet aloqasi 10 daqiqadan so‘ng avtomatik o‘chib qolgani uchun
  - Qisqa va shoshilinch yozilgan xabarlar telefonda kamroq xotira egallagani uchun
  - Odam vahimaga tushib, xabar va havolani xotirjam tekshirishga ulgurmasligi uchun
  - Rasmiy bank va pochta xizmatlari faqat 5 daqiqalik muddat bilan ishlagani uchun
answer: Odam vahimaga tushib, xabar va havolani xotirjam tekshirishga ulgurmasligi uchun
explanation: Internet aloqasi bunday xabardan o‘chmaydi, matn ohangi xotira hajmiga ta'sir qilmaydi va rasmiy tashkilotlar chatda 5 daqiqada parol so‘ramaydi. Shoshiltirishning yagona maqsadi — odamning tekshirishiga yo‘l qo‘ymaslikdir.
:::

## Vazifa 2: Rasmiy xabar va fishing farqi

Fishing xabarini haqiqiy rasmiy bildirishnomadan ajratish uchun to‘rtta aniq alomatni tekshirish kifoya: **yuboruvchi manzili**, **xabar ohangi**, **[[url|havola]] [[domen|domeni]]** va **sizdan nima talab qilinayotgani**.

Masalan, haqiqiy pochta yoki bank xizmati xabari xotirjam axborot beradi va muammo bo‘lsa «rasmiy ilovaga kirib ko‘ring» deydi. Hech bir rasmiy tashkilot — na bank, na maktab ma'muriyati, na texnik yordam — chatda yoki xatda sizdan parol, bank kartasi PIN kodi, karta orqasidagi uch xonali kod yoki SMS orqali kelgan [[bir-martalik-kod|bir martalik kodni]] yuborishni so‘ramaydi.

Ko‘p o‘quvchilar «yuboruvchi nomida Pochta yordam deb yozilibdi va profil rasmi ham o‘xshash-ku» deb aldanishadi. Unutmang: messenjerda profil rasmi va ko‘rinadigan ismni istalgan odam ikki soniyada o‘zgartira oladi. Asl tekshiruv — tasdiqlangan rasmiy belgi, haqiqiy telefon raqami va havoladagi asosiy domendir.

::compare
leftTitle: Rasmiy xabar
rightTitle: Fishing xabari
rows:
  - label: Yuboruvchi
    left: Rasmiy tasdiqlangan manzil yoki qisqa raqam
    right: Noma'lum oddiy raqam yoki g‘alati pochta manzili
    diff: true
  - label: Ohangi
    left: Xotirjam, bosimsiz ma'lumot beradi
    right: Vahima uyg‘otib, daqiqalar ichida bajarishni talab qiladi
    diff: true
  - label: Havola domeni
    left: pochta.example
    right: pochta.example.tez-tekshir.example
    diff: true
  - label: Talab qilishi
    left: Rasmiy ilovaning o‘zida tekshiring
    right: Parol, karta kodi yoki SMS kodni darhol yuboring
    diff: true
::end

:::simpler
Rasmiy xizmat hech qachon chatda parol yoki SMS kod so‘ramaydi. Agar noma'lum raqam shoshiltirib havola, fayl yoki kod so‘rasa, bu aniq fishing.
:::

:::question
prompt: Quyidagi belgilardan qaysi biri xabarning fishing ekanini yaqqol ko‘rsatadi?
options:
  - Xabarda tashkilotning rasmiy domen manzili to‘g‘ri yozilgani
  - Xabarda parol so‘ramasdan rasmiy ilovani ochish tavsiya qilingani
  - Noma'lum raqam shoshiltirib, parol yoki SMS kodni yuborishni so‘ragani
  - Xabarda rasmiy ilova yangilanishi haqida xotirjam ma'lumot berilgani
answer: Noma'lum raqam shoshiltirib, parol yoki SMS kodni yuborishni so‘ragani
explanation: To‘g‘ri rasmiy domen, xotirjam axborot va ilovaning o‘zidan tekshirish tavsiyasi xavfsiz xabar belgisidir. Shoshiltirish hamda maxfiy parol yoki SMS kodni so‘rash esa fishingning eng aniq belgisidir.
:::

## Vazifa 3: Xabar ichidagi soxta fayl tuzog‘i

Fishing faqat soxta veb-sayt havolasi bilan cheklanmaydi. Hujumchilar ko‘pincha xabarga [[zararli-dastur]] biriktirib, uni oddiy chek, dars jadvali, to‘lov kvitansiyasi yoki rasm deb ko‘rsatishadi.

Senariyda onangizga kelgan `posilka_chek.pdf.apk` fayli buning eng ko‘p uchraydigan misolidir. Android telefonlarda `.apk` kengaytmasi — ilova o‘rnatuvchi fayl (kompyuterdagi `.exe` kabi). Agar foydalanuvchi uni ochib, «Noma'lum manbalardan o‘rnatish»ga ruxsat berib qo‘ysa, zararli ilova telefonga tushadi va kelgan barcha SMS kodlarni yashirincha hujumchiga uzatib turishi mumkin.

Xuddi shunday tuzoqlar kompyuterda `.pdf.exe`, `.docx.scr`, `.zip` ichidagi `.bat` yoki makroslarni yoqishni so‘raydigan soxta ofis hujjatlari ko‘rinishida keladi. Yangi o‘rganuvchilar «shunchaki yuklab ko‘ray, ochib qarayman xolos» deb xato qilishadi. Himoya qoidasi qat'iy: chatdan kelgan `.apk` fayllarini hech qachon o‘rnatmang (ilovalarni faqat rasmiy ilovalar do‘konidan oling), hujjat nomining eng oxirgi [[kengaytma|kengaytmasini]] esa har doim tekshiring.

::scene file
name: posilka_chek.pdf.apk
looks: Pochta cheki (PDF)
really: Android o‘rnatish dasturi
note: .apk fayli telefonga noma'lum dastur o‘rnatadi. Chatdan kelganda uni ochmang.
::end

:::simpler
Hujjat yoki rasm deb yuborilgan fayl oxiri `.apk` yoki `.exe` bilan tugasa, u chek emas, dastur. Bunday faylni telefoningizga ham, kompyuteringizga ham o‘rnatmang.
:::

:::question
prompt: Noma'lum raqamdan kelgan `posilka_chek.pdf.apk` fayli aslida nima va uning asosiy xavfi nimada?
options:
  - Faqat matn va chek raqamini ko‘rsatadigan, qurilmaga zarari yo‘q oddiy hujjat
  - Telefon ekranini bezash uchun mo‘ljallangan yuqori sifatli rasm va qog‘oz nusxasi
  - Pochta xizmatining rasmiy bo‘limlari va yetkazib berish xaritasi saqlangan fayl
  - Telefonga o‘rnatiladigan dastur bo‘lib, SMS kodlar va ma'lumotlarni o‘g‘irlashi mumkin
answer: Telefonga o‘rnatiladigan dastur bo‘lib, SMS kodlar va ma'lumotlarni o‘g‘irlashi mumkin
explanation: Fayl nomidagi birinchi `.pdf` qismi faqat chalg‘itish uchun qo‘yilgan; bu oddiy chek ham, rasm ham, xarita ham emas. Eng oxirgi `.apk` kengaytmasi Android dasturini bildiradi va zararli ilova qurilmadagi SMS va ma'lumotlarni o‘g‘irlashi mumkin.
:::

## Vazifa 4: Shubhali xabar kelsa nima qilish kerak?

Fishingga tushmaslikning eng kuchli himoya vositasi — murakkab dastur emas, balki **besh soniya to‘xtab o‘ylash** odatidir. Xabar sizni qanchalik shoshiltirmasin, uning ichidagi havolaga ham, faylga ham tegmang. Agar xabar bank, maktab yoki pochta nomidan kelgan bo‘lsa, o‘sha xabardan chiqib, rasmiy ilovani yoki saytni o‘zingiz alohida ochib tekshiring.

Yana bir juda muhim haqiqat: agar siz yoki yaqiningiz tasodifan soxta sahifaga parol kiritib qo‘ysa yoki shubhali faylni ochib yuborsa, **hech qachon qo‘rqib yashirmang**. Ko‘pchilik o‘smirlar «uyalib qolaman» yoki «ota-onam urishadi» deb jim o‘tirishadi, shu orada esa hujumchi hisobni to‘liq egallab oladi. Darhol to‘g‘ri choralar ko‘rilsa, zararni to‘xtatish yoki kamaytirish mumkin.

Agar parol kiritilgan bo‘lsa: darhol haqiqiy saytga kirib parolni almashtiring, agar o‘sha parol boshqa saytlarda ham ishlatilgan bo‘lsa ularning hammasida yangilang, faol seanslarni («Boshqa qurilmalardan chiqish») yoping va ota-onangiz yoki ustozingizga xabar bering.

::steps
- title: 1. To‘xtang va shoshilmang
  body: Xabardagi havola va faylga tegmang; 5 soniya tin olib, yuboruvchi va asl domenni tekshiring.
- title: 2. Rasmiy kanaldan tekshiring
  body: Pochta, maktab yoki bank ilovasini xabardan mustaqil ravishda o‘zingiz ochib, haqiqatan muammo bor-yo‘qligini ko‘ring.
- title: 3. Bloklang va tarqatmang
  body: Firibgarni bloklang, shikoyat (report) qiling va shubhali havolani do‘stlarga yubormang.
- title: 4. Xato yuz bersa — darhol harakat qiling
  body: Parolni haqiqiy saytda yangilang, begona qurilmalarni chiqarib yuboring, 2FA yoqing va kattalarga ayting.
::end

:::simpler
Shubhali xabar kelsa, hech narsani bosmang va rasmiy ilovani o‘zingiz ochib tekshiring. Agar xatolik bilan parol kiritib qo‘ysangiz, yashirmang — darhol parolni almashtiring.
:::

:::question
prompt: Do‘stingiz tasodifan fishing saytiga parolini kiritib qo‘ysa, birinchi bo‘lib nima qilishi kerak?
options:
  - Haqiqiy saytga kirib parolni darhol yangilash va begona seanslarni yopish
  - Telefonni butunlay o‘chirib qo‘yib, ertagacha hech qanday harakat qilmaslik
  - O‘sha havolani sinfdoshlarga yuborib, ular ham ochib tekshirishini so‘rash
  - Xatoni hech kimga aytmasdan, kelgan fishing xabarini chatdan o‘chirib qo‘yish
answer: Haqiqiy saytga kirib parolni darhol yangilash va begona seanslarni yopish
explanation: Kutib o‘tirish yoki faqat xabarni o‘chirish hujumchiga allaqachon olingan parol bilan hisobga kirish uchun vaqt beradi, havolani tarqatish esa do‘stlarni ham tuzoqqa tushiradi. Eng tezkor himoya — haqiqiy saytda parolni darhol o‘zgartirib, faol seanslarni uzishdir.
:::

## Vazifa 5: Elektron pochta sarlavhasi va soxta «Kimdan» manzili

Fishing ko‘pincha elektron pochta (email) orqali keladi. Elektron pochtada yuboruvchi ikki qismdan iborat ko‘rinadi: **ko‘rinadigan ism (Display Name)** va burchakli qavslar ichidagi **haqiqiy pochta manzili**. Masalan: `"Maktab ma'muriyati" <xabar@tezkor-sovga.example>`.

Telefon ekranida ko‘pincha faqat qalin qilib yozilgan ko‘rinadigan ism — `Maktab ma'muriyati` — ko‘rinadi, haqiqiy manzil esa yashirinib turadi. Firibgarlar aynan shundan foydalanib, ko‘rinadigan ismga istagan tashkilot nomini yozishadi. Shuning uchun shubhali xat kelganda albatta yuboruvchi nomini bosib, to‘liq elektron pochta manzilining `@` belgisidan keyingi domenini ko‘ring.

Yana bir alomat — **«Javob manzili» (Reply-To)** boshqa ekanligi. Ba'zan xatda «Kimdan» qismi rasmiyga o‘xshab ko‘rinadi, lekin «Javob berish»ni bossangiz xat butunlay boshqa begona manzilga ketadi. Yangi o‘rganuvchilar ko‘pincha faqat xat mavzusiga va chiroyli rasmiy imzoga qarab ishonishadi — har doim `@` dan keyingi domenni tekshirishni odat qiling.

::compare
leftTitle: Rasmiy elektron xat
rightTitle: Soxta fishing xati
rows:
  - label: Ko‘rinadigan ism
    left: 21-maktab ma'muriyati
    right: 21-maktab ma'muriyati
    diff: false
  - label: Haqiqiy pochta manzili
    left: info@maktab21.example
    right: admin@maktab-sovga-tekshir.example
    diff: true
  - label: Javob manzili (Reply-To)
    left: info@maktab21.example
    right: begona99@bepul-xat.example
    diff: true
::end

:::simpler
Konvert ustiga istalgan odam «Direktordan» deb yozishi mumkin. Haqiqiy jo‘natuvchini bilish uchun ismni bosib, `@` belgisidan keyingi manzilga qarang.
:::

:::question
prompt: Sizga `"Maktab ma'muriyati" <hisob@bepul-bonus.example>` manzilidan «Kundalik parolingizni tasdiqlang» degan xat keldi. Nimaga qarab bu xat soxta ekanini darhol bilasiz?
options:
  - Xat matni ingliz tilida emas, balki o‘zbek tilida yozilgani uchun
  - Haqiqiy domen maktabga tegishli emasligi va parol so‘ralgani uchun
  - Pochta manzili standart burchakli qavslar ichida ko‘rsatilgani uchun
  - Xat kunduzi emas, balki kechqurun soat sakkizda yuborilgani uchun
answer: Haqiqiy domen maktabga tegishli emasligi va parol so‘ralgani uchun
explanation: Xat tili, yuborilgan soati yoki standart burchakli qavs formati soxtalik belgisi emas. Asosiy dalil — `@` dan keyingi domen begona (`bepul-bonus.example`) va xat sizdan parol tasdiqlashni so‘ramoqda.
:::

## Vazifa 6: Do‘st akkauntidan keladigan fishing va ovozli qo‘ng‘iroqlar

Fishing har doim ham notanish raqamdan kelavermaydi. Eng makkor va ko‘p uchraydigan usullardan biri — **do‘stingiz yoki sinfdoshingizning buzilgan akkauntidan yozish**. Firibgar avval bir o‘quvchining hisobini egallab oladi, keyin uning barcha kontaktlariga shunday xabar tarqatadi: *«Salom, tanlovda qatnashyapman, menga ovoz berib yubor, mana havola»* yoki *«Shoshilinch 100 ming so‘m kerak, ertaga qaytaraman»*.

Odam yaqin do‘stining ismini va profil rasmini ko‘rib, hushyorligini yo‘qotadi va havolani bosib o‘zining ham parolini kiritib qo‘yadi. Shunday qilib hujum bitta sinfda zanjir kabi tarqaladi.

Shunga o‘xshash usul telefon qo‘ng‘irog‘i orqali ham bo‘ladi (buni **vishing** — ovozli fishing deyishadi): kimdir qo‘ng‘iroq qilib, o‘zini uyali aloqa operatori yoki bank xodimi deb tanishtiradi va «raqamingizni saqlab qolish uchun hozir kelgan SMS kodni ayting» deydi. Himoya qoidasi bitta: do‘stingiz pul yoki shubhali havolada ovoz so‘rasa, o‘sha chatda javob bermang — **boshqa kanaldan** (oddiy telefon qo‘ng‘irog‘i orqali yoki yuzma-yuz) uning o‘zidan so‘rab aniqlashtiring.

::scene chat
title: Jasur (sinfdosh)
subtitle: "Oxirgi kirish: hozirgina"
time: "20:12"
messages:
  - from: Jasur
    text: "Salom! Rasm tanlovida finalga chiqdim, iltimos shu yerda menga ovoz ber: https://ovoz-ber.example/tanlov"
  - from: Jasur
    text: Tezroq, 15 daqiqada tugaydi! Kirishda telefon raqam va kelgan kodni yozsang bo‘ldi
  - from: Siz
    me: true
    text: Jasurga telefon qilib so‘rayman — bu uning yozish uslubiga o‘xshamaydi va kod so‘rayapti.
::end

:::simpler
Do‘stingizning chatidan shoshilinch pul yoki «kirib ovoz ber» degan havola kelsa, chatda emas, to‘g‘ridan-to‘g‘ri telefon qo‘ng‘irog‘i bilan do‘stingizning o‘zidan so‘rang.
:::

:::question
prompt: Sinfdoshingizning messenjer profilidan kutilmaganda «Tanlovda menga ovoz ber, kirishda telefon raqaming va SMS kodni yoz» degan xabar keldi. Eng to‘g‘ri harakat qaysi?
options:
  - Yaqin sinfdoshingiz bo‘lgani uchun havolaga kirib, kelgan SMS kodni tezda kiritasiz
  - O‘sha ovoz berish havolasini yordam sifatida butun sinf guruhiga tarqatasiz
  - O‘sha chatda «Bu rostdan senmisan?» deb so‘rab, «Ha» desa kodni yuborasiz
  - Havolaga kirmaysiz va telefon qo‘ng‘irog‘i orqali sinfdoshingizdan tekshirasiz
answer: Havolaga kirmaysiz va telefon qo‘ng‘irog‘i orqali sinfdoshingizdan tekshirasiz
explanation: Agar hisob buzilgan bo‘lsa, o‘sha chat ichida «Ha, bu menman» deb firibgarning o‘zi javob yozadi. Havolani tarqatish sinfdoshlarni xavfga qo‘yadi, SMS kod kiritish esa sizning hisobingizni ham qo‘ldan chiqaradi. Faqat boshqa kanaldan (qo‘ng‘iroq/yuzma-yuz) tasdiqlash xavfsizdir.
:::

## Vazifa 7: Kichik ish: «Olimpiada mukofoti» xatini fosh qilish

Tasavvur qiling, pochtangizga shunday xat keldi:
- **Kimdan**: `"Olimpiada komissiyasi" <mukofot@olimpiada-yutuq.example>`
- **Mavzu**: `SHOSHILINCH! 15 daqiqa ichida sovg‘angizni tasdiqlang!`
- **Matn**: `Siz 9-sinf tanlovida maxsus sovg‘a yutdingiz. Uni olish uchun quyidagi sahifaga kirib, hisobingiz paroli va telefoningizga keladigan 6 raqamli kodni kiriting: https://olimpiada.example.yutuq-ol.example/tasdiq`
- **Ilova fayl**: `mukofot_blanka.pdf.exe`

Keling, barcha dalillarni bir joyga yig‘amiz. Bu bitta xat ichida siz o‘rgangan **beshta** fishing alomati birdaniga jamlangan: (1) pochta domeni rasmiy `olimpiada.example` emas, begona `olimpiada-yutuq.example`; (2) sun'iy shoshiltirish («15 daqiqa ichida!») va kutilmagan sovg‘a va'dasi; (3) havolada soxta subdomen tuzog‘i (`yutuq-ol.example`); (4) parol va 6 raqamli SMS kod so‘ralmoqda; (5) ilova fayl qo‘shaloq kengaytmali zararli dastur (`mukofot_blanka.pdf.exe`).

Bunday xatda birorta ham havolani bosish, faylni yuklash yoki javob yozish kerak emas — uni spam/fishing sifatida belgilab o‘chirish va agar shubhangiz bo‘lsa maktab ustozidan rasmiy tanlov haqida so‘rash yetarli.

::steps
- title: 1. Yuboruvchi va ohangni tekshiring
  body: "`mukofot@olimpiada-yutuq.example` begona domen va «15 daqiqa qoldi» degan sun'iy bosim bor."
- title: 2. Havola va talabni ko‘ring
  body: "Asl domen `yutuq-ol.example` (soxta subdomen) va parol hamda SMS kod talab qilinyapti."
- title: 3. Ilova faylni baholang
  body: "`mukofot_blanka.pdf.exe` oxirgi kengaytmasi `.exe` — bu hujjat emas, dastur."
- title: 4. Yakuniy qaror
  body: Hech narsani ochmang, xatni fishing sifatida belgilab o‘chiring.
::end

:::simpler
Bitta xatda shoshiltirish, begona pochta domeni, soxta havola, parol so‘rash va `.pdf.exe` fayl birga kelsa — bu aniq fishing. Ochmang va darhol o‘chiring.
:::

:::question
prompt: Yuqoridagi «Olimpiada mukofoti» xatiga nisbatan qaysi tahlil va qaror to‘g‘ri?
options:
  - Ilova fayl `.pdf` bilan boshlangani uchun avval faqat faylni ochib tekshirish xavfsiz
  - Xatda ko‘rinadigan ism «Olimpiada komissiyasi» bo‘lgani uchun unga ishonish mumkin
  - Bu aniq fishing — hech bir havola yoki faylni ochmasdan xatni belgilab o‘chirish kerak
  - Xatga javob yozib «men rostdan yutdimmi?» deb aniqlashtirib olish eng xavfsiz yo‘l
answer: Bu aniq fishing — hech bir havola yoki faylni ochmasdan xatni belgilab o‘chirish kerak
explanation: "`.pdf.exe` hujjat emas, ko‘rinadigan ismni istalgan odam yozishi mumkin, firibgarga javob yozish esa pochtangiz faol ekanini tasdiqlaydi va yangi hujumlarga sabab bo‘ladi. To‘g‘ri qaror — hech narsani ochmasdan xatni fishing deb belgilab o‘chirishdir."
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz [[fishing]] hujumlari qanday ishlashini to‘liq bilasiz: ular texnik zaiflikdan ko‘ra [[ijtimoiy-muhandislik]] — shoshiltirish, qo‘rquv va sovg‘a va'dasi orqali odamni aldaydi. Fishing xabarlari chatda, elektron pochtada, soxta `.apk`/`.exe` fayllarda, telefon qo‘ng‘iroqlarida va hatto do‘stingizning buzilgan akkauntida ham uchrashi mumkin.

O‘zingizni va yaqinlaringizni himoya qilish uchun doimo 5 soniya to‘xtab tekshiring: yuboruvchining haqiqiy manzili kim, havolaning asl domeni qaysi, faylning oxirgi kengaytmasi nima va nima uchun mendan maxfiy kod so‘ralyapti?

Shubhali xabar yoki qo‘ng‘iroqda darhol bajariladigan qisqa reja:
- Hech qachon chatdagi havola orqali bank yoki pochta hisobingizga kirmang — ilovani o‘zingiz alohida ochib tekshiring.
- Do‘stingiz hisobidan pul, ovoz berish yoki SMS kod so‘ralsa, o‘sha chatda emas, telefon qo‘ng‘irog‘i yoki yuzma-yuz gaplashib tasdiqlang.
- Agar tasodifan soxta sahifaga parol kiritib qo‘ysangiz, darhol o‘sha hisobning parolini almashtiring va faol sessiyalarni yoping.

Keyingi darsda parolingiz hatto sizib chiqqan taqdirda ham hisobingizni qutqarib qoladigan [[ikki-bosqichli-himoya]] haqida o‘rganasiz.

::diagram flow
- Shubhali xabar yoki qo‘ng‘iroq keladi
- 5 soniya to‘xtaysiz: shoshilish va hissiyotni chetga surasiz
- Manzil, domen, kengaytma va talabni tekshirasiz
- Rasmiy ilovadan mustaqil tekshirasiz yoki bloklab o‘chirasiz
::end

:::simpler
Fishingdan eng yaxshi qalqon — shoshilmaslik. Hech bir rasmiy tashkilot chatda parol, SMS kod so‘ramaydi va `.apk`/`.exe` fayl yubormaydi.
:::

:::question
prompt: Quyidagi qoidalardan qaysi biri barcha turdagi fishing hujumlariga qarshi eng ishonchli himoya hisoblanadi?
options:
  - Shoshilinch so‘rovda to‘xtab, rasmiy ilova yoki boshqa kanal orqali mustaqil tekshirish
  - Faqat imlo xatolari ko‘p xabarlardan ehtiyot bo‘lib, chiroyli yozilganlariga ishonish
  - Do‘stingiz akkauntidan kelgan barcha havolalarni ortiqcha tekshirmasdan ochaverish
  - SMS kod so‘ralganda xavfsizlik uchun faqat birinchi uchta raqamini aytib qo‘yish
answer: Shoshilinch so‘rovda to‘xtab, rasmiy ilova yoki boshqa kanal orqali mustaqil tekshirish
explanation: Zamonaviy fishing xabarlari bexato yozilishi mumkin, do‘stingizning akkaunti buzilgan bo‘lishi ehtimoldan xoli emas, SMS kodning hatto bir qismini ham hech kimga berish mumkin emas. Har doim mustaqil rasmiy kanaldan tekshirish eng ishonchli qoidadir.
:::
