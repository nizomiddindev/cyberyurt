---
id: soxta-xabarlar
title: Soxta xabarlarni tekshirish
pathId: raqamli-hayot
pathTitle: Raqamli hayot
pathOrder: 5
moduleId: aldovlar
moduleTitle: Aldov va sun'iy intellekt
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - sun-iy-intellekt-va-deepfake
hasTerminal: false
---

## Senariy

Dushanba kuni ertalab sinfdoshlaringiz va ota-onalar kanallarida shov-shuvli xabar tez tarqala boshladi:

::scene chat
title: Maktab yangiliklari (norasmiy)
subtitle: 412 a'zo
time: "07:40"
messages:
  - from: Yangiliklar_Tez
    text: "SHOSHILINCH! Ertaga barcha maktablar 10 kunga yopilar ekan! Buni tez hamma guruhlarga tarqating! Qaror nusxasi bu yerda:"
    file: qaror_jadval.pdf.apk
    size: 3,8 MB
  - from: Dilshod
    text: Rostdanmi?! Hozir qo‘shni sinf guruhiga ham yuboraman!
  - from: Siz
    me: true
    text: Shoshmanglar, rasmiy vazirlik saytida bunday xabar yo‘q. Fayl esa .apk — bu qaror emas, dastur.
    mark: .apk
::end

Ko‘pincha soxta xabarlar shunchaki hazil bo‘lmaydi: ular vahima uyg‘otish, kanalga obunachi yig‘ish yoki shov-shuv ostida xavfli havola hamda zararli fayllarni tarqatish uchun yaratiladi. Bu darsda har qanday shov-shuvli da'voni bosqichma-bosqich tekshirishni o‘rganasiz.

## Vazifa 1: Soxta xabar va dezinformatsiya nima uchun yaratiladi?

Internetda uchraydigan noto‘g‘ri ma'lumotlar ikki xil sabab bilan paydo bo‘ladi. Ba'zan odamlar yaxshi niyatda, lekin tekshirmasdan xato xabarni boshqalarga ulashib yuborishadi. Ikkinchi holatda esa [[dezinformatsiya]] ataylab, muayyan maqsad bilan tayyorlanadi.

Dezinformatsiya yaratuvchilarining asosiy maqsadlari uchta. Birinchisi — e'tibor va pul topish: balandparvoz sarlavhalar («Buni hamma bilishi shart!») odamlarni reklama to‘la saytga yoki kanalga olib kiradi. Ikkinchisi — [[fishing]] va [[skam]]: odamlar vahimaga tushib yoki quvonib turgan paytda e'tiborini yo‘qotadi va xabar ichidagi soxta havolani bosib yuboradi. Uchinchisi — jamiyatda ishonchsizlik va sarosima chiqarish. Masalan, «ertaga barcha bank kartalari muzlatiladi» degan yolg‘on xabar odamlarni shoshirib, firibgarlarning «kartangizni saqlab qoling» degan tuzog‘iga tushishiga zamin yaratadi.

Yangi boshlovchilar ko‘p qiladigan xato — xabarni «juda ko‘p odam ulashyapti, demak rost bo‘lsa kerak» deb qabul qilishdir. Aslida yolg‘on xabar odatda haqiqiy xabardan tezroq tarqaladi, chunki u ataylab kuchli hissiyot (qo‘rquv, g‘azab yoki haddan tashqari xursandchilik) uyg‘otadigan qilib yoziladi. Himoyalanish uchun hissiyot uyg‘otgan har qanday xabarni ulashishdan oldin to‘xtang va «Bundan kimga foyda?» degan savolni bering.

::diagram tree
id: dezinformatsiya-turlari
title: Soxta xabarlarning keng tarqalgan shakllari
description: Yolg‘on axborot ko‘pincha quyidagi uchta ko‘rinishda keladi.
children:
  - id: klikbeyt
    title: Shov-shuvli sarlavha (Klikbeyt)
    description: Sarlavha qo‘rqitadi yoki qiziqtiradi, lekin ichida oddiy reklama yoki bo‘sh gap chiqadi.
  - id: kontekst-uzish
    title: Eski rasmni yangi deb ko‘rsatish
    description: Uch yil oldingi boshqa mamlakatdagi voqea surati bugungi yangilik sifatida beriladi.
  - id: soxta-qaror
    title: Qalbaki rasmiy e'lon
    description: Tashkilot nomi bilan yozilgan, lekin rasmiy saytda mavjud bo‘lmagan uydirma xabar.
::end

:::simpler
Dezinformatsiya — bu chiroyli qutiga solingan bo‘sh sovg‘a yoki ko‘chada ataylab chiqarilgan vahimaga o‘xshaydi. Ko‘pchilik qaytarib aytgani yolg‘onni haqiqatga aylantirib qo‘ymaydi.
:::

:::question
prompt: Nima uchun soxta xabarlar ko‘pincha haqiqiy yangiliklardan ko‘ra tezroq tarqaladi?
options:
  - Ular ataylab qo‘rquv yoki shov-shuv uyg‘otib, tekshirmay ulashishga undaydi
  - Internet serverlari shov-shuvli xabarlarga odatdagidan yuqori tezlik ajratadi
  - Soxta xabarlarning fayl hajmi doimo juda kichik bo‘lib, tezroq yuklanadi
  - Rasmiy axborot saytlari kuniga faqat bitta yangilik chiqarish huquqiga ega
answer: Ular ataylab qo‘rquv yoki shov-shuv uyg‘otib, tekshirmay ulashishga undaydi
explanation: Serverlar soxta xabarlarga alohida tezlik bermaydi, fayl hajmi ham bunga sabab emas, rasmiy saytlarga esa kunlik cheklov qo‘yilmagan. Odamlar kuchli hissiyot ta'sirida xabarni tekshirishga ulgurmay boshqalarga yuborib yuborishadi.
:::

## Vazifa 2: Faktcheking — da'voni 5 qadamda tekshirish

Har qanday xabarni tahlil qilish jarayoni [[faktcheking]] deb ataladi. Professional jurnalistlar va xavfsizlik mutaxassislari biror da'voni tekshirganda hissiyotga emas, aniq ketma-ketlikka tayanadilar. Siz ham bu besh qadamni 1-2 daqiqada bajara olasiz.

Birinchi qadam — **manbani toping**: xabarni birinchi bo‘lib kim yozgan? «Bir tanishimning qarindoshi aytdi» yoki nomsiz kanal ishonchli manba emas. Ikkinchi qadam — **birlamchi rasmiy manbani tekshiring**: agar gap maktab, imtihon, ob-havo yoki bank haqida bo‘lsa, o‘sha tashkilotning o‘z rasmiy saytiga kiring. Uchinchi qadam — **boshqa mustaqil manbalarni solishtiring**: muhim hodisa rostdan sodir bo‘lgan bo‘lsa, u kamida ikki-uchta ishonchli axborot manbasida chiqadi. To‘rtinchi qadam — **sana va joyni ko‘ring**: maqola qachon yozilgan, qayerga tegishli? Beshinchi qadam — **dalillarni tekshiring**: keltirilgan hujjat raqami, iqtibos yoki surat boshqa joyda tasdiqlanadimi?

Ko‘pchilik qiladigan xato — xabarning o‘zida berilgan havolani bosib tekshirishga urinishdir. Agar xabar soxta bo‘lsa, uning ichidagi havola ham o‘sha firibgar yaratgan soxta saytga olib boradi. Shuning uchun hech qachon shubhali xabar havolasidan foydalanmang — qidiruv tizimini yoki rasmiy sayt manzilini o‘zingiz alohida ochib tekshiring.

::steps
- title: 1. Manba kim?
  body: Xabar muallifi aniqmi yoki noma'lum kanaldan qayta yuborilganmi?
- title: 2. Rasmiy sahifa nima deydi?
  body: Tegishli tashkilotning rasmiy sayti yoki kanalini o‘zingiz ochib ko‘ring.
- title: 3. Boshqa manbalar tasdiqlaydimi?
  body: Kamida ikkita ishonchli va bir-biridan mustaqil manbadan tekshiring.
- title: 4. Sana va joy mosmi?
  body: Eski yangilik yoki boshqa hudud voqeasi bugungi deb berilmaganini tekshiring.
- title: 5. Hissiyotni ajrating
  body: «Tez tarqating!», «Yashirilayotgan sir!» kabi iboralar bor-yo‘qligiga qarang.
::end

:::simpler
Faktcheking — bu sinfdoshingiz «ertaga dars bo‘lmaydi» deganda darhol sumkani tashlab ketmasdan, dars jadvalini va sinf rahbarining e'lonini o‘zingiz tekshirishga o‘xshaydi.
:::

:::question
prompt: Biror shov-shuvli xabarni faktcheking qilishda qaysi harakat xato hisoblanadi?
options:
  - Tegishli tashkilotning rasmiy saytini o‘zingiz alohida ochib tekshirish
  - Xabarning nashr etilgan sanasi va voqea joyini tekshirish
  - Xabar ichida berilgan noma'lum havolani bosib, o‘sha sahifaga ishonish
  - Xabarni kamida ikki mustaqil ishonchli manba bilan solishtirish
answer: Xabar ichida berilgan noma'lum havolani bosib, o‘sha sahifaga ishonish
explanation: Rasmiy saytni alohida ochish, sanani ko‘rish va mustaqil manbalarni solishtirish to‘g‘ri faktcheking qadamlaridir. Xabar ichidagi noma'lum havola esa firibgar tayyorlagan soxta «tasdiq» sahifasiga yoki fishing saytiga olib borishi mumkin.
:::

## Vazifa 3: Rasmlar, skrinshotlar va teskari rasm qidiruvi

Soxta xabarlarning katta qismida odamni ishontirish uchun rasm yoki «rasmiy sayt skrinshoti» ilova qilinadi. Biroq brauzerda istalgan sahifaning matnini bir necha soniyada vaqtincha o‘zgartirib, skrinshot olish juda oson. Shuning uchun birgina skrinshot hech qachon mutlaq dalil bo‘la olmaydi.

Suratning haqiqiyligini tekshirishning eng samarali usuli — [[teskari-rasm-qidiruvi]]. Bunda siz qidiruv tizimiga so‘z yozish o‘rniga o‘sha suratning o‘zini yuklaysiz. Qidiruv tizimi internetda aynan shu rasm ilgari qachon va qayerda chop etilganini ko‘rsatib beradi. Masalan, «bugun shahrimizda kuchli to‘fon bo‘ldi» degan xabardagi suratni teskari qidiruvga bersangiz, u besh yil oldin boshqa davlatda olingan eski surat ekani bir daqiqada ma'lum bo‘ladi.

Shuningdek, rasmning ichida saqlangan [[metamalumot|metama'lumotlarni]] ([[exif]]) ham eslang: ba'zi asl fayllarda surat olingan sana va kamera turi saqlanib qoladi, garchi ko‘pgina ijtimoiy tarmoqlar yuklash paytida EXIF ma'lumotlarini tozalab tashlasa ham. Boshlovchilar ko‘p qiladigan xato — «rasm aniq ko‘rinib turibdi, demak bu voqea bugun sodir bo‘lgan» deb o‘ylashdir. Rasm haqiqiy bo‘lishi mumkin, lekin uning ostiga butunlay yolg‘on izoh va noto‘g‘ri sana yozib qo‘yilgan bo‘ladi.

::diagram flow
- Shubhali yangilikdagi surat saqlab olinadi
- Teskari rasm qidiruvi xizmatiga yuklanadi
- Suratning eng eski chiqqan sanasi va asl manbasi topiladi
- Asl voqea yangi xabardagi da'vo bilan solishtiriladi
- Kontekst buzilgani yoki to‘g‘riligi aniqlanadi
::end

:::simpler
Teskari rasm qidiruvi — bu topib olingan suratni kutubxonachiga ko‘rsatib, «bu rasm qaysi eski gazetadan qirqib olingan?» deb so‘rashga o‘xshaydi.
:::

:::question
prompt: «Bugun qo‘shni shaharda ulkan meteorit tushdi» degan xabarga ilova qilingan suratning eski yoki soxta ekanini aniqlash uchun qaysi usul eng foydali?
options:
  - Suratning piksel o‘lchamini muharrirda ikki barobar kattalashtirib qarash
  - Surat faylining nomini «haqiqiy.jpg» deb qayta nomlab, qayta ochib ko‘rish
  - Xabarni ijtimoiy tarmoqda nechta odam yoqtirganini (layk) sanab chiqish
  - Teskari rasm qidiruvi orqali surat ilgari qachon va qayerda chiqqanini tekshirish
answer: Teskari rasm qidiruvi orqali surat ilgari qachon va qayerda chiqqanini tekshirish
explanation: Rasm o‘lchamini o‘zgartirish, fayl nomini almashtirish yoki layklar sonini sanash suratning asl manbasini ko‘rsatmaydi. Teskari rasm qidiruvi aynan shu tasvir ilgari boshqa voqeada ishlatilgan-ishlatilmaganini tezda fosh etadi.
:::

## Vazifa 4: Soxta yangilik saytlarini haqiqiysidan ajratish

Firibgarlar ko‘pincha mashhur axborot portallarining dizaynini to‘liq ko‘chirib, unga o‘xshash nomli soxta sayt ochishadi. Bunday saytlarda yolg‘on maqola chiqariladi va o‘quvchilar «axir saytda yozilgan-ku» deb ishonishadi.

Haqiqiy yangilik saytini soxtasidan ajratish uchun to‘rtta belgini tekshiring. Birinchidan, brauzer satridagi [[url]] va [[domen|domenga]] diqqat bilan qarang: masalan, `yangiliklar.example` o‘rniga `yangiliklar-tez.example` yoki `yangilik1ar.example` turgan bo‘lishi mumkin. Ikkinchidan, «Biz haqimizda» va «Aloqa» sahifalarini oching: haqiqiy ommaviy axborot vositasining tahririyat manzili, mas'ul muharriri va rasmiy bog‘lanish ma'lumotlari bo‘ladi. Uchinchidan, maqolada muallif ismi, aniq sana va birlamchi manbaga havola bor-yo‘qligini tekshiring. To‘rtinchidan, sahifa haddan tashqari ko‘p aldovchi reklamalar va «yutdingiz» bannerlari bilan to‘lib ketmaganiga qarang.

Ko‘pchilik yo‘l qo‘yadigan xato — sayt manzilida qulf belgisi ([[https]]) borligini ko‘rib, «demak bu sayt halol va tekshirilgan» deb o‘ylashdir. Eslab qoling: HTTPS faqat brauzeringiz va server o‘rtasidagi aloqa shifrlanganini bildiradi, sayt egasi rostgo‘y ekanini emas. Har qanday soxta yangilik sayti ham bir necha daqiqada bepul HTTPS sertifikatini olishi mumkin. Shuning uchun qulf belgisidan oldin domenni harfma-harf o‘qing va maqolada keltirilgan faktlarni boshqa rasmiy nashr bilan solishtiring.

::compare
leftTitle: Ishonchli axborot sayti
rightTitle: Soxta yangilik sayti
rows:
  - label: Domen manzili
    left: Rasmiy, avvaldan ma'lum domen (xabar.example)
    right: O‘xshash harf yoki ortiqcha so‘z qo‘shilgan (xabar-shok.example)
    diff: true
  - label: Muallif va manba
    left: Muallif, sana va aniq manba ko‘rsatilgan
    right: Muallif yo‘q, «olimlar aytishicha» kabi mavhum iboralar
    diff: true
  - label: Tahririyat ma'lumoti
    left: «Biz haqimizda» va aloqa bo‘limi aniq to‘ldirilgan
    right: Aloqa yo‘q yoki bo‘sh sahifa
    diff: true
  - label: Yozuv uslubi
    left: Xolis, faktlarga tayangan, undovlarsiz
    right: Bosh harflar, ko‘p undov belgilari va vahima
    diff: true
::end

:::simpler
Soxta sayt — bu mashhur gazetaning muqovasiga o‘xshatib bosilgan, lekin ichida na muharrir nomi, na manzili yozilgan varaqaga o‘xshaydi. Qulf belgisi (HTTPS) gazetada yozilgan gap rostligini tekshirmaydi.
:::

:::question
prompt: Yangilik saytining manzil satrida HTTPS qulf belgisi ko‘rinib turgani nimani anglatadi?
options:
  - Saytdagi barcha maqolalar tahririyat va rasmiy idora tomonidan tekshirilganini
  - Brauzer va server orasidagi aloqa shifrlanganini, lekin xabar rostligini emas
  - Sayt ichida hech qachon fishing havolasi yoki soxta e'lon bo‘lmasligini
  - Mazkur axborot portali internetda kamida o‘n yildan beri ishlayotganini
answer: Brauzer va server orasidagi aloqa shifrlanganini, lekin xabar rostligini emas
explanation: HTTPS sertifikati sayt mazmunining rostligini, yoshini yoki halolligini tekshirmaydi. U faqat tarmoq bo‘ylab uzatilayotgan trafikni shifrlaydi; soxta saytlar ham HTTPS dan bemalol foydalana oladi.
:::

## Vazifa 5: «Mavhum manba» va soxta raqamlar tuzog‘i

Soxta xabarlar ko‘pincha ilmiy yoki rasmiy ko‘rinishi uchun o‘ylab topilgan raqamlar va mavhum iqtiboslarga tayanadi. «Mutaxassislarning aytishicha», «Yashirin hisobotga ko‘ra», «Olimlar 99 foiz odam bilmaydigan usulni topdi» kabi iboralar diqqatingizni tortishi kerak.

Haqiqiy tadqiqot yoki rasmiy xabarda aniq nomlar bo‘ladi: qaysi institut yoki vazirlik, qaysi sanada, qanday usulda tekshiruv o‘tkazgan. Agar matnda faqat «bir mashhur shifokor aytdi» yoki «katta kompaniya xodimi sirni ochdi» deb yozilgan bo‘lsa-yu, na ismi, na rasmiy hujjat raqami ko‘rsatilmasa, bu jiddiy shubha belgisidir. Xuddi shuningdek, grafik va jadvallarga ham sinchiklab qarang: ba'zan diagramma o‘qi noldan boshlanmaydi, natijada kichik farq ulkan sakrashdek ko‘rsatiladi.

Boshlovchilarning odatiy xatosi — matnda chiroyli foizlar va qiyin ilmiy atamalar bo‘lsa, uni tekshirmasdan to‘g‘ri deb qabul qilishdir. Himoyalanish uchun o‘zingizga bitta oddiy savol bering: «Bu raqam qayerdan olingan va uning asl hisobotini topsam bo‘ladimi?» Agar hech qanday asl manba topilmasa, o‘sha raqamga ishonmang va uni tarqatmang. Haqiqiy maqola o‘quvchidan yashirinmaydi, balki tekshirish uchun aniq sana va manbani ochiq ko‘rsatadi.

::scene monitor
title: Xabar ishonchlilik tahlili
time: "12:15"
metric: Xabardagi tasdiqlanmagan da'volar soni
from: 1
to: 6
alert: "Ogohlantirish: 6 ta da'vodan birortasida asl manba ko‘rsatilmagan"
action: Da'volar rasmiy manbalar bilan solishtirildi
result: Xabar uydirma ekani aniqlandi va tarqatilishi to‘xtatildi.
::end

:::simpler
Manbasiz raqam — bu sinfdoshingiz «hamma shunday deyapti» deb aytishiga o‘xshaydi. «Aynan kim va qayerda aytdi?» deb so‘rasangiz, ko‘pincha javob chiqmaydi.
:::

:::question
prompt: Quyidagi jumlalardan qaysi biri ishonchli va tekshirish mumkin bo‘lgan xabar uslubiga eng yaqin?
options:
  - "Shahardagi 12-maktab rasmiy sayti 15-oktabr kuni dars jadvali o‘zgarganini e'lon qildi."
  - "Maxfiy manbalar aytishicha, ertaga hamma telefondagi ma'lumotlar o‘chib ketar ekan."
  - "Nomini aytmagan olimlar hamma bilishi shart bo‘lgan sirli usulni topgani aytilmoqda."
  - "Bir tanishimning qarindoshi eshitibdi, ertaga hamma maktablar yopilar ekan, tarqating."
answer: "Shahardagi 12-maktab rasmiy sayti 15-oktabr kuni dars jadvali o‘zgarganini e'lon qildi."
explanation: Qolgan uchta jumlada na aniq manba, na tekshirish mumkin bo‘lgan sana bor; ularda faqat vahima va mavhum havolalar ishlatilgan. Aniq tashkilot va sana ko‘rsatilgan xabarni esa o‘zingiz rasmiy sahifadan tekshira olasiz.
:::

## Vazifa 6: Guruh chatlarida yolg‘on tarqalishini qanday to‘xtatish kerak?

Soxta xabarlar eng ko‘p sinf, oila va mahalla chatlarida tarqaladi. Odamlar ko‘pincha «ehtiyot shart yuborib qo‘yay, ziyon qilmaydi» deb o‘ylashadi. Aslida esa tekshirilmagan xabarni ulashish uchta zarar keltiradi: yaqinlaringizni bekorga qo‘rqitasiz, firibgar havolasini ko‘proq odamga yetkazasiz va odamlarning haqiqiy ogohlantirishlarga bo‘lgan ishonchini susaytirasiz.

Agar yaqin kishingiz yoki sinfdoshingiz guruhga soxta xabar tashlasa, uni kamsitmasdan va janjal chiqarmasdan xotirjam tuzatish muhim. «Nega yolg‘on tarqatyapsan?» deyish odamni xafa qiladi. Buning o‘rniga qisqa va muloyim yozing: «Men buni rasmiy saytdan tekshirdim, bunday qaror yo‘q ekan. Ehtiyot bo‘laylik, ichidagi havolani bosmaylik.» Shu tarzda siz ham guruhni himoyalaysiz, ham sog‘lom muloqot madaniyatini saqlaysiz.

Boshlovchilar qiladigan yana bir xato — soxta xabarni fosh qilaman deb, o‘sha xavfli havolani yoki soxta postni qayta yuborishdir. Agar xabarda [[fishing]] havolasi yoki zararli fayl bo‘lsa, uni ulashmang; faqat matn bilan ogohlantiring va guruh adminiga o‘chirishni ayting. Shuningdek, xabarni ulashgan yaqiningizga alohida yozib, qanday tekshirganingizni qisqa ko‘rsatib bersangiz, u keyingi safar o‘zi ham hushyor bo‘ladi.

::steps
- title: 1. Ulashishdan oldin to‘xtang
  body: Hatto eng yaqin do‘stingiz yuborgan bo‘lsa ham, tekshirmasdan «Uzatish» tugmasini bosmang.
- title: 2. Muloyim tushuntiring
  body: Xato xabarni ko‘rsangiz, kamsitmasdan, aniq rasmiy manbani ko‘rsatib izoh bering.
- title: 3. Xavfli havolani tarqatmang
  body: Ogohlantirish yozganda firibgar saytining bosiladigan havolasini qayta joylamang.
- title: 4. Adminni xabardor qiling
  body: Katta guruhda soxta fayl yoki havola tarqalsa, uni darhol o‘chirish uchun adminga yozing.
::end

:::simpler
Yolg‘on xabarni tarqatmaslik — gripp bo‘lganda niqob taqib boshqalarga yuqtirmaslikka o‘xshaydi. Siz to‘xtatgan bitta xabar o‘nlab odamni aldovdan saqlab qoladi.
:::

:::question
prompt: Oilaviy chatga qarindoshingiz soxta «bepul yordam puli» havolasini yuborsa, qanday yo‘l tutish eng to‘g‘ri?
options:
  - Hamma oldida uni urishib, guruhdan chiqarib yuborish
  - O‘sha havolani o‘zingiz ham boshqa guruhlarga yuborib, «bu soxta ekan» deb yozish
  - Muloyimlik bilan rasmiy saytda bunday e'lon yo‘qligini aytib, havolani bosmaslikni tushuntirish
  - Hech narsa demasdan, o‘zingiz ham havolaga kirib ko‘rish
answer: Muloyimlik bilan rasmiy saytda bunday e'lon yo‘qligini aytib, havolani bosmaslikni tushuntirish
explanation: Urishish munosabatni buzadi, xavfli havolani boshqa guruhlarga tarqatish esa boshqalarni ham xavfga qo‘yadi, indamay o‘tirish esa yaqinlaringizning aldanishiga sabab bo‘lishi mumkin. Xotirjam va dalilga tayangan ogohlantirish eng samarali usuldir.
:::

## Vazifa 7: Kichik ish — «Bepul planshet tarqatilmoqda» xabari

Quyidagi dalillarni o‘rganing va xulosa chiqaring.

Messenjerdagi mahalla guruhida shunday xabar paydo bo‘ldi:
- **Sarlavha**: «DIQQAT!!! Faqat bugun o‘quvchilarga bepul planshet tarqatilmoqda! Tezda hamma do‘stlarga yuboring!»
- **Surat**: Katta zalda planshet ushlab turgan o‘quvchilar rasmi. Siz [[teskari-rasm-qidiruvi]] qilganingizda bu surat 4 yil oldin boshqa davlatdagi ko‘rgazmada olingani aniqlandi.
- **Havola**: `https://talim-sovga-2026.example/ariza` — sahifada maktab raqami, uy manzili va «yetkazish to‘lovi» uchun 15 000 so‘mlik bank kartasi ma'lumotlari so‘ralmoqda.
- **Rasmiy tekshiruv**: Ta'lim muassasasining rasmiy saytida va maktab rahbariyatida bunday aksiya haqida hech qanday ma'lumot yo‘q.

::compare
leftTitle: Xabardagi da'vo
rightTitle: Faktcheking natijasi
rows:
  - label: Planshet aksiyasi
    left: Bugun hamma o‘quvchiga bepul beriladi
    right: Rasmiy saytda bunday e'lon yo‘q
    diff: true
  - label: Ilova qilingan surat
    left: Bugungi tadbirdan olingandek ko‘rsatilgan
    right: 4 yil oldingi boshqa davlatdagi ko‘rgazma surati
    diff: true
  - label: Sayt domeni
    left: HTTPS qulf belgisi bor
    right: talim-sovga-2026.example — begona domen, karta so‘raydi
    diff: true
::end

Bu yerda [[dezinformatsiya]] va [[skam]] birlashgan: eski rasm bilan ishonch uyg‘otilib, kichik «yetkazish to‘lovi» bahonasida karta ma'lumotlari yig‘ilmoqda. Firibgarlar aynan 15 000 so‘m kabi kichik summani tanlashadi, chunki odamlar «arzimas pul-ku» deb shubhalanmaydi va ota-onasining karta raqami hamda CVV kodini kiritib yuboradi. Sizning to‘g‘ri harakatingiz — havolani ochmaslik, mahalla guruhida muloyimlik bilan rasm eski ekanini va rasmiy saytda bunday aksiya yo‘qligini yozib ogohlantirish, hamda guruh adminiga xabarni o‘chirtirishdir.

:::simpler
Chiroyli va'da, eski rasm va begona saytda karta so‘rash — bu uch belgi bir joyda yig‘ilsa, oldingizda aniq firibgarlik turibdi.
:::

:::question
prompt: Yuqoridagi kichik ishda «yetkazish uchun 15 000 so‘m karta orqali to‘lang» degan talab nimani ko‘rsatadi?
options:
  - Aksiya haqiqiy ekanini, chunki pochta xizmati arzon yetkazish haqi so‘rayapti
  - Saytda HTTPS qulf belgisi bo‘lgani uchun karta to‘lovi mutlaqo xavfsiz ekanini
  - Surat 4 yil oldin olingan bo‘lsa ham, planshetlar baribir tarqatilishini
  - Kichik summa bahonasida bank kartasi ma'lumotlarini o‘g‘irlashga urinilayotganini
answer: Kichik summa bahonasida bank kartasi ma'lumotlarini o‘g‘irlashga urinilayotganini
explanation: Rasmiy saytda tasdiqlanmagan aksiya, eski o‘g‘irlangan surat va begona domen bu sahifa soxta ekanini isbotlaydi. Firibgarlar kichik summa yozib odamni shubhalantirmaydi, aslida esa kiritilgan karta raqami va CVV kodini o‘g‘irlashni ko‘zlaydi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz internetda uchraydigan har qanday shov-shuvli xabarni xotirjam tahlil qila olasiz. [[faktcheking]] — bu murakkab texnik ish emas, balki har kuni qo‘llash mumkin bo‘lgan oddiy fikrlash odatidir. Xabar qanchalik hayratlanarli yoki qo‘rqinchli bo‘lsa, uni tekshirishga shunchalik ko‘proq e'tibor bering.

Eslab qolish kerak bo‘lgan asosiy qoidalar:
- **Hissiyot — birinchi signal**: kuchli qo‘rquv, g‘azab yoki haddan tashqari katta va'da uyg‘otgan xabarni darhol ulashmang.
- **Birlamchi manbaga boring**: xabar ichidagi havolani emas, tegishli tashkilotning rasmiy sahifasini o‘zingiz ochib tekshiring va kamida ikki mustaqil manbani solishtiring.
- **Tasvirlarni tekshiring**: skrinshotni bir necha soniyada o‘zgartirib yasash mumkin, shubhali rasmlarni esa [[teskari-rasm-qidiruvi]] bilan asl sanasini aniqlang.
- **HTTPS — rostlik kafolati emas**: qulf belgisi faqat aloqani shifrlaydi, soxta yangilik saytida ham bo‘ladi; har doim domenni harfma-harf o‘qing.
- **Mas'uliyatli bo‘ling**: tekshirilmagan xabarni uzatmaslik va guruhda muloyim, dalilga tayangan tushuntirish berish yaqinlaringizni ham himoya qiladi.

Bugundan boshlab har bir shov-shuvli xabar kelganda 1 daqiqa vaqt ajratib rasmiy manbadan tekshirib ko‘ring — bu oddiy odat sizni va oilangizni ko‘plab aldovlardan asraydi.

::diagram flow
- Xabar keldi -> Hissiyotni payqang
- Rasmiy va mustaqil manbani o‘zingiz tekshiring
- Rasm va domenga diqqat qiling
- Tasdiqlanmasa tarqatmang va boshqalarni muloyim ogohlantiring
::end

:::simpler
Soxta xabarga qarshi eng kuchli qalqon — besh soniya to‘xtab, «Buni kim yozgan va rasmiy saytda bormi?» deb so‘rashdir.
:::

:::question
prompt: Faktcheking qoidalariga ko‘ra, shov-shuvli yangilikni guruhga ulashishdan oldin eng to‘g‘ri qadam qaysi?
options:
  - Xabarni nechta kanal qayta chiqarganini ko‘rib, guruhga darhol uzatish
  - Asosiy da'voni rasmiy sayt yoki ikki mustaqil ishonchli manbadan tekshirish
  - Faqat shov-shuvli sarlavhani o‘qib, matn ichini ochmasdan tez yuborish
  - Xabar ostiga «rostmi-yo‘qmi bilmadim» deb izoh yozib, tarqatib qo‘yish
answer: Asosiy da'voni rasmiy sayt yoki ikki mustaqil ishonchli manbadan tekshirish
explanation: Ko‘p kanalda chiqishi, faqat sarlavhani o‘qish yoki «bilmadim» deb tarqataverish yolg‘onning yanada keng yoyilishiga xizmat qiladi. Faqat ishonchli manbadan tasdiqlangandan keyin ulashish to‘g‘ri yo‘ldir.
:::
