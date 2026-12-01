---
id: metamalumot
title: Metama'lumot
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: forensika-asoslari
moduleTitle: Forensika asoslari
moduleOrder: 4
lessonOrder: 2
prerequisites:
  - fayl-turi
  - ijtimoiy-tarmoq-maxfiyligi
hasTerminal: false
---

## Senariy

Olim uyining balkonidan quyosh botishini rasmga olib, asl fayl holida ochiq foto forumga joyladi:

::scene chat
title: Foto to‘garak
subtitle: 18 a'zo
time: "16:40"
messages:
  - from: Olim
    text: Balkondan tushirgan quyosh botishi rasmimni forumga yukladim, ko‘ringlar!
  - from: Aziza
    text: Olim, fayl ichida uyingning aniq GPS koordinatasi qolib ketibdi. Tezda o‘chir!
  - from: Siz
    me: true
    text: Telefon surat ichiga ko‘rinmas EXIF metama'lumotini yozib qo‘yadi. Uni tozalab yuklash kerak.
::end

Rasmda hech qanday ko‘cha belgisi, uy raqami yoki tanish bino ko‘rinmasa ham, faylning ko‘zga ko‘rinmas ichki qismida Olimning aniq uy manzili saqlanib qolgan edi. Bu darsda metama'lumot nima ekanini, suratlardagi EXIF va hujjatlardagi muallif izlarini, ular qachon o‘chib qachon saqlanib qolishini hamda o‘zingizni qanday himoyalashni chuqur o‘rganasiz.

## Vazifa 1: Metama'lumot nima?

[[metamalumot|Metama'lumot]] (metadata) — bu **«ma'lumot haqidagi ma'lumot»** demakdir. Kompyuter va telefonlarda yaratilgan deyarli har bir [[fayl]] ikki qismdan iborat bo‘ladi: ko‘zingiz ko‘radigan asosiy mazmun (suratning o‘zi, hujjat matni yoki ovoz yozuvi) va fayl ichiga yozib qo‘yiladigan qo‘shimcha texnik pasport — metama'lumot.

Metama'lumotlar fayllarni tartiblash uchun yaratilgan: masalan, telefon galereyangiz suratlarni sana va shahar bo‘yicha avtomatik guruhlashi yoki ofis dasturi hujjatni oxirgi marta kim tahrirlaganini ko‘rsatishi aynan shu yozuvlar hisobiga ishlaydi.

Biroq ko‘pchilik foydalanuvchilar bu ma'lumotlar faylning **o‘z ichida** sayohat qilishini bilishmaydi. Siz surat yoki PDF hujjatni boshqa odamga yuborganingizda, uning ichidagi metama'lumot ham birga ketadi. Yangi o‘rganuvchilar ko‘pincha «rasmda faqat osmon bor, unda hech qanday shaxsiy narsa yo‘q» deb xato o‘ylashadi — aslida fayl ichida o‘nlab texnik maydonlar bo‘lishi mumkin. Turli fayllarda nimalar saqlanishini bosib ko‘ring:

::diagram tree
id: metamalumot
title: Metama'lumot turlari
description: Har bir fayl turi o‘ziga xos qo‘shimcha texnik ma'lumotlarni ichida saqlashi mumkin.
children:
  - id: rasm
    title: Surat (JPG / HEIC)
    description: Telefon yoki kamera modeli, suratga olingan aniq soniya, kamera sozlamalari va yoqilgan bo‘lsa GPS koordinatasi.
  - id: hujjat
    title: Hujjat (PDF / DOCX / PPTX)
    description: Muallif ismi, kompyuter foydalanuvchi nomi, yaratilgan dastur, tahrir qilingan sana va tahrir soni.
  - id: audio
    title: Ovoz va video (MP3 / MP4)
    description: Yozib olingan qurilma turi, yaratilgan sana, davomiyligi va ba'zan joylashuv koordinatasi.
::end

:::simpler
Kitobda hikoyadan tashqari orqa muqovada muallif ismi, yil va bosmaxona nomi yoziladi. Fayllardagi metama'lumot ham xuddi shunday pasport yozuvlaridir.
:::

:::question
prompt: Quyidagilardan qaysi biri rasm faylining metama'lumotiga kiradi?
options:
  - Surat olingan aniq sana, kamera modeli va GPS koordinatasi
  - Rasmni ochish uchun kerak bo‘ladigan uy Wi-Fi tarmog‘i paroli
  - Forumda ro‘yxatdan o‘tgan barcha foydalanuvchilar ro‘yxati
  - Telefon egasining bank kartasi va ilova kirish PIN kodi
answer: Surat olingan aniq sana, kamera modeli va GPS koordinatasi
explanation: Rasm faylida Wi-Fi paroli, forum foydalanuvchilari ro‘yxati yoki bank kartasi PIN kodi saqlanmaydi. Metama'lumot surat qachon, qaysi qurilmada va (yoqilgan bo‘lsa) qayerda olinganini saqlaydi.
:::

## Vazifa 2: Suratlardagi EXIF yozuvlari

Telefon va raqamli fotoapparatlar suratga olgan soniyada fayl boshiga [[exif]] (Exchangeable Image File Format) deb ataladigan maxsus bo‘lim yozadi. EXIF ichida odatda qurilma ishlab chiqaruvchisi va modeli, suratga olish vaqti (yil-oy-kun soat:daqiqa:soniya) hamda linza sozlamalari turadi.

Eng sezgir maydon esa — **GPS [[geolokatsiya|geolokatsiyasi]]**. Agar kamera ilovasiga «Joylashuv» ruxsati berilgan bo‘lsa, har bir surat ichiga kenglik (latitude) va uzunlik (longitude) koordinatalari bir necha metr aniqlikda yozib qo‘yiladi. Istalgan odam shu ikki sonni xaritaga kiritib, surat aynan qaysi uyning balkonidan yoki qaysi maktab hovlisidan olinganini bir zumda topadi.

Raqamli [[forensika]] va [[osint]] mutaxassislari dalil tekshirganda birinchi bo‘lib aynan EXIF maydonlarini ko‘rishadi. Yangi o‘rganuvchilar esa ko‘pincha rasmning o‘zini ko‘rib «bu yerda hech qanday manzil yo‘q» deb xotirjam bo‘lishadi.

::compare
leftTitle: Ko‘zga ko‘rinadigan surat
rightTitle: Yashirin EXIF qismi
rows:
  - label: Nima ko‘rinadi
    left: Faqat osmon va quyosh botishi
    right: O‘nlab texnik matnli maydonlar
    diff: true
  - label: Vaqt
    left: Taxminan kechqurun
    right: 2026-11-29 16:38:14
    diff: true
  - label: Joylashuv
    left: Ko‘cha yoki uy ko‘rinmaydi
    right: Aniq GPS kenglik va uzunlik koordinatasi
    diff: true
  - label: Qurilma
    left: Noma'lum
    right: Telefon modeli va kamera dasturi
    diff: true
::end

:::simpler
Siz rasmga qarab faqat osmonni ko‘rasiz, lekin uning ichki EXIF qismida rasm qaysi telefonda, qaysi soniyada va xaritadagi qaysi nuqtada olingani yozilgan bo‘lishi mumkin.
:::

:::question
prompt: Suratlardagi EXIF ma'lumotlari qanday shaxsiy xavf tug‘dirishi mumkin?
options:
  - Rasmning barcha ranglarini bir zumda qora-oqqa o‘zgartirib yuboradi
  - Telefon batareyasi va ekranini butunlay ishdan chiqarib qo‘yadi
  - Surat olingan GPS joylashuvi va kundalik tartibingizni oshkor qiladi
  - Telefondagi barcha parollarni internetga avtomatik chiqarib yuboradi
answer: Surat olingan GPS joylashuvi va kundalik tartibingizni oshkor qiladi
explanation: EXIF rasm rangiga, batareyaga yoki parollarga ta'sir qilmaydi. Asosiy maxfiylik xavfi — yoqilgan GPS koordinatalari va aniq vaqt belgilari orqali uyingiz, maktabingiz va qachon qayerda bo‘lishingiz begonalarga oshkor bo‘lishidir.
:::

## Vazifa 3: Asl fayl yuborilganda nima saqlanib qoladi?

Ko‘p yirik ijtimoiy tarmoqlar va messenjerlar oddiy «Rasm sifatida» yuborilgan suratlarni hajmini kichraytirish (siqish) uchun qayta ishlaydi va shu jarayonda ko‘pincha EXIF metama'lumotini o‘chirib tashlaydi. Lekin **bunga hech qachon ko‘r-ko‘rona ishonib bo‘lmaydi**.

Nega? Chunki quyidagi to‘rt holatda barcha EXIF va GPS ma'lumotlari **to‘liq saqlanib qoladi**:
1. Messenjerda rasmni «Siqmasdan / **Fayl sifatida**» yuborganingizda;
2. Elektron pochta (email) orqali ilova qilib jo‘natganingizda;
3. Bulutli xotira havolasi yoki ZIP arxiv ichida ulashganingizda;
4. Senariydagi Olim kabi ochiq foto forumga yoki kichik saytga asl fayl holida yuklaganingizda.

Shuning uchun [[maxfiylik]] uchun platformaning o‘zi tozalab berishiga umid qilmasdan, shaxsiy suratlardan GPS ma'lumotini oldindan o‘zingiz nazorat qilishingiz eng ishonchli yo‘ldir.

::scene monitor
title: Metama'lumot tekshiruvi
time: "16:42"
metric: Faylda topilgan maxfiy maydonlar
from: 0
to: 5
alert: "Ogohlantirish: sayr.jpg ichida GPS koordinata va qurilma nomi bor"
action: EXIF ma'lumotlari tozalandi va GPS yozish o‘chirildi
result: Surat shaxsiy manzilsiz xavfsiz holga keltirildi.
::end

:::simpler
Rasmni «fayl sifatida», pochtada yoki arxivda yuborganingizda uning ichidagi barcha yashirin EXIF va GPS izlari o‘chmay saqlanib qoladi.
:::

:::question
prompt: Nima uchun suratni ochiq forumga «asl fayl» ko‘rinishida yoki messenjerda «Fayl sifatida» yuklashdan oldin EXIF ni tekshirish kerak?
options:
  - Asl fayl ichida doim barcha bank kartalaringiz raqami avtomatik yozilib qoladi
  - Siqilmagan asl faylni boshqa hech bir kompyuter va telefonda ochib bo‘lmaydi
  - Asl surat faylini yuborsangiz, SIM kartangizdagi telefon raqamingiz o‘zgarib ketadi
  - Siqilmagan asl faylda GPS koordinata, vaqt va qurilma ma'lumoti saqlanib qoladi
answer: Siqilmagan asl faylda GPS koordinata, vaqt va qurilma ma'lumoti saqlanib qoladi
explanation: Surat faylida bank kartasi raqami yozilmaydi, asl fayl boshqa qurilmalarda ham ochiladi va telefon raqamini o‘zgartirmaydi. Xavf shundaki, siqilmagan asl faylda EXIF (GPS, vaqt, qurilma modeli) saqlanib qoladi.
:::

## Vazifa 4: Metama'lumotlardan himoyalanish odati

Shaxsiy ma'lumotlaringizni metama'lumot sizishidan himoyalash uchun murakkab dastur sotib olish shart emas. Uchta sodda va samarali kundalik odat deyarli barcha xavfni yo‘qotadi.

Birinchi va eng muhim qadam — **manbada to‘xtatish**: telefon sozlamalariga kirib, Kamera ilovasining «Joylashuv (Location / GPS)» ruxsatini «Hech qachon» holatiga o‘tkazing. Shunda bundan buyon oladigan birorta ham suratingizga uy yoki maktab koordinatasi yozilmaydi.

Ikkinchi qadam — **yuborishdan oldin tozalash**: agar eski suratni ochiq saytga yuklamoqchi bo‘lsangiz, avval telefon galereyasidagi «Joylashuv ma'lumotini olib tashlash» bandidan foydalaning yoki metama'lumot tozalovchi vosita ishlating. Uchinchi qadam — **hujjat xossalarini ko‘rish**: tanlov yoki ochiq forumga PDF/DOCX yuborishdan oldin «Fayl -> Xossalar (Properties)» bo‘limidagi muallif nomini tekshiring.

::steps
- title: 1. Kamera joylashuvini o‘chiring
  body: Telefon sozlamalarida Kamera ilovasi uchun «Joylashuv (GPS)» ruxsatini butunlay o‘chirib qo‘ying.
- title: 2. Eski suratlarni yuborishdan oldin tozalang
  body: Ochiq forum yoki begonalarga asl surat yuborishdan oldin EXIF/GPS maydonlarini olib tashlang.
- title: 3. Hujjat xossalarini tekshiring
  body: Ochiq joyga PDF yoki DOCX yuklayotganda «Muallif» maydonida ortiqcha haqiqiy ism yoki maktab nomi yo‘qligiga qarang.
::end

:::simpler
Eng oson himoya — telefon kamera sozlamasida joylashuvni bir marta o‘chirib qo‘yish. Shunda yangi suratlar ichiga uy manzilingiz umuman yozilmaydi.
:::

:::question
prompt: Yangi olinadigan suratlarga GPS manzilingiz yozilib qolmasligi uchun eng samarali birinchi qadam qaysi?
options:
  - Har safar surat faylining nomini boshqa inglizcha so‘zlarga almashtirish
  - Telefon sozlamasida Kamera ilovasi uchun GPS joylashuvni o‘chirish
  - Telefon ekranining yorug‘ligini doimiy eng past darajaga tushirib qo‘yish
  - Suratni yuborishdan oldin oddiy ZIP arxiv ichiga solib siqib qo‘yish
answer: Telefon sozlamasida Kamera ilovasi uchun GPS joylashuvni o‘chirish
explanation: Fayl nomini o‘zgartirish, ekran yorug‘ligini pasaytirish yoki ZIP ga solish EXIF baytlarini o‘chirmaydi (ZIP asl faylni EXIF bilan birga saqlaydi). Kamera sozlamasida GPS ni o‘chirish muammoni ildizidan hal qiladi.
:::

## Vazifa 5: Ofis hujjatlari (PDF, DOCX, PPTX) ichidagi yashirin izlar

Ko‘pchilik o‘quvchilar metama'lumot faqat suratlarda bo‘ladi deb o‘ylashadi. Aslida **ofis hujjatlari** — `.docx`, `.pptx`, `.xlsx` va `.pdf` fayllari — ba'zan suratlardan ham ko‘proq shaxsiy ma'lumot saqlaydi.

Siz matn muharriri yoki taqdimot dasturida yangi fayl saqlaganingizda, dastur faylning xossalariga avtomatik ravishda kompyuterdagi foydalanuvchi hisobi nomini (masalan, `Muallif: Karimov_Ali`), tashkilot nomini, oxirgi tahrirlagan odam ismini, hujjat ustida necha daqiqa ishlanganini va qaysi dastur versiyasida yaratilganini yozib qo‘yadi. Ba'zan hujjat ichida o‘chirilgan izohlar (comments) yoki eski tahrir tarixi ham qolib ketishi mumkin.

Masalan, anonim tarzda qatnashiladigan onlayn insho tanloviga `insho_42.pdf` faylini yubordingiz, matn ichida ismingizni yozmadingiz — ammo PDF xossalarida `Author: Laylo_14maktab` turgan bo‘lsa, anonimlik darhol buziladi. Shu sababli har qanday ochiq hujjatni ulashishdan oldin dasturning «Hujjatni tekshirish / Shaxsiy ma'lumotlarni tozalash» (Inspect Document / Properties) bo‘limini ko‘zdan kechirish foydali odatdir.

::compare
leftTitle: Hujjatning ko‘rinadigan matni
rightTitle: Hujjat ichidagi yashirin metama'lumot
rows:
  - label: Muallif
    left: Matnda ism yozilmagan (anonim)
    right: "Author: Laylo_14maktab (kompyuter hisobi)"
    diff: true
  - label: Yaratilgan muhit
    left: Ko‘rinmaydi
    right: Dastur nomi, versiyasi va operatsion tizim
    diff: true
  - label: Tarix va vaqt
    left: Faqat bugungi sana yozilgan
    right: Yaratilgan, tahrirlangan aniq vaqt va tahrirlar soni
    diff: true
::end

:::simpler
Hujjat varag‘iga ismingizni yozmasangiz ham, matn muharriri faylning orqa muqovasiga kompyuteringiz nomini va qachon yozganingizni avtomatik muhrlab qo‘yadi.
:::

:::question
prompt: Ochiq onlayn tanlovga anonim insho yuborish uchun `.docx` yoki `.pdf` tayyorladingiz va matn ichida ismingizni yozmadingiz. Shunga qaramay shaxsingiz qayerdan oshkor bo‘lib qolishi mumkin?
options:
  - Hujjatda oddiy qora rangli va standart o‘lchamli shrift ishlatilganidan
  - Hujjat metama'lumotidagi «Muallif» (Author) va kompyuter hisobi nomidan
  - Saqlangan PDF faylning umumiy hajmi 100 kilobaytdan kam bo‘lganidan
  - Insho matni kirill emas, o‘zbek lotin alifbosida yozilganidan
answer: Hujjat metama'lumotidagi «Muallif» (Author) va kompyuter hisobi nomidan
explanation: Shrift rangi, fayl hajmi va alifbo shaxsingizni oshkor qilmaydi. Ofis dasturlari avtomatik yozib qo‘yadigan «Muallif» va foydalanuvchi hisobi metama'lumotlari esa anonim hujjatda ham egasini bildirib qo‘yishi mumkin.
:::

## Vazifa 6: Metama'lumotni soxtalashtirish mumkin — tahlilchilar qanday tekshiradi?

Raqamli [[forensika]] bo‘yicha yana bir muhim haqiqatni bilishingiz kerak: metama'lumot juda foydali dalil, lekin u **mutlaqo o‘zgarmas haqiqat emas**.

Oddiy foydalanuvchi ham maxsus dastur orqali suratning EXIF sanasini 2020-yilga o‘zgartirib qo‘yishi, GPS koordinatasiga boshqa shahar nuqtasini yozib qo‘yishi yoki PDF muallifini boshqa ismga almashtirishi mumkin. Buni **metama'lumotni soxtalashtirish (metadata spoofing)** deyishadi.

Shuning uchun tajribali forensika va [[osint]] mutaxassislari hech qachon faqat bitta EXIF qatoriga ko‘r-ko‘rona ishonmaydi. Ular metama'lumotni boshqa mustaqil dalillar bilan solishtirishadi: masalan, EXIF da «qish, soat 12:00» yozilgan bo‘lsa-yu, suratda daraxtlar yashil va soyalar uzun kechki paytnikidek tushgan bo‘lsa — demak EXIF sanasi soxtalashtirilgan yoki kamera soati noto‘g‘ri bo‘lgan. Xuddi shuningdek, server loglari va [[xesh]] qiymatlari bilan o‘zaro tekshiruv o‘tkaziladi.

::diagram flow
- Surat yoki hujjatdan EXIF / metama'lumot o‘qiladi
- Ko‘rinadigan dalillar bilan solishtiriladi (soya, ob-havo, belgilar)
- Server loglari va fayl tizimi vaqtlari bilan tekshiriladi
- Ziddiyat yo‘qligi tasdiqlangach ishonchli xulosa chiqariladi
::end

:::simpler
Kitob muqovasidagi yilni qalam bilan o‘zgartirib yozish mumkin, lekin ichidagi voqealar boshqa yil haqida bo‘lsa yolg‘on darhol bilinadi. Forensikada ham EXIF doim boshqa dalillar bilan solishtiriladi.
:::

:::question
prompt: "Forensika tahlilchisi suratning EXIF maydonida `Date: 2026-01-15 13:00` yozilganini ko‘rdi, lekin suratda qalin yozgi barglar va tungi ko‘cha chiroqlari ko‘rinib turibdi. Bundan qanday to‘g‘ri xulosa chiqariladi?"
options:
  - EXIF har doim mutlaqo aniq bo‘ladi, demak suratdagi manzara noto‘g‘ri
  - Bu holat surat fayli aslida PDF hujjat ekanini isbotlaydi
  - EXIF vaqti kamera soati xatosi yoki soxtalashtirish tufayli ishonchsiz
  - Surat olinayotganda telefonda GPS joylashuv avtomatik o‘chib qolgan
answer: EXIF vaqti kamera soati xatosi yoki soxtalashtirish tufayli ishonchsiz
explanation: EXIF yozuvlarini o‘zgartirish mumkin va kamera soati ham adashgan bo‘lishi ehtimoldan xoli emas. Suratdagi vizual dalil bilan ziddiyat chiqqanda, tahlilchi EXIF ni ishonchsiz deb bilib boshqa manbalar bilan tekshiradi.
:::

## Vazifa 7: Kichik ish: Ochiq tanlovga yuklanadigan ikkita faylni tekshirish

Tasavvur qiling, do‘stingiz ochiq foto va insho tanlovining veb-saytiga ikkita asl faylni yuklamoqchi: `tonggi_bog.jpg` va `mening_inshom.pdf`. Yuklashdan oldin siz ularning metama'lumotlarini tekshirib chiqdingiz va quyidagilarni topdingiz:

1. **`tonggi_bog.jpg`** (asl surat fayli):
   - `Camera`: `Smartfon-Pro 12`
   - `DateTime`: `2026-11-28 07:12:44`
   - `GPSPosition`: `40.4897 N, 68.7842 E` (do‘stingizning uyi yonidagi bog‘ nuqtasi)
2. **`mening_inshom.pdf`** (matnda faqat taxallus yozilgan):
   - `Author`: `Dilshod_9B_21maktab`
   - `Creator`: `Ofis-Muharrir 7.4`
   - `SourcePath`: `C:\Users\Dilshod_Uy\Desktop\tanlov\`

Ko‘rib turganingizdek, do‘stingiz matnda haqiqiy ismini ham, uy manzilini ham yozmagan, lekin ikkala faylning yashirin metama'lumoti uning uyi joylashuvini, maktabini, sinfini va to‘liq ismini ochiq internetga chiqarib yuborishi mumkin edi.

To‘g‘ri himoya qarori: (1) `tonggi_bog.jpg` dan barcha EXIF/GPS maydonlarini tozalab (yoki joylashuvsiz toza nusxasini eksport qilib) yuklash va telefonda Kamera GPS ruxsatini o‘chirish; (2) `mening_inshom.pdf` ning xossalaridan `Author` va `SourcePath` maydonlarini olib tashlab qayta saqlash.

::compare
leftTitle: Tekshirilgan fayl
rightTitle: Topilgan maxfiylik xavfi va yechim
rows:
  - label: tonggi_bog.jpg
    left: GPS koordinata va aniq tonggi soat saqlangan
    right: EXIF/GPS ni tozalab yuklash va kamerada GPS ni o‘chirish
    diff: true
  - label: mening_inshom.pdf
    left: Author (ism, sinf, maktab) va papka yo‘li qolgan
    right: Hujjat xossalarini tozalab yangi PDF sifatida saqlash
    diff: true
::end

:::simpler
Ochiq saytga rasm ham, PDF ham yuklashdan oldin «ichki pasportini» tekshiring: rasmdan GPS va EXIF ni, hujjatdan esa Muallif va kompyuter nomini tozalang.
:::

:::question
prompt: Do‘stingizning yuqoridagi ikkita faylini ochiq tanlov saytiga xavfsiz yuklash uchun qaysi harakat TO‘LIQ to‘g‘ri?
options:
  - Suratdan EXIF/GPS ni, PDF xossalaridan esa muallif va yo‘lni tozalab saqlash
  - Faqat `tonggi_bog.jpg` nomini `rasm1.jpg` ga o‘zgartirib, ikkalasini yuklash
  - Ikkala faylni bitta ZIP arxivga solib yuklash, shunda metama'lumot o‘zi yo‘qoladi
  - Faqat PDF faylini tekshirish, chunki rasmlarda joylashuv koordinatasi saqlanmaydi
answer: Suratdan EXIF/GPS ni, PDF xossalaridan esa muallif va yo‘lni tozalab saqlash
explanation: Fayl nomini o‘zgartirish yoki ZIP arxivga solish ichki metama'lumotlarni o‘chirmaydi, suratlarda esa GPS EXIF saqlanishi mumkin. Faqat surat EXIF/GPS ini ham, PDF muallif/yo‘l xossalarini ham tozalash to‘liq himoya beradi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

[[metamalumot|Metama'lumot]] — raqamli dunyoning ko‘rinmas izidir. U suratlarda [[exif]] (kamera, vaqt, [[geolokatsiya]]), hujjatlarda esa muallif nomi, dastur va kompyuter yo‘li ko‘rinishida yashiringan bo‘ladi.

Raqamli [[forensika]] va [[osint]] mutaxassisi uchun bu qimmatli dalil (lekin doim boshqa dalillar bilan solishtirilishi kerak, chunki uni soxtalashtirish mumkin). O‘z [[maxfiylik|maxfiyligingiz]] uchun esa uchta oltin odat yetarli: kamerada GPS ni o‘chiring, asl fayllarni yuborishdan oldin EXIF ni tozalang va ochiq PDF/DOCX hujjatlardagi «Muallif» maydonini tekshiring.

Fayl ulashishdan oldin qisqa tekshiruv ro‘yxati:
- Telefon sozlamasidan Kamera ilovasining joylashuv (GPS) ruxsatini o‘chirib qo‘ying — shunda uyda va maktabda olingan suratlarga koordinata yozilmaydi.
- Tanlov, forum yoki notanish odamga rasm yuborishda uni «Fayl sifatida» jo‘natmang, yuborishdan oldin EXIF ni tozalang.
- Ochiq PDF yoki DOCX topshirishdan avval hujjat xossalarini ochib, to‘liq ismingiz va kompyuter foydalanuvchi yo‘li qolib ketmaganini tekshiring.

Shu bilan siz Kiberxavfsizlik asoslari yo‘lining barcha darslarini yakunladingiz.

::steps
- title: 1. Kamerada GPS ni o‘chiring
  body: Yangi suratlarga uy va maktab koordinatasi yozilmasligi uchun Kamera ilovasining joylashuv ruxsatini o‘chiring.
- title: 2. Asl fayllarga ishonib qolmang
  body: Messenjerda «Fayl sifatida», pochtada, arxivda yoki ochiq forumda EXIF saqlanib qoladi — avval tozalang.
- title: 3. Hujjat va dalilni ikki tomonlama tekshiring
  body: Ochiq PDF/DOCX xossalaridan shaxsiy ismni oling; tahlil paytida esa metama'lumotni boshqa dalillar bilan solishtiring.
::end

:::simpler
Metama'lumot — fayl ichidagi ko‘rinmas pasport. O‘zingizni asrash uchun kamerada GPS ni o‘chiring va ochiq ulashishdan oldin rasm hamda hujjat xossalarini tozalang.
:::

:::question
prompt: Metama'lumotlar va ularning xavfsizligi haqidagi quyidagi fikrlardan qaysi biri TO‘G‘RI?
options:
  - Metama'lumot faqat `.jpg` suratlarda bo‘ladi, `.pdf` va `.docx` hujjatlarda bo‘lmaydi
  - Rasmni messenjerda «Fayl sifatida» yuborganda EXIF va GPS yozuvlari o‘zi o‘chadi
  - Fayl ichidagi EXIF sanasini hech qanday dastur bilan o‘zgartirib bo‘lmaydi
  - Surat va hujjatlarda ham metama'lumot bo‘ladi, tahlilda uni boshqa dalillar bilan tekshirish kerak
answer: Surat va hujjatlarda ham metama'lumot bo‘ladi, tahlilda uni boshqa dalillar bilan tekshirish kerak
explanation: Ofis hujjatlarida ham metama'lumot bo‘ladi, «Fayl sifatida» yuborilganda EXIF saqlanib qoladi, EXIF sanasini esa maxsus dastur bilan soxtalashtirish mumkin. To‘g‘ri fikr — metama'lumot suratda ham, hujjatda ham mavjud va tahlilda boshqa dalillar bilan tekshiriladi.
:::
