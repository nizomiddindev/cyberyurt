---
id: telefon-xavfsizligi
title: Telefon xavfsizligi
pathId: raqamli-hayot
pathTitle: Raqamli hayot
pathOrder: 5
moduleId: qurilma
moduleTitle: Qurilmangiz
moduleOrder: 3
lessonOrder: 1
prerequisites:
  - kuchli-parol
  - yangilanish-va-zaxira
hasTerminal: false
---

## Senariy

Darsdan keyin telefoningizga yorug‘roq fonarik ilovasi kerak bo‘lib qoldi. Internetda birinchi chiqqan saytdan `super_fonarik_pro.apk` faylini yuklab olmoqchi bo‘lganingizda, o‘rnatish oynasi g‘alati ruxsatlarni so‘radi:

::scene file
name: super_fonarik_pro.apk
looks: Oddiy fonarik ilovasi
really: SMS, kontakt va mikrofonga ruxsat so‘raydigan zararli dastur
note: Oddiy fonarikka SMS va kontaktlar kerak emas — ilovani faqat rasmiy do‘kondan o‘rnating.
::end

Smartfoningiz oddiy aloqa vositasi emas: uning ichida oilaviy rasmlaringiz, shaxsiy yozishmalaringiz, dars hisoblaringiz va ba'zan bank yoki to‘lov ilovalari turadi. Bu darsda ilova ruxsatlarini boshqarish, tizimni yangilash, ekran qulfini to‘g‘ri sozlash va telefon yo‘qolganda nima qilish rejasini tuzishni o‘rganasiz.

## Vazifa 1: Ilova ruxsatlari — «kamroq ruxsat, ko‘proq xavfsizlik»

Telefonga o‘rnatilgan har bir ilova kamera, mikrofon, kontaktlar, SMS xabarlar, joylashuv ([[geolokatsiya]]) va fayllarga kirish uchun tizimdan [[ilova-ruxsati]] so‘raydi. Bu tizim xuddi uy eshigidagi qorovulga o‘xshaydi: u sizdan «bu ilovaga kamerani beraymi?» deb so‘raydi.

Muammo shundaki, ko‘p zararli yoki ortiqcha ma'lumot yig‘uvchi ilovalar o‘z vazifasiga umuman aloqasi yo‘q ruxsatlarni talab qiladi. Masalan, oddiy kalkulyator, fonarik yoki devor qog‘ozi (wallpaper) ilovasiga kontaktlaringiz, SMS xabarlaringiz va mikrofoningiz nima uchun kerak? Agar ilova SMS o‘qish ruxsatini olsa, u hisoblaringizga keladigan [[bir-martalik-kod|bir martalik kodlarni]] yashirincha o‘qib olib, hujumchiga yuborishi mumkin.

Yangi boshlovchilar ko‘p qiladigan xato — yangi ilova ochilganda ekranda chiqqan barcha oynalarga o‘qimasdan «Ruxsat berish» (Allow) tugmasini ketma-ket bosib tashlashdir. To‘g‘ri odat esa juda sodda: har safar ruxsat so‘ralganda «Bu ilova ishlashi uchun shu ruxsat haqiqatan ham kerakmi?» deb o‘ylang. Agar kerak bo‘lsa, «Har doim» o‘rniga «Faqat ilovadan foydalanganda» (While using the app) bandini tanlang. Shuningdek, oyiga bir marta telefon sozlamalaridagi «Ilova ruxsatlari» bo‘limini ochib, eski ilovalarning ortiqcha ruxsatlarini o‘chirib chiqing.

::compare
leftTitle: Mantiqiy ruxsat
rightTitle: Shubhali ortiqcha ruxsat
rows:
  - label: Xarita ilovasi
    left: Faqat foydalanganda joylashuv
    right: SMS xabarlar va kontaktlar ro‘yxati
    diff: true
  - label: Kalkulyator yoki fonarik
    left: Hech qanday maxsus ruxsat kerak emas
    right: Mikrofon, kamera, joylashuv va fayllar
    diff: true
  - label: Messenjer
    left: Foydalanganda mikrofon va kamera
    right: Boshqa ilovalar ustidan ekranni yozib olish
    diff: true
::end

:::simpler
Ilova ruxsati — bu ustaga uy kalitini berishga o‘xshaydi. Santexnikka faqat hammom kaliti kerak, unga seyf va shaxsiy xona kalitini bermaysiz.
:::

:::question
prompt: Yangi yuklab olgan oddiy krossvord yoki fonarik o‘yini ochilishda «SMS xabarlarni o‘qish va kontaktlarga kirish» ruxsatini so‘rasa, nima qilish kerak?
options:
  - O‘yin tezroq ochilishi uchun ekranda chiqqan barcha ruxsatlarga darhol rozilik berish
  - Telefon tilini inglizchaga o‘zgartirib, so‘ng barcha so‘ralgan ruxsatlarni yoqib qo‘yish
  - Ruxsatni rad etib, shubhali ilovani telefondan o‘chirish
  - Telefondagi eski SMS xabarlarni o‘chirib chiqib, keyin ilovaga ruxsat berish
answer: Ruxsatni rad etib, shubhali ilovani telefondan o‘chirish
explanation: Krossvord yoki fonarikka SMS va kontaktlar mutlaqo kerak emas. Bunday ruxsat orqali ilova kelgusida keladigan 2FA SMS kodlarini va do‘stlaringiz raqamlarini o‘g‘irlashi mumkin, shuning uchun uni rad etish va ilovani o‘chirish eng xavfsiz qarordir.
:::

## Vazifa 2: Rasmiy ilovalar do‘koni va noma'lum `.apk` fayllari xavfi

Ilovalarni qayerdan o‘rnatish telefon xavfsizligining eng muhim qismidir. [[rasmiy-dokon]] (masalan, Android yoki iOS tizimining o‘z ilovalar do‘koni) ilovalarni joylashtirishdan oldin avtomatik xavfsizlik tekshiruvidan o‘tkazadi va zararli dastur aniqlansa, ularni do‘kondan olib tashlaydi.

Aksincha, chatlar, messenjer kanallari yoki notanish saytlardan tarqatiladigan «bepul pulli o‘yin», «reklamasiz versiya» yoki «maxsus mod» ko‘rinishidagi `.apk` fayllari hech qanday tekshiruvdan o‘tmaydi. Firibgarlar ko‘pincha mashhur o‘yinning asl faylini ochib, ichiga [[josus-dastur]] yoki [[troyan]] qo‘shib qo‘yishadi. O‘yin tashqaridan oddiy ishlayveradi, lekin orqa fonda telefoningizdagi parollar va yozishmalar o‘g‘irlanadi. Android tizimida «Noma'lum manbalardan o‘rnatish» sozlamasi bejizga o‘chirib qo‘yilmagan — bu sizni aynan shunday tuzoqlardan asraydi.

Boshlovchilarning yana bir xatosi — rasmiy do‘konda ham birinchi chiqqan ilovani tekshirmasdan yuklab olishdir. Hatto rasmiy do‘konda ham mashhur ilovaga o‘xshash nomli soxta nusxalar uchrab turishi mumkin. Shuning uchun yuklab olishdan oldin uch narsani ko‘ring: ishlab chiquvchi (developer) nomi haqiqiymi, yuklab olishlar soni va foydalanuvchi izohlari tabiiymi hamda so‘ralayotgan ruxsatlar ilova vazifasiga mosmi? Shuningdek, oyiga bir marta ishlatilmayotgan eski ilovalarni o‘chirib tashlash xavf yuzasini kamaytiradi.

::steps
- title: 1. Faqat rasmiy do‘kondan foydalaning
  body: Chatdan, SMSdan yoki begona saytdan kelgan .apk o‘rnatish fayllarini ochmang.
- title: 2. Ishlab chiquvchini tekshiring
  body: Rasmiy do‘konda ham ilova muallifi nomi va izohlarini diqqat bilan o‘qing.
- title: 3. Noma'lum manbalarni yopiq tuting
  body: Telefon sozlamalarida begona brauzer va messenjerlarga ilova o‘rnatish huquqini bermang.
- title: 4. Keraksiz ilovalarni o‘chiring
  body: Oylab ochilmagan eski ilovalarni o‘chirib turing — kamroq ilova, kamroq xavf.
::end

:::simpler
Rasmiy do‘kondan ilova olish tekshirilgan do‘kondan yopiq qadoqli suv sotib olishga o‘xshaydi. Chatdan kelgan `.apk` faylini o‘rnatish esa ko‘chada begona odam bergan noma'lum shishadan ichishga o‘xshaydi.
:::

:::question
prompt: Chatda «mashhur o‘yinning barcha narsasi ochilgan bepul mod versiyasi» deb yuborilgan `.apk` faylini o‘rnatishning asosiy xavfi nima?
options:
  - Telefon ekrani ranglarni ko‘rsatmay qolib, faqat oq-qora rejimda ishlay boshlaydi
  - O‘yin hajmi kichrayib ketadi va telefonda boshqa o‘yinlar ochilmay qoladi
  - Telefoningizning zaryadlash kabeli va quvvatlash uyasi ishdan chiqadi
  - Ichiga parol va SMS kodlarni o‘g‘irlovchi troyan yashirilgan bo‘lishi mumkin
answer: Ichiga parol va SMS kodlarni o‘g‘irlovchi troyan yashirilgan bo‘lishi mumkin
explanation: Noma'lum manbadan olingan «mod» fayllar ekranni oq-qora qilmaydi yoki kabelni buzmaydi; ularning asosiy xavfi — firibgarlar tomonidan ichiga yashirilgan va orqa fonda ma'lumot o‘g‘irlaydigan zararli dasturlardir.
:::

## Vazifa 3: Tizim va ilova yangilanishlari nega shunchalik muhim?

Telefoningizda tez-tez «Tizim yangilanishi mavjud» degan xabar chiqadi. Ko‘pchilik «hozir vaqtim yo‘q, keyin qilaman» deb uni haftalab, hatto oylab orqaga suradi. Biroq [[yangilanish]] faqat yangi bezak yoki yangi tugma emas — uning eng muhim vazifasi xavfsizlik [[zaiflik|zaifliklarini]] yopishdir.

Dasturchilar operatsion tizimda yoki brauzerda xavfli xato (zaiflik) topsalar, uni tuzatib, darhol xavfsizlik yangilanishini chiqarishadi. Yangilanish chiqqanidan so‘ng hujumchilar ham aynan qaysi eski xato tuzatilganini ko‘rib olishadi va hali yangilanmagan telefonlarga hujum qilishga urinishadi. Masalan, eski brauzerda oddiy zararli sahifani ochishning o‘zi tizimdagi xatodan foydalanishga yo‘l ochishi mumkin, yangilangan brauzerda esa bu teshik butunlay yopilgan bo‘ladi.

Yangi boshlovchilar ko‘p qiladigan xato — «yangilasam telefonim sekinlashib qoladi» deb xavfsizlik yamoqlaridan voz kechishdir. Aslida oylik xavfsizlik yangilanishlari telefonni sekinlashtirmaydi, aksincha uni ma'lum hujumlardan himoyalaydi. Eng qulay yechim — rasmiy ilovalar do‘konida va tizim sozlamalarida «Wi-Fi orqali avtomatik yangilash»ni yoqib qo‘yishdir. Shunda kechqurun telefon quvvatlanayotganda himoya o‘zi yangilanib turadi va siz hech qachon muhim yamoqni o‘tkazib yubormaysiz.

::diagram flow
- Xavfsizlik tadqiqotchilari tizimda zaiflik (xato) topadi
- Ishlab chiquvchi xatoni yopuvchi yangilanish chiqaradi
- Telefon rasmiy kanal orqali yangilanishni yuklab o‘rnatadi
- Eski xatodan foydalanuvchi hujumlar endi ishlamaydi
::end

:::simpler
Xavfsizlik yangilanishi — bu uyingiz devorida topilgan yoriqni darhol suvab yopib qo‘yishga o‘xshaydi. Yoriqni qancha uzoq ochiq qoldirsangiz, begona kirishi shuncha osonlashadi.
:::

:::question
prompt: Telefon operatsion tizimi va brauzerini o‘z vaqtida yangilab turishning xavfsizlik nuqtai nazaridan eng asosiy foydasi nima?
options:
  - Ma'lum dasturiy zaifliklar va xavfsizlik teshiklari yopiladi
  - Telefon batareyasi quvvatlanmasdan haftalab ishlaydigan bo‘ladi
  - Telefonning ichki fizik xotirasi ikki barobar kengayadi
  - Rasmiy do‘kondagi barcha pulli o‘yinlar bepul bo‘lib qoladi
answer: Ma'lum dasturiy zaifliklar va xavfsizlik teshiklari yopiladi
explanation: Yangilanish batareyani cheksiz qilmaydi, fizik xotirani ko‘paytirmaydi va pulli o‘yinlarni bepul qilmaydi. Uning asosiy xavfsizlik vazifasi — tizim va ilovalardagi aniqlangan zaifliklarni yopib, hujumlarning oldini olishdir.
:::

## Vazifa 4: Ekran qulfi, biometriya va qurilma shifrlashi

Agar telefoningizni sinfxonada parta ustida unutib qoldirsangiz yoki transportda tushirib qo‘ysangiz, ma'lumotlaringizni himoya qiladigan birinchi va eng mustahkam devor — bu [[ekran-qulfi]] va [[qurilma-shifrlash|qurilma shifrlashidir]].

Zamonaviy telefonlarda ekran qulfini yoqishingiz bilan butun xotira avtomatik shifrlanadi. Ya'ni begona odam telefoningizni kompyuterga ulasa ham, ekran qulfini ochmasdan turib rasmlaringiz va yozishmalaringizni o‘qiy olmaydi. Lekin qulf kuchli bo‘lishi kerak: `1234`, `0000` yoki tug‘ilgan yilingiz (masalan, `2011`) kabi 4 xonali PIN kodlar va oddiy «L» yoki «Z» shaklidagi chizma qulflar (pattern) bir necha soniyada topiladi — hatto ekran shishasidagi barmoq izidan ham chizmani bilib olish mumkin.

Eng yaxshi tanlov — kamida 6 xonali tasodifiy PIN kod yoki harf-raqamli parol hamda qulaylik uchun [[biometriya]] (barmoq izi yoki yuz tanish) kombinatsiyasidir. Bundan tashqari, ekranning avtomatik o‘chish vaqtini 30 soniya yoki 1 daqiqaga qo‘ying va **qulflangan ekranda maxfiy xabarnomalarni yashirish** sozlamasini yoqing. Nima uchun? Aks holda telefon qulflangan bo‘lsa ham, unga kelgan bank yoki messenjer SMS kodi ekranda hammaga ko‘rinib turadi.

::compare
leftTitle: Zaif ekran qulfi
rightTitle: Kuchli ekran qulfi
rows:
  - label: Qulf turi
    left: 4 xonali oddiy PIN (1234) yoki oson chizma
    right: Kamida 6 xonali tasodifiy PIN/parol + biometriya
    diff: true
  - label: Avto-qulflanish
    left: 10 daqiqa yoki hech qachon
    right: 30 soniya yoki 1 daqiqa
    diff: true
  - label: Qulflangan ekran xabari
    left: SMS kod va chat matni to‘liq ko‘rinadi
    right: Maxfiy mazmun yashirilgan («Yangi xabar»)
    diff: true
::end

:::simpler
Qulflangan ekranda SMS kodlarni ko‘rsatib qo‘yish — uy eshigini qulflab, lekin kalitni shisha deraza ortiga hamma ko‘radigan qilib osib qo‘yishga o‘xshaydi.
:::

:::question
prompt: Telefon qulflangan holatda ekrandagi bildirishnomalar (notifications) mazmunini yashirib qo‘yish nima uchun muhim?
options:
  - Ekran yorug‘ligi kamayib, telefon batareyasi ikki barobar uzoq ishlashi uchun
  - Begona odam telefonni ochmay 2FA SMS kodlarini o‘qiy olmasligi uchun
  - Wi-Fi va mobil aloqa signalini qo‘shimcha ravishda kuchaytirish uchun
  - Telefonga keladigan barcha kiruvchi qo‘ng‘iroqlarni butunlay o‘chirib qo‘yish uchun
answer: Begona odam telefonni ochmay 2FA SMS kodlarini o‘qiy olmasligi uchun
explanation: Xabarnoma mazmunini yashirish Wi-Fi ga yoki qo‘ng‘iroq kelishiga ta'sir qilmaydi. Uning asosiy maqsadi — telefoningiz stol ustida turganda yoki yo‘qolganda begona odam qulflangan ekrandan bir martalik tasdiqlash kodlarini va shaxsiy yozishmalarni ko‘rib olmasligidir.
:::

## Vazifa 5: Ommaviy Wi-Fi, Bluetooth va begona quvvatlagichlar

Telefon xavfsizligi faqat ichki sozlamalar bilan cheklanmaydi — tashqi ulanishlar ham muhim. Kafe, bekat yoki savdo markazlaridagi parolsiz ochiq [[wi-fi]] tarmoqlariga ulanganda ehtiyot bo‘ling. Firibgarlar ko‘pincha haqiqiy kafe nomiga o‘xshash soxta tarmoq (masalan, `Kafe_Free_WiFi_5G`) ochib qo‘yishadi. Agar shunday tarmoqqa ulansangiz, shifrlanmagan [[trafik|trafikingiz]] kuzatilishi yoki sizni soxta «kirish sahifasi»ga yo‘naltirib messenjer kodingiz so‘ralishi mumkin.

Ochiq Wi-Fi da hech qachon bank ilovalari, onlayn to‘lovlar yoki muhim parollarni kiritishni bajarmang — buning uchun mobil internetdan foydalaning. Shuningdek, foydalanmayotganingizda Bluetooth va «Ochiq Wi-Fi ga avtomatik ulanish» tugmalarini o‘chirib qo‘ying. Bu ham xavfsizlikni oshiradi, ham batareyani tejaydi.

Yana bir foydali odat — jamoat joylaridagi noma'lum ochiq USB portlarga telefoningizni to‘g‘ridan-to‘g‘ri ulamaslikdir. USB kabeli nafaqat elektr toki, balki ma'lumot ham uzatadi. Agar ko‘chada telefon quvvati tugab qolsa, o‘zingizning quvvatlagichingizni oddiy elektr rozetkasiga ulang yoki shaxsiy portativ batareyadan (powerbank) foydalaning. Agar tasodifan USB ulanganda ekranda «Bu kompyuterga ishonasizmi?» (Trust this computer) deb chiqsa, hech qachon «Ha» tugmasini bosmang.

::diagram tree
id: ulanish-gigiyenasi
title: Tashqi ulanishlarda xavfsizlik
description: Ko‘chada va jamoat joylarida telefoningizni himoyalashning uch qoidasi.
children:
  - id: ochiq-wifi
    title: Ochiq Wi-Fi
    description: Parolsiz tarmoqda bank va parol kiritmang, avtomatik ulanishni o‘chiring.
  - id: usb-quvvat
    title: USB portlar
    description: Jamoat USB rozetkasi o‘rniga o‘z adapteringiz yoki powerbankdan foydalaning.
  - id: bluetooth
    title: Bluetooth va tezkor ulashish
    description: Ishlatmayotganda o‘chirib qo‘ying va «Hammaga ko‘rinish» rejimini yoping.
::end

:::simpler
Begona ochiq Wi-Fi va USB portga ehtiyotsiz ulanish — ko‘chada kim qo‘ygani noma'lum telefon budkasidan shaxsiy sir aytishga o‘xshaydi. Muhim ishlarni faqat o‘z mobil internetingizda bajaring.
:::

:::question
prompt: Kafedagi parolsiz ochiq Wi-Fi tarmog‘iga ulanganda qaysi harakatdan voz kechish eng to‘g‘ri?
options:
  - Shahardagi bugungi ob-havo ma'lumotini ko‘rishdan
  - Telefondagi elektron soat va taqvimni ko‘rishdan
  - Bank ilovasiga kirib, to‘lov yoki muhim parol kiritishdan
  - Qurilmada oflayn saqlangan darslikni o‘qishdan
answer: Bank ilovasiga kirib, to‘lov yoki muhim parol kiritishdan
explanation: Ob-havo, soat yoki oflayn kitob shaxsiy maxfiy ma'lumot uzatmaydi. Parolsiz jamoat tarmog‘ida esa soxta ulanish nuqtasi orqali trafikingiz kuzatilishi yoki soxta sahifaga burilishi mumkin, shuning uchun to‘lov va muhim kirishlarni mobil internetda bajarish kerak.
:::

## Vazifa 6: Telefon yo‘qolsa yoki o‘g‘irlansa — oldindan tayyor reja

Telefon yo‘qolgan paytda odam vahimaga tushib, nimadan boshlashni bilmay qoladi. Shuning uchun «yo‘qolgan telefon rejasi»ni **hali telefon qo‘lingizda turganida** sozlab qo‘yish kerak.

Avvalo oldindan tayyorlab qo‘yadigan uchta narsa:
1. **«Qurilmani topish» funksiyasini yoqing** (operatsion tizimning ichki qurilma qidiruv xizmati). Bu funksiya telefon yo‘qolganda uning xaritadagi joyini ko‘rish, baland tovush chalish, ekranni masofadan qulflash va zarur bo‘lsa barcha ma'lumotlarni o‘chirib tashlash imkonini beradi.
2. **Muntazam [[zaxira-nusxa]] oling**: muhim rasmlar, kontaktlar va dars fayllaringiz bulutda yoki uydagi kompyuterda saqlanib tursin. Shunda telefon yo‘qolsa ham, ma'lumotlaringiz saqlanib qoladi.
3. **SIM-karta PIN kodini va IMEI raqamini bilib qo‘ying**: telefon qutisida yozilgan 15 xonali IMEI raqamini uydagi daftarga yozib qo‘ying; SIM-kartaga PIN qo‘yish esa begona odam SIM-kartangizni boshqa telefonga solib SMS kodlaringizni olishiga yo‘l qo‘ymaydi.

Agar telefon rostdan ham yo‘qolsa, shu tartibda harakat qiling: darhol ota-onangizga ayting, boshqa qurilmadan «Qurilmani topish» orqali telefonni **masofadan qulflang** (ekranga ota-onangizning telefon raqamini chiqarib qo‘yish mumkin), uyali aloqa operatoriga qo‘ng‘iroq qilib **SIM-kartani bloklang**, va muhim pochta hamda messenjer parollarini yangilang.

::steps
- title: 1. Oldindan sozlang
  body: «Qurilmani topish»ni yoqing, muntazam zaxira nusxa oling va SIM-kartaga PIN qo‘ying.
- title: 2. Masofadan qulflang
  body: Telefon yo‘qolishi bilan boshqa qurilmadan uni qulflang va xaritada tekshiring.
- title: 3. SIM-kartani bloklang
  body: Ota-onangiz bilan operatorga bog‘lanib SIM-kartani darhol o‘chirtiring — SMS kodlar begona qo‘lga tushmasin.
- title: 4. Hisoblarni himoyalang
  body: Pochta, messenjer va bank ilovalari sessiyalarini yoping; zarur bo‘lsa telefonni masofadan tozalang.
::end

:::simpler
Yo‘qolgan telefon rejasi — bu uyda zaxira kalit va yong‘in o‘chirgich saqlab qo‘yishga o‘xshaydi. Hamma narsa oldindan tayyor bo‘lsa, noxush holatda ham ma'lumotlaringiz begona qo‘lga tushmaydi.
:::

:::question
prompt: Telefon yo‘qolganda SIM-kartaga oldindan PIN kod qo‘yilgani yoki uni operator orqali darhol bloklash nima uchun juda muhim?
options:
  - Begona odam uni boshqa telefonga solib SMS kodlarni ololmasligi uchun
  - SIM-kartadagi aloqa tarifini avtomatik arzonlashtirish uchun
  - Yo‘qolgan telefon ekranining yorqinligini masofadan oshirish uchun
  - Internetda o‘yinlar tezroq yuklanishi va kamroq trafik sarflashi uchun
answer: Begona odam uni boshqa telefonga solib SMS kodlarni ololmasligi uchun
explanation: Ekran qulfi telefon xotirasini himoyalaydi, lekin PIN kodsiz SIM-kartani chiqarib boshqa telefonga solish oson. SIM-kartani bloklash va PIN qo‘yish firibgar parol tiklash SMS kodlarini olishining oldini oladi.
:::

## Vazifa 7: Kichik ish — Yangi telefonni xavfsiz sozlash tekshiruvi

Sinfdoshingiz Murod yangi smartfon oldi va sizdan uning xavfsizligini tekshirib berishni so‘radi. Siz telefonni ko‘zdan kechirib, beshta holatni aniqladingiz:
1. Ekran qulfi `1234` qilib qo‘yilgan, qulflangan ekranda esa messenjer va SMS kodlar to‘liq ko‘rinib turibdi.
2. Messenjer kanalidan yuklab olingan «Bepul_Ovoz_O‘zgartirgich.apk» ilovasi o‘rnatilgan va unga Kontaktlar, SMS hamda Mikrofon ruxsati berilgan.
3. Tizim oxirgi marta 10 oy oldin yangilangan, «Yangilanish mavjud» bildirishnomasi yopib qo‘yilgan.
4. «Qurilmani topish» funksiyasi o‘chiq, rasmlarning zaxira nusxasi yo‘q va SIM-kartada PIN kod yo‘q.
5. Bluetooth va parolsiz Wi-Fi ga avtomatik ulanish doimiy yoqib qo‘yilgan.

::scene monitor
title: Murodning telefoni xavfsizlik tekshiruvi
time: "16:40"
metric: Aniqlangan xavfsizlik kamchiliklari
from: 1
to: 5
alert: "Ogohlantirish: zaif 1234 PIN, noma'lum .apk ilova, eski tizim va o‘chiq qidiruv"
action: Soxta .apk o‘chirildi; 6 xonali PIN, yangilanish va qidiruv yoqildi
result: Telefon 10 daqiqada xavfsiz holatga keltirildi.
::end

Bu yerda eng shoshilinch birinchi qadam — noma'lum `.apk` ilovani darhol o‘chirib tashlash va uning ruxsatlarini bekor qilish, chunki u ayni paytda SMS kodlar va kontaktlarni o‘g‘irlab turgan bo‘lishi mumkin. Keyingi qadamlar tartib bilan bajariladi: `1234` o‘rniga kamida 6 xonali [[ekran-qulfi]] qo‘yish va qulflangan ekranda SMS xabarlarni yashirish, 10 oylik tizim yangilanishini o‘rnatish, «Qurilmani topish» va [[zaxira-nusxa]]ni yoqish hamda SIM-kartaga PIN o‘rnatib, keraksiz Bluetooth va avtomatik Wi-Fi ulanishini o‘chirishdir.

:::simpler
Yangi telefonni sozlash — yangi velosiped haydashdan oldin tormozini, qulfini va chirog‘ini tekshirib olishga o‘xshaydi. 10 daqiqa vaqt ajratsangiz, oylab xotirjam yurasiz.
:::

:::question
prompt: Yuqoridagi kichik ishda Murodning telefonidagi qaysi muammo ma'lumotlar o‘g‘irlanishi uchun hozirning o‘zida eng tezkor xavf tug‘dirmoqda?
options:
  - Telefon ekranining orqa fon rasmi chiroyli va yorqin tanlanmagani
  - Bosh ekranda mahalliy ob-havo ma'lumoti vidjeti o‘rnatilgani
  - Telefon batareyasi 100 foiz emas, 80 foiz quvvatda turgani
  - Messenjer kanalidan olingan, SMS va kontakt ruxsatli `.apk` ilova
answer: Messenjer kanalidan olingan, SMS va kontakt ruxsatli `.apk` ilova
explanation: Fon rasmi, ob-havo vidjeti yoki batareya foizi xavf emas. Noma'lum manbadan o‘rnatilgan va SMS hamda kontaktlarga ruxsat olgan `.apk` ilova esa ayni damda yashirincha ma'lumot va 2FA kodlarni o‘g‘irlab turgan bo‘lishi mumkin.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz smartfoningizni har tomonlama himoya qilishni bilasiz. Telefon xavfsizligi bir marta sozlab unutiladigan ish emas — bu har hafta va har oy qo‘llaniladigan beshta oddiy va foydali odatning yig‘indisidir. Bugunoq o‘zingizning telefoningiz sozlamalarini ochib, quyidagi bandlarni birma-bir tekshirib chiqing.

Tekshiruv ro‘yxatingiz:
- **[[ilova-ruxsati|Ruxsatlarni]] nazorat qiling**: ilovaga faqat uning vazifasi uchun zarur bo‘lgan ruxsatni bering, «Faqat foydalanganda» rejimini tanlang va ortiqcha ruxsatlarni o‘chiring.
- **Faqat [[rasmiy-dokon]]**: chat va noma'lum saytlardan `.apk` fayl o‘rnatmang, «noma'lum manbalar» ruxsatini yopiq tuting.
- **[[yangilanish|Yangilanishlarni]] kechiktirmang**: tizim va brauzer yamoqlari hujumchilar biladigan ma'lum zaifliklarni yopadi.
- **Kuchli [[ekran-qulfi]] va [[qurilma-shifrlash]]**: kamida 6 xonali PIN/parol, [[biometriya]] va qulflangan ekranda SMS kodlarni yashirishni yoqing.
- **Yo‘qolgan telefon rejasi**: «Qurilmani topish», muntazam [[zaxira-nusxa]], SIM-karta PIN kodi va 15 xonali IMEI raqamini oldindan saqlab qo‘ying.

Shuningdek, jamoat joylaridagi parolsiz Wi-Fi tarmoqlarida bank ilovalariga kirmaslik, ishlatilmayotgan Bluetooth ni o‘chirish va noma'lum USB portlarga telefonni ulamaslik kundalik xavfsizligingizni yanada mustahkamlaydi. Bu oddiy sozlamalar 10 daqiqa vaqt oladi, ammo telefoningizdagi barcha shaxsiy ma'lumotlarni yillar davomida ishonchli himoya qiladi.

::steps
- title: 1. Ruxsat va do‘kon
  body: Faqat rasmiy do‘kondan o‘rnating va ortiqcha ruxsatlarni o‘chiring.
- title: 2. Qulf va yangilanish
  body: 6+ xonali PIN, yashirin ekran xabarlari va avtomatik tizim yangilanishini yoqing.
- title: 3. Zaxira va qidiruv
  body: «Qurilmani topish», SIM PIN va muntazam zaxira nusxani oldindan sozlang.
::end

:::simpler
Smartfoningiz sizning raqamli hamyoningiz va kundaligingizdir. Kuchli qulf, rasmiy do‘kon, o‘z vaqtida yangilanish va zaxira nusxa uni ishonchli qo‘rg‘onga aylantiradi.
:::

:::question
prompt: Telefon xavfsizligini ta'minlash bo‘yicha quyidagi kombinatsiyalardan qaysi biri eng to‘g‘ri va to‘liq?
options:
  - 4 xonali tug‘ilgan yil PIN kodi + chatdan yuklangan mod o‘yinlar + yangilanishlarni o‘chirish
  - 6+ xonali PIN + rasmiy do‘kon + cheklangan ruxsatlar + avtomatik yangilanish + «Qurilmani topish»
  - Ekran qulfini butunlay o‘chirish + barcha ilovalarga SMS ruxsati berish + ochiq Wi-Fi da to‘lov qilish
  - Telefonni faqat uyda saqlash + ekran qulfi qo‘ymaslik + zaxira nusxa olishni butunlay o‘chirib qo‘yish
answer: 6+ xonali PIN + rasmiy do‘kon + cheklangan ruxsatlar + avtomatik yangilanish + «Qurilmani topish»
explanation: Oddiy tug‘ilgan yil PIN kodi, noma'lum mod o‘yinlar, ochiq Wi-Fi da to‘lov qilish va qulfsiz telefon ma'lumotlaringizni xavf ostiga qo‘yadi. Kuchli qulf, rasmiy do‘kon, cheklangan ruxsatlar, yangilanish va qidiruv funksiyasi birgalikda to‘liq himoya beradi.
:::
