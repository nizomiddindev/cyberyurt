---
id: ijtimoiy-tarmoq-maxfiyligi
title: Ijtimoiy tarmoq maxfiyligi
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 4
prerequisites:
  - ikki-bosqichli-himoya
  - fishingni-tanish
hasTerminal: false
---

## Senariy

Laylo maktab darvozasi oldida rasmga tushib ochiq profiliga qo‘ygach, notanish odam unga yozib qoldi:

::scene chat
title: Notanish yozishma
subtitle: Ochiq profil
time: "18:45"
messages:
  - from: Noma'lum profil
    text: Salom Laylo! 14-maktab 8-A sinfda o‘qiysan, tug‘ilgan kuning 12-mart, to‘g‘rimi?
  - from: Laylo
    text: Siz kimsiz? Bularni qayerdan bildingiz?!
  - from: Siz
    me: true
    text: U xaker emas. Rasmdagi maktab raqami va ochiq bio ma'lumotlarini o‘qigan, xolos.
::end

Begona odam hech qanday tizimni buzmadi va hech qanday parol o‘g‘irlamadi — u faqat Laylo o‘zi hammaga ochiq qoldirgan ma'lumotlarni birlashtirdi. Bu darsda raqamli iz, maxfiylik sozlamalari, ilova ruxsatlari, taxallus xavfsizligi va rasm joylashdan oldingi tekshiruv odatlarini o‘rganasiz.

## Vazifa 1: Ochiq profildagi raqamli iz

Internetda qoldirgan har bir surat, izoh, layk, profil tavsifi va guruhga a'zolik sizning [[raqamli-iz|raqamli izingizni]] hosil qiladi. Ochiq manbalardan — ya'ni parol buzmasdan, faqat hammaga ko‘rinib turgan sahifalardan — ma'lumot yig‘ib tahlil qilish [[osint]] (Open Source Intelligence) deb ataladi.

Bitta alohida tafsilot ko‘pincha zararsiz ko‘rinadi: masalan, profil bio qismida tug‘ilgan sana, bir surat fonida maktab darvozasi, boshqa izohda esa sevimli to‘garak vaqti. Ammo begona odam bu bo‘laklarni xuddi mozaika kabi birlashtirsa, sizning qaysi maktabda o‘qishingiz, qachon uyga qaytishingiz va yaqinlaringiz kimligini aniq bilib oladi.

Yangi o‘rganuvchilar ko‘pincha «mening sahifamda obunachi kam, uni hech kim ko‘rmaydi» deb xato o‘ylashadi. Aslida qidiruv tizimlari va avtomatik skriptlar ochiq profillarni bir necha soniyada topib saqlab oladi. Shuning uchun ochiq profilga faqat butun shahar ko‘rishini istaydigan ma'lumotlargina joylanishi kerak. Har bir bo‘limni bosib ko‘ring:

::diagram tree
id: raqamli-iz
title: Raqamli iz
description: Har bir ochiq bo‘lak alohida zararsiz ko‘rinadi, lekin birlashganda shaxsingizni to‘liq ochib beradi.
children:
  - id: profil
    title: Profil ma'lumoti
    description: Haqiqiy to‘liq ism, tug‘ilgan sana, shahar, telefon raqami va qarindoshlar ro‘yxati.
  - id: rasmlar
    title: Rasmlar foni
    description: Maktab nomi, ko‘cha belgisi, uy raqami, maktab formasi yoki dars jadvali.
  - id: izohlar
    title: Ochiq izohlar va guruhlar
    description: Qayerga borishingiz, qaysi soatda uyda yo‘qligingiz va kundalik odatlaringiz.
::end

:::simpler
Ochiq profil shisha devorli xonaga o‘xshaydi. Devorga osib qo‘ygan har bir rasm va yozuvni ko‘chadan o‘tayotgan istalgan notanish odam ko‘rib daftarga yozib olishi mumkin.
:::

:::question
prompt: Begona odam ochiq profil va rasmlaringizdan maktabingiz hamda yoshingizni bilib olishi qanday usulga misol?
options:
  - Telefon xotirasini masofadan butunlay o‘chirish
  - Hisob parolini brute-force dasturi bilan topish
  - Ochiq manbalardan ma'lumot yig‘ish (OSINT)
  - Qurilmaga zararli yangilanish o‘rnatish
answer: Ochiq manbalardan ma'lumot yig‘ish (OSINT)
explanation: Bu yerda na telefon xotirasi o‘chirilgan, na parol taxmin qilingan va na zararli dastur o‘rnatilgan. Begona odam faqat hammaga ko‘rinib turgan ochiq ma'lumotlarni (OSINT) birlashtirib foydalangan.
:::

## Vazifa 2: Ochiq va yopiq profil sozlamalari

Ko‘pchilik ijtimoiy tarmoq va messenjerlarda yangi hisob ochganda [[maxfiylik]] sozlamalari standart bo‘yicha juda ochiq turadi: telefon raqamingiz, profil rasmingiz, oxirgi kirish vaqtingiz va guruhlarga qo‘shish ruxsati ko‘pincha «Hamma» holatida bo‘ladi.

Hisob ochilgan zahoti sozlamalarning **«Maxfiylik va xavfsizlik»** bo‘limiga kirib, to‘rtta asosiy bandni yopish kerak: telefon raqamini «Hech kim» holatiga o‘tkazing, profil rasmi va hikoyalarni (stories) faqat tasdiqlangan kontaktlar uchun ochiq qoldiring, noma'lum odamlar sizni begona guruhlarga qo‘shishini taqiqlang va postlarda [[geolokatsiya]] qo‘shishni o‘chirib qo‘ying.

Yangi boshlovchilar ko‘pincha bitta xato qilishadi: profilni «yopiq» qiladilar-u, lekin har qanday notanish odamning «Do‘stlik so‘rovi»ni qabul qilaveradilar. Yopiq eshikni har bir taqillatgan notanish odamga ochib bersangiz, yopiq profilning foydasi qolmaydi. Faqat real hayotda taniydigan insonlaringizni qabul qiling.

::compare
leftTitle: Ochiq profil
rightTitle: Himoyalangan profil
rows:
  - label: Telefon raqami
    left: Hamma ko‘ra oladi
    right: Hech kim ko‘rmaydi
    diff: true
  - label: Profil va rasmlar
    left: Istalgan begona kiradi va saqlaydi
    right: Faqat real hayotda tanish do‘stlar
    diff: true
  - label: Geolokatsiya
    left: Har post va rasmda joylashuv bor
    right: Butunlay o‘chirib qo‘yilgan
    diff: true
  - label: Guruhga qo‘shish
    left: Istalgan begona qo‘sha oladi
    right: Faqat kontaktlar ruxsati bilan
    diff: true
::end

:::simpler
Ilova sozlamalariga kirib telefon raqamingizni «Hech kim»ga qo‘ying, geolokatsiyani o‘chiring va do‘stlikka faqat haqiqatan taniydigan odamlaringizni qabul qiling.
:::

:::question
prompt: Ijtimoiy tarmoqdagi maxfiylik sozlamalarida qaysi harakat eng to‘g‘ri?
options:
  - Telefon raqami va tug‘ilgan sanani hammaga ochiq qoldirish
  - Har bir rasm ostiga uy manzilini geolokatsiya bilan belgilab borish
  - Raqamni yashirish, geolokatsiyani o‘chirish va profilni faqat tanish do‘stlar uchun ochiq qilish
  - Profilni yopiq qilib, lekin barcha notanish odamlarning do‘stlik so‘rovini qabul qilish
answer: Raqamni yashirish, geolokatsiyani o‘chirish va profilni faqat tanish do‘stlar uchun ochiq qilish
explanation: Telefon raqami va geolokatsiyani ochiq qoldirish ham, notanishlarni yopiq profilga kiritaverish ham shaxsiy ma'lumotlaringizni begonalarga ochib beradi. Eng to‘g‘ri chora — maydonlarni yashirish va faqat tanishlarni qabul qilishdir.
:::

## Vazifa 3: Nega ochiq ma'lumot fishingni kuchaytiradi?

Ba'zan o‘smirlar «mening yashiradigan sirim yo‘q, maktabim va tug‘ilgan kunimni bilishsa nima bo‘libdi?» deyishadi. Aslida ochiq shaxsiy tafsilotlar firibgarlar uchun **maqsadli fishing** (spear phishing) quroliga aylanadi.

Tasavvur qiling, oddiy noma'lum xabar kelsa, siz unga shubha bilan qaraysiz. Lekin xabarda *«Salom Laylo, 14-maktab 8-A sinf uchun olimpiada ro‘yxati chiqdi, sinf rahbaringiz yubordi»* deb yozilgan bo‘lsa, odam bir soniyada ishonib qolishi mumkin. Hujumchi bu tafsilotlarni aynan sizning ochiq bio va rasmlaringizdan olgan bo‘ladi va [[ijtimoiy-muhandislik]] orqali [[fishing]] tuzog‘ini ancha ishonarli qiladi.

Bundan tashqari, tug‘ilgan sana, uy hayvoni ismi va maktab raqami ochiq tursa, zaif [[parol|parollarni]] hamda hisobni tiklashdagi «maxfiy savollar»ni taxmin qilish ham keskin osonlashadi. Ochiq ma'lumotni kamaytirish — hujumchining qo‘lidan qurolini tortib olish demakdir.

::scene monitor
title: Profil xavfsizlik tekshiruvi
time: "18:50"
metric: Ochiq turgan shaxsiy maydonlar
from: 1
to: 7
alert: "Ogohlantirish: telefon, maktab va tug‘ilgan sana hammaga ochiq"
action: Profil yopildi va ortiqcha shaxsiy ma'lumotlar o‘chirildi
result: Begonalar faqat taxallusni ko‘ra oladigan bo‘ldi.
::end

:::simpler
Begona odam siz haqingizda qancha ko‘p bilsa, o‘zini sinfdosh, ustoz yoki maktab xodimi qilib ko‘rsatib aldash shuncha oson bo‘ladi. Ochiq ma'lumotni qancha kamaytirsangiz, himoyangiz shuncha kuchayadi.
:::

:::question
prompt: Ochiq profilda maktab nomi, sinfingiz va tug‘ilgan sanangizni yozib qo‘yish qanday real xavf tug‘diradi?
options:
  - Hujumchi ishonarli fishing xabari tuzishi va tiklash savollarini topishi osonlashadi
  - Telefoningizning ekran yorug‘ligi, batareya quvvati va ovozi keskin pasayib ketadi
  - Internet provayderingiz aloqa tezligini avtomatik ikki barobar kamaytirib qo‘yadi
  - Qurilmangizga o‘rnatilgan barcha ilovalar xavfsizlik sababli o‘z-o‘zidan o‘chib ketadi
answer: Hujumchi ishonarli fishing xabari tuzishi va tiklash savollarini topishi osonlashadi
explanation: Profil matni telefon ekraniga, internet tezligiga yoki ilovalarga ta'sir qilmaydi. Ochiq shaxsiy tafsilotlar firibgarlarga ishonarli maqsadli fishing xabarlari yozish va maxfiy tiklash savollarini topishda qo‘l keladi.
:::

## Vazifa 4: Joylashdan oldin 5 soniya qoidasi

Internetda muhim haqiqat bor: bir marta ochiq joylangan rasm yoki xabarni butunlay o‘chirib tashlash deyarli imkonsiz. Siz uni bir daqiqadan keyin o‘chirsangiz ham, kimdir skrinshot olib yoki faylni saqlab ulgurgan bo‘lishi mumkin.

Shuning uchun «Joylash» (Post) tugmasini bosishdan oldin **5 soniya qoidasini** odat qiling: suratning nafaqat markaziga, balki **orqa foniga va chetlariga** qarang. Ko‘pincha surat burchagida uy raqami, mashina davlat raqami, maktab belgisi, o‘quvchi guvohnomasi yoki devordagi Wi-Fi paroli yozilgan qog‘oz ko‘rinib qoladi.

Yana bir keng tarqalgan xato — hozir qayerda ekaningizni jonli (real vaqtda) joylash, masalan *«Oilamiz bilan bir haftaga sayohatga ketdik, uy bo‘sh!»*. Bunday postlar uyingizda hech kim yo‘qligini begonalarga ma'lum qiladi. Safar rasmlarini uyga eson-omon qaytgandan keyin joylash ancha xavfsiz.

::steps
- title: 1. Fonga diqqat bilan qarang
  body: Orqa fonda maktab raqami, ko‘cha nomi, uy raqami yoki mashina raqami ko‘rinib qolmaganini tekshiring.
- title: 2. Hujjat va chiptalarni joylamang
  body: Guvohnoma, pasport, bank kartasi yoki chiptadagi QR/shtrix kodni hech qachon rasmga olib qo‘ymang.
- title: 3. Jonli joylashuvni yashiring
  body: Hozir qayerda turganingizni va uyda yo‘qligingizni jonli yozmang — safardan qaytgach ulashish xavfsizroq.
- title: 4. Do‘stlardan ruxsat so‘rang
  body: Rasmda boshqa odamlar bo‘lsa, ularning maxfiyligini hurmat qilib, ruxsatisiz internetga chiqarmang.
::end

:::simpler
«Joylash» tugmasini bosishdan oldin 5 soniya to‘xtang: surat chetida uy manzili, hujjat, QR kod yoki begona ko‘rmasligi kerak bo‘lgan narsa yo‘qmi?
:::

:::question
prompt: Quyidagi rasmlardan qaysi birini ochiq ijtimoiy tarmoqqa joylash eng xavfli?
options:
  - Parkda tushirilgan oddiy daraxt va osmon manzarasi
  - Maktab guvohnomasi, tug‘ilgan sana va karta ko‘ringan surat
  - O‘zingiz chizgan mavhum geometrik naqsh surati
  - Kitob javonidagi umumiy badiiy kitoblar surati
answer: Maktab guvohnomasi, tug‘ilgan sana va karta ko‘ringan surat
explanation: Oddiy tabiat manzarasi, mavhum rasm yoki umumiy kitoblar shaxsiy ma'lumot bermaydi. Guvohnoma, tug‘ilgan sana va karta ma'lumotlari esa firibgarlik hamda hisob o‘g‘irlash uchun ishlatilishi mumkin.
:::

## Vazifa 5: Ilova ruxsatlari va soxta viktorinalar

Maxfiyligingizga faqat ochiq postlar emas, telefoningizga o‘rnatilgan ilovalar ham ta'sir qiladi. Har bir ilova o‘rnatilganda telefon sizdan turli ruxsatlar so‘raydi: kamera, mikrofon, kontaktlar ro‘yxati, joylashuv (GPS), fayllar xotirasi.

Bu yerda oltin mezon — **«Mantiqqa to‘g‘ri keladimi?»**. Masalan, navigatsiya xaritasi joylashuvni so‘rashi tabiiy, kamera ilovasi esa kamerani so‘raydi. Ammo oddiy fonar, fon rasmlari yoki kalkulyator ilovasi sizning kontaktlaringizni, SMS laringizni va doimiy joylashuvingizni so‘rasa — bu jiddiy xavf belgisi. Bunday ilovalar shaxsiy ma'lumotlaringizni yashirincha yig‘ib sotishi yoki [[zararli-dastur]] bo‘lishi mumkin.

Xuddi shunday tuzoq ijtimoiy tarmoqlardagi ko‘ngilochar ilovalar va soxta testlarda uchraydi: *«20 yildan keyin qanday ko‘rinasiz?»* yoki *«Qaysi qahramonga o‘xshaysiz? Hisobingiz bilan kiring!»*. Bunday sahifalarga profilingiz orqali kirganingizda, ko‘pincha do‘stlaringiz ro‘yxati, pochtangiz va shaxsiy ma'lumotlaringizga ruxsat berib qo‘yasiz. Oyda bir marta telefon sozlamalaridan «Ilova ruxsatlari»ni ko‘rib chiqib, ortiqcha ruxsatlarni o‘chirib turing.

::compare
leftTitle: Mantiqli ruxsat
rightTitle: Shubhali ortiqcha ruxsat
rows:
  - label: Xarita ilovasi
    left: Faqat ilova ochiqligida joylashuv (GPS)
    right: Barcha SMS xabarlar va mikrofon yozuvi
    diff: true
  - label: Oddiy kalkulyator / fonar
    left: Hech qanday maxsus ruxsat kerak emas
    right: Kontaktlar, kamera va doimiy GPS talab qilishi
    diff: true
  - label: O‘yin yoki test sayti
    left: Taxallus bilan mustaqil o‘ynash
    right: Asosiy pochta va kontaktlarga to‘liq kirish so‘rashi
    diff: true
::end

:::simpler
Ilova so‘ragan ruxsatni xuddi ustaning talabidek tekshiring: chiroq tuzatadigan ustaga uy kalitlaringiz va telefon kitobingiz kerak emas. Ortiqcha ruxsat so‘ragan ilovani o‘rnatmang.
:::

:::question
prompt: Telefoningizga oddiy «Rasm fonlari» ilovasini o‘rnatayotganda u sizdan «Kontaktlar», «Mikrofon» va «Doimiy joylashuv» ruxsatlarini so‘radi. Nima qilishingiz kerak?
options:
  - Ilova tezroq ochilishi va ishlashi uchun barcha so‘ralgan ruxsatlarga rozilik berasiz
  - Faqat «Kontaktlar» bo‘limiga ruxsat berib, qolgan ikkita ruxsatni rad qilasiz
  - Chiroyli fonlar borligini ko‘rib, ilovani sinfdoshlaringizga ham tavsiya qilasiz
  - Ruxsatlar ilova vazifasiga mos kelmagani uchun rad etasiz va ilovani o‘chirasiz
answer: Ruxsatlar ilova vazifasiga mos kelmagani uchun rad etasiz va ilovani o‘chirasiz
explanation: Fon rasmlari ilovasi ishlashi uchun na kontaktlar, na mikrofon, na doimiy GPS kerak. Ortiqcha ruxsatlarga rozilik berish shaxsiy ma'lumotlaringizni begonalarga ochib beradi; bunday shubhali ilovani o‘chirish eng xavfsiz qarordir.
:::

## Vazifa 6: Bitta taxallusni hamma joyda ishlatish va eski akkauntlar

Ko‘p o‘smirlar bitta noyob taxallus o‘ylab topishadi (masalan, `bekzod_guliston_2011`) va uni hamma joyda — o‘yinlarda, forumlarda, video kanalida va sinf chatida bir xil ishlatishadi. Buning xavfi nimada?

Agar birorta o‘yin forumida sizning shaxsiy ma'lumotingiz bo‘lmasa ham, boshqa bir saytda o‘sha aynan bir xil taxallus yonida shahringiz, maktabingiz yoki haqiqiy ismingiz turgan bo‘lishi mumkin. [[osint]] bilan shug‘ullanadigan begona odam bitta taxallusni qidiruvga yozib, bir daqiqa ichida sizning barcha platformalardagi hisoblaringizni bir-biriga bog‘lab chiqadi.

Yana bir unutiladigan muammo — **eski tashlab ketilgan hisoblar**. Ikki-uch yil avval ro‘yxatdan o‘tgan, hozir ishlatmaydigan eski profillaringizda hamon eski rasmlaringiz, telefon raqamingiz yoki zaif parolingiz turgan bo‘lishi mumkin. Himoya odati: ochiq o‘yinlar va forumlar uchun haqiqiy ismingiz va yilingiz qatnashmagan alohida taxallus ishlating, ishlatmaydigan eski profillarni esa tozalab o‘chirib qo‘ying.

::diagram flow
- O‘yin saytida bitta noyob taxallus ishlatiladi
- Begona odam shu taxallusni boshqa saytlardan qidiradi
- Boshqa forumdagi shahar, yosh va rasmlar bilan bog‘lanadi
- Turli saytlardagi parcha ma'lumotlar bitta shaxsga birlashadi
::end

:::simpler
Hamma joyda bir xil yorqin taxallus ishlatish — har bir borgan joyingizda bir xil imzo qoldirishga o‘xshaydi. Ochiq forum va o‘yinlarda shaxsiy ma'lumotsiz alohida taxallus ishlating.
:::

:::question
prompt: Ochiq o‘yinlar va forumlarda ro‘yxatdan o‘tish uchun quyidagi taxalluslardan qaysi biri maxfiylik jihatidan eng xavfsiz?
options:
  - bekzod_2011_14maktab
  - bekzod_karimov_toshkent
  - yashil_kometalar (shaxsiy ma'lumotsiz, alohida taxallus)
  - telefon raqamingizning oxirgi yettita raqami
answer: yashil_kometalar (shaxsiy ma'lumotsiz, alohida taxallus)
explanation: Ism-familiya, tug‘ilgan yil, maktab raqami, shahar yoki telefon raqami qatnashgan taxalluslar shaxsingizni darhol oshkor qiladi. Shaxsiy ma'lumotsiz, boshqa hisoblardan ajratilgan neytral taxallus eng xavfsiz tanlovdir.
:::

## Vazifa 7: Kichik ish: Ochiq profildagi beshta maxfiylik xatosini topish

Sinfdoshingiz Timur yangi ijtimoiy tarmoq profilini ochdi va sizdan «mening profilim xavfsizmi, tekshirib ber» deb so‘radi. Siz ochiq sahifaga kirib, quyidagi beshta tafsilotni ko‘rdingiz:

1. **Profil bio**: `Timur | 19-maktab 9-V | 14.05.2011 | Har kuni 17:00 da shahar stadionida futbol`.
2. **Telefon raqami**: sozlamada «Hamma» uchun ochiq turibdi.
3. **Oxirgi rasm**: uy eshigi oldida tushilgan, orqa fonda ko‘cha nomi va uy raqami ko‘rinib turibdi, rasmga esa jonli **Geolokatsiya** qo‘shilgan.
4. **Ilova ulanishi**: yaqinda «Qaysi futbolchiga o‘xshaysiz?» degan begona test saytiga profili orqali to‘liq ruxsat berib kirgan.
5. **Do‘stlar ro‘yxati**: 120 ta obunachidan yarmidan ko‘pi Timur real hayotda tanimaydigan notanish akkauntlar.

Bu yerda birorta xaker tizimni buzmadi, ammo Timur begonalarga o‘zining qayerda yashashi, qayerda o‘qishi, soat nechada qayerda bo‘lishi va telefon raqamini o‘z qo‘li bilan ochib qo‘ygan. To‘g‘ri reja: (1) bio dagi maktab, tug‘ilgan sana va kundalik jadvalni o‘chirish; (2) telefon raqamini «Hech kim»ga o‘tkazish va profilni yopiq qilish; (3) uy raqami va geolokatsiya ko‘ringan suratni o‘chirish; (4) begona test ilovasining ruxsatini uzish; (5) notanish akkauntlarni do‘stlar ro‘yxatidan chiqarish.

::compare
leftTitle: Topilgan muammo
rightTitle: Tuzatish chorasi
rows:
  - label: Bio (maktab, sana, jadval)
    left: Qayerda va qachon bo‘lishini aytib turibdi
    right: Shaxsiy tafsilotlarni o‘chirib, neytral bio qoldirish
    diff: true
  - label: Uy oldidagi geolokatsiyali rasm
    left: Uy manzili va ko‘cha aniq ko‘rinadi
    right: Suratni o‘chirish va geolokatsiyani o‘chirib qo‘yish
    diff: true
  - label: Ochiq raqam va notanish do‘stlar
    left: Begonalar raqamni oladi va postlarni ko‘radi
    right: Raqamni «Hech kim»ga qo‘yish, notanishlarni chiqarish
    diff: true
  - label: Begona test ilovasi ruxsati
    left: Uchinchi tomon ma'lumot yig‘ishi mumkin
    right: Sozlamadan «Ulangan ilovalar» ro‘yxatidan uzish
    diff: true
::end

:::simpler
Timurning profili ochiq xarita kabi hamma narsani ko‘rsatib turibdi. Avval manzil, telefon va kundalik jadvalni o‘chiring, keyin profilni yoping va begona ilova ruxsatini uzing.
:::

:::question
prompt: Timurning yuqoridagi profilida maxfiylikni tiklash uchun quyidagi harakatlardan qaysi biri YETARLI EMAS?
options:
  - Faqat profil rasmini chiroyli tabiat suratiga almashtirib, bio, ochiq raqam va geolokatsiyali postlarni o‘z holicha qoldirish
  - Telefon raqamini yashirish, bio dan maktab va jadvalni o‘chirish hamda uy ko‘ringan geolokatsiyali suratni olib tashlash
  - Profilni yopiq rejimga o‘tkazish va real hayotda tanish bo‘lmagan akkauntlarni ro‘yxatdan chiqarish
  - Begona viktorina ilovasining profilga kirish ruxsatini sozlamalardan uzib qo‘yish
answer: Faqat profil rasmini chiroyli tabiat suratiga almashtirib, bio, ochiq raqam va geolokatsiyali postlarni o‘z holicha qoldirish
explanation: Qolgan uchta variant aniq xavflarni bartaraf etadi. Faqat profil rasmini almashtirish esa bio dagi maktab/jadval, ochiq telefon raqami va geolokatsiyali suratdagi uy manzilini umuman yashirmaydi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Ijtimoiy tarmoq [[maxfiylik|maxfiyligi]] — internetdan voz kechish emas, balki shaxsiy chegarangizni oqilona boshqarishdir. Siz ochiq qoldirgan har bir kichik tafsilot [[raqamli-iz]] bo‘lib qoladi va [[osint]] orqali birlashib [[fishing]] yoki bezovta qilish uchun ishlatilishi mumkin.

Bugunoq o‘z profillaringizda kichik tekshiruv o‘tkazing: telefon raqamingiz yopiqmi, [[geolokatsiya]] o‘chirilganmi, ilova ruxsatlarida ortiqcha narsa yo‘qmi va har bir suratdan oldin 5 soniya qoidasiga amal qilyapsizmi?

Har oy bajariladigan qisqa maxfiylik tekshiruvi:
- Profil tavsifidan (bio) maktab raqami, tug‘ilgan sana, uy manzili va kundalik dars yoki mashg‘ulot jadvalini olib tashlang.
- «Ulangan ilovalar» ro‘yxatini ochib, eski test saytlari yoki foydalanmayotgan uchinchi tomon ilovalarining kirish ruxsatini uzing.
- Do‘stlar ro‘yxatini ko‘zdan kechiring va real hayotda tanimaydigan shubhali akkauntlarni chiqarib tashlang; har bir yangi sayt uchun alohida neytral taxallus tanlang.

Keyingi darsda qurilmalaringizni dasturiy zaifliklardan asrash (yangilanishlar) va fayllaringizni yo‘qotmaslik (zaxira nusxa) qoidalarini o‘rganasiz.

::steps
- title: 1. Profil sozlamalarini yoping
  body: Telefon raqamini «Hech kim»ga qo‘ying, geolokatsiyani o‘chiring va faqat real hayotda tanish do‘stlarni qabul qiling.
- title: 2. 5 soniya qoidasiga amal qiling
  body: Rasm va post joylashdan oldin fonni, hujjatlarni va jonli joylashuv yo‘qligini tekshiring.
- title: 3. Ruxsat va taxallusni nazorat qiling
  body: Ortiqcha ruxsat so‘ragan ilovalarni o‘chiring, ochiq forumlarda esa shaxsiy ma'lumotsiz alohida taxallus ishlating.
::end

:::simpler
Internetda siz haqingizda faqat o‘zingiz ruxsat bergan narsagina ko‘rinsin: profilni yoping, geolokatsiyani o‘chiring, ortiqcha ilova ruxsatlarini bermang.
:::

:::question
prompt: Ijtimoiy tarmoq maxfiyligi bo‘yicha quyidagi fikrlardan qaysi biri TO‘G‘RI?
options:
  - Ochiq profilga qo‘yilgan rasmni 10 daqiqada o‘chirsangiz, uni hech kim saqlamaganiga to‘liq kafolat bor
  - Ochiq profilda tug‘ilgan sana, manzil va maktabni yozib qo‘yishning fishing hujumlariga aloqasi yo‘q
  - Barcha sayt va forumlarda bitta haqiqiy ismli taxallus ishlatish shaxsiy maxfiylikni oshiradi
  - Profilni yopish, geolokatsiyani o‘chirish va ortiqcha ruxsatlarni rad etish raqamli izni kamaytiradi
answer: Profilni yopish, geolokatsiyani o‘chirish va ortiqcha ruxsatlarni rad etish raqamli izni kamaytiradi
explanation: Ochiq rasmni soniyalar ichida skrinshot qilish mumkin, ochiq shaxsiy tafsilotlar maqsadli fishingni kuchaytiradi, bitta ismli taxallus esa turli saytlardagi profillarni bog‘lashni osonlashtiradi. Faqat birgalikdagi maxfiylik odatlari raqamli izingizni himoya qiladi.
:::
