---
id: ikki-bosqichli-himoya
title: Ikki bosqichli himoya
pathId: 0-daraja
pathTitle: 0-daraja
pathOrder: 1
moduleId: shaxsiy-xavfsizlik
moduleTitle: Shaxsiy xavfsizlik
moduleOrder: 3
lessonOrder: 3
prerequisites:
  - kuchli-parol
hasTerminal: false
---

## Senariy

Kechki payt Azizning telefoni jiringladi va video kanali hisobidan kutilmagan xabarnoma chiqdi:

::scene chat
title: Video-klub xavfsizligi
subtitle: Rasmiy xabarnoma
time: "22:15"
messages:
  - from: Video-klub
    text: "Yangi qurilmadan kirish urinishi (198.51.100.21). Bir martalik kod: 482913. Bu siz bo‘lmasangiz, kodni hech kimga bermang."
  - from: Aziz
    text: Men hozir kirmadim! Demak kimdir parolimni bilib olgan.
  - from: Siz
    me: true
    text: Yaxshiyamki ikki bosqichli himoyang yoqilgan ekan. Kodsiz u kira olmaydi, hozir parolni almashtir!
::end

Begona odam Azizning parolini bilsa ham, telefonidagi ikkinchi tasdiq bo‘lmagani uchun hisobga kira olmadi. Ikki bosqichli himoya hisobni qutqarib qoldi va Azizga parol sizib chiqqanini vaqtida ko‘rsatib berdi. Bu darsda ikki bosqichli himoya ichkarida qanday ishlashi, autentifikator ilovalari, zaxira kodlar, bildirishnoma hujumlari va hisoblarni to‘g‘ri tartibda himoyalashni o‘rganasiz.

## Vazifa 1: Uchta tasdiqlash omili nima?

Sayt yoki ilovaga kirganingizda tizim «bu chindan ham sizmisiz?» degan savolni tekshiradi — bu jarayon [[autentifikatsiya]] deb ataladi. Oddiy [[parol]] bilan kirish — bu **bir bosqichli** tekshiruvdir. Agar parol biror yo‘l bilan o‘g‘irlansa, eshik darhol ochiladi.

[[ikki-bosqichli-himoya|Ikki bosqichli himoya]] (2FA) esa kirish uchun bitta emas, **ikki xil turdagi omil** orqali tasdiqlashni talab qiladi. Kiberxavfsizlikda barcha tasdiqlash omillari uchta asosiy guruhga bo‘linadi: biladigan narsangiz (parol, PIN), sizda bor narsa (telefon, autentifikator ilovasi, apparat kaliti) va sizning jismoniy belgingiz (barmoq izi, yuz tuzilishi).

Yangi o‘rganuvchilar ko‘pincha bitta xato tushunchaga ega bo‘lishadi: «ikkita har xil parol qo‘ysam yoki parol yoniga maxfiy savol qo‘shsam, bu ham ikki bosqichli himoya bo‘ladi». Yo‘q. Ikkala parol ham bitta omil — «biladigan narsangiz» guruhiga kiradi. Haqiqiy 2FA uchun turli guruhdan kamida ikkita omil (masalan, parol + qo‘lingizdagi telefondan olingan kod) birgalikda ishlatilishi kerak. Har bir kartani bosib ko‘ring:

::diagram tree
id: omillar
title: Tasdiqlash omillari
description: Haqiqiy ikki bosqichli himoya uchun quyidagi uch guruhdan kamida ikkitasi birga ishlatiladi.
children:
  - id: bilish
    title: Biladigan narsangiz
    description: Faqat siz biladigan maxfiy ma'lumot — masalan, kuchli parol iborasi yoki PIN kod.
  - id: egalik
    title: Sizda bor narsa
    description: Qo‘lingizdagi jismoniy qurilma — telefon, autentifikator ilovasi yoki USB xavfsizlik kaliti.
  - id: shaxs
    title: Sizning belgingiz
    description: Biometrik xususiyatingiz — barmoq izi yoki qurilma tomonidan yuzni tanish.
::end

:::simpler
Eshikka bir xil ikkita qulf emas, kalit va kodli qulf qo‘yish kabi. Birinchisi boshingizdagi [[parol]], ikkinchisi qo‘lingizdagi telefondan chiqadigan maxsus kod.
:::

:::question
prompt: Quyidagi juftliklardan qaysi biri haqiqiy ikki bosqichli himoya (2FA) hisoblanadi?
options:
  - Ikkita har xil parolni ketma-ket kiritish
  - Parol va telefondagi bir martalik kod
  - Foydalanuvchi nomi va tug‘ilgan sanani kiritish
  - Parol va ochiq elektron pochta manzilini yozish
answer: Parol va telefondagi bir martalik kod
explanation: Ikkita parol bir xil omilga («biladigan narsangiz») kiradi, foydalanuvchi nomi, tug‘ilgan sana va pochta manzili esa maxfiy omil emas. Haqiqiy 2FA uchun parol («bilish») va qurilmadagi kod («egalik») kabi ikki xil omil kerak.
:::

## Vazifa 2: SMS kod va autentifikator ilovasi farqi

Ikkinchi bosqichda eng ko‘p ishlatiladigan usul — 6 raqamli [[bir-martalik-kod]] (OTP). Bu kod qisqa muddat (odatda 30 soniya yoki bir necha daqiqa) amal qiladi va bir marta ishlatilgach darhol yaroqsiz bo‘ladi.

Bunday kodni olishning ikkita asosiy yo‘li bor: **SMS xabar** orqali yoki maxsus **autentifikator ilovasi** orqali. SMS 2FA hech qanday 2FA yo‘qligidan ancha yaxshi, ammo uning ikkita kamchiligi bor: birinchidan, mobil tarmoq zaif yoki chet elda rouming bo‘lsa SMS kelmay qolishi mumkin; ikkinchidan, firibgarlar ba'zan mobil raqamni qayta rasmiylashtirish (SIM almashtirish) yoki telefonga tushgan zararli `.apk` orqali SMS larni o‘qib olishga urinishadi.

Autentifikator ilovasi esa bunday muammolardan ancha yaxshi himoyalangan. U mobil aloqaga ham, SIM kartaga ham bog‘liq emas — hatto telefon «Parvoz rejimi»da bo‘lsa ham yangi 6 raqamli kodlarni to‘xtovsiz chiqarib beradi. Imkon bor barcha muhim saytlarda SMS o‘rniga autentifikator ilovasini tanlash eng to‘g‘ri qarordir.

::compare
leftTitle: SMS orqali kod
rightTitle: Autentifikator ilovasi
rows:
  - label: Mobil aloqa kerakmi
    left: Ha, aloqa bo‘lmasa kod kelmaydi
    right: Yo‘q, to‘liq oflayn ishlaydi
    diff: true
  - label: SIM karta xavfi
    left: Raqam egallansa, SMS begonalarga ketishi mumkin
    right: SIM kartaga umuman bog‘liq emas
    diff: true
  - label: Kod yangilanishi
    left: Har safar kirishda yangi SMS yuboriladi
    right: Har 30 soniyada avtomatik yangilanadi
    diff: true
::end

:::simpler
SMS kod mobil aloqaga bog‘liq pochtachiga o‘xshaydi — yo‘lda kechikishi yoki noto‘g‘ri qo‘lga tushishi mumkin. Autentifikator ilovasi esa telefoningiz ichida oflayn ishlaydigan shaxsiy soat kabi.
:::

:::question
prompt: Autentifikator ilovasi SMS koddan nima jihatdan xavfsizroq va qulayroq?
options:
  - U bitta tasdiqlash kodini bir yil davomida o‘zgartirmay saqlab turadi
  - U parolni butunlay o‘chirib, hamma saytga bir tugma bilan kiradi
  - Mobil aloqasiz ham oflayn ishlaydi va SIM karta bilan bog‘liq hujumlardan himoyalangan
  - U barcha fishing saytlarini internetdan butunlay o‘chirib tashlaydi
answer: Mobil aloqasiz ham oflayn ishlaydi va SIM karta bilan bog‘liq hujumlardan himoyalangan
explanation: Autentifikator kodi bir yil turmaydi (har 30 soniyada almashadi), parolning o‘rnini bosmaydi va fishing saytlarini internetdan o‘chirmaydi. Uning asosiy ustunligi — oflayn ishlashi va SIM hujumlariga chidamliligidir.
:::

## Vazifa 3: Zaxira kodlar va kodni asrash qoidasi

2FA yoqayotganingizda deyarli har bir sayt sizga 8–10 ta [[zaxira-kod]] (backup / recovery codes) ko‘rsatadi. Bu kodlar favqulodda vaziyat uchun beriladi: agar telefoningiz yo‘qolsa, sinib qolsa yoki tasodifan o‘chib ketsa, hisobingizga aynan shu zaxira kodlardan biri bilan kirishingiz mumkin. Har bir zaxira kod faqat bir marta ishlaydi.

Yangi o‘rganuvchilar ko‘pincha «keyin ko‘raman» deb bu oynani yopib ketishadi yoki zaxira kodlarni telefonning o‘zidagi rasm galereyasida saqlashadi. Agar telefon yo‘qolsa, o‘sha galereya ham telefon bilan birga ketadi. Eng to‘g‘ri usul — zaxira kodlarni qog‘ozga yozib, uyda xavfsiz joyda (yoki boshqa qurilmadagi parol menejerida) saqlashdir.

Ikkinchi oltin qoida: [[fishing]] hujumchilari ko‘pincha o‘zini texnik yordam, pochta xodimi yoki sinfdosh deb tanishtirib, sizga kelgan 6 raqamli kodni so‘rashadi. Bu kodni hech qachon, hech kimga bermang. Agar siz kirmagan paytda tasdiqlash kodi kelsa, demak kimdir parolingizni bilib olgan — darhol parolni yangilang.

::scene monitor
title: Video-klub kirish nazorati
time: "22:16"
metric: Rad etilgan 2FA urinishlari
from: 1
to: 18
alert: "Ogohlantirish: 198.51.100.21 dan noto‘g‘ri 2FA kodlari"
action: Kirish urinishi bloklandi va parolni yangilash so‘raldi
result: Kanal egasining qo‘lida xavfsiz saqlanib qoldi.
::end

:::simpler
Zaxira kod — bu uyning tashqaridagi ishonchli joyda saqlangan qo‘shimcha kaliti, telefoningiz yo‘qolganda qutqaradi. 6 raqamli bir martalik kodni esa hatto texnik yordam so‘rasa ham bermang.
:::

:::question
prompt: Chatda o‘zini texnik yordam deb tanishtirgan odam sizga kelgan 6 raqamli kodni so‘rasa nima qilasiz?
options:
  - Kodni hech kimga bermay, chatni yopasiz va hisob parolini tekshirasiz
  - Yordam berayotgani uchun kodni tezda yozib yuborasiz
  - Kodning faqat birinchi uchta raqamini yuborib, uning rostligini sinab ko‘rasiz
  - Zaxira kodlaringizning hammasini rasmga olib yuborasiz
answer: Kodni hech kimga bermay, chatni yopasiz va hisob parolini tekshirasiz
explanation: Haqiqiy texnik yordam hech qachon bir martalik kod yoki zaxira kodlarni so‘ramaydi, kodning yarmini yuborish ham hujumchiga qolgan qismini topishda yordam beradi. Kod faqat sizga tegishli.
:::

## Vazifa 4: Autentifikator ilovasi internetsiz qanday ishlaydi?

Ko‘pchilik o‘quvchilar hayron qolishadi: «Telefonimda internet ham, mobil aloqa ham yo‘q, lekin autentifikator ilovasi chiqargan 6 raqamli kodni sayt qayerdan bilib to‘g‘ri deb qabul qiladi?». Bu sehr emas — oddiy va chiroyli matematika (TOTP — vaqtga asoslangan bir martalik parol).

2FA ni birinchi marta yoqqaningizda sayt ekranda QR kod ko‘rsatadi. O‘sha QR kod ichida faqat sayt va sizning telefoningiz biladigan maxfiy [[kalit]] yashiringan bo‘ladi. Siz QR kodni skaner qilganingizda bu maxfiy kalit telefoningizga saqlanadi.

Shundan so‘ng har 30 soniyada ikkala tomon — sayt [[server|serveri]] ham, sizning telefoningiz ham — bir-biriga ulanmasdan turib bitta formulani hisoblaydi: `maxfiy kalit + hozirgi aniq vaqt = 6 raqamli kod`. Ikkalasida kalit ham, soat vaqti ham bir xil bo‘lgani uchun bir xil 6 raqamli kod chiqadi. Yangi boshlovchilar ko‘pincha bitta texnik muammoga duch kelishadi: agar telefon soati noto‘g‘ri (masalan, 3 daqiqa oldinda yoki orqada) qo‘yilgan bo‘lsa, kodlar mos kelmay qoladi. Shuning uchun telefon sozlamasida «Vaqtni tarmoqdan avtomatik olish» yoqilgan bo‘lishi kerak. Yana bir muhim himoya: 2FA yoqayotganda chiqqan QR kodni hech kimga ko‘rsatmang va skrinshotini ochiq joyda saqlamang, chunki kimda o‘sha QR kod bo‘lsa, u ham xuddi shunday kodlar yarata oladi.

::diagram flow
- 2FA yoqilganda QR kod orqali maxfiy kalit telefonga o‘tadi
- Telefon va server alohida-alohida (kalit + joriy vaqt) ni hisoblaydi
- Ikkala tomonda bir xil 6 raqamli kod paydo bo‘ladi
- Siz kodni kiritasiz va server mosligini tasdiqlaydi
::end

:::simpler
Siz va do‘stingiz bir xil retsept kitobini bo‘lishib olib, har soatda o‘sha soat raqamiga mos sahifadagi so‘zni aytishga kelishgandeksiz. Telefon qilib so‘rash shart emas — soat bir xil bo‘lsa, so‘z ham bir xil chiqadi.
:::

:::question
prompt: Nima uchun autentifikator ilovasi telefon «Parvoz rejimi»da (internetsiz) turganda ham saytga mos keladigan 6 raqamli kodni chiqara oladi?
options:
  - Sayt har 30 soniyada yaqin Bluetooth signali orqali yashirincha xabar yuboradi
  - Autentifikator ilovasi kelajakdagi barcha parollarni tasodifiy taxmin qilib topadi
  - Telefon batareyasi ichiga oldindan o‘rnatilgan yashirin SIM karta orqali bog‘lanadi
  - Telefon va server bir xil maxfiy kalit hamda joriy vaqtdan bir xil kod hisoblaydi
answer: Telefon va server bir xil maxfiy kalit hamda joriy vaqtdan bir xil kod hisoblaydi
explanation: Autentifikator Bluetooth ishlatmaydi, kodlarni taxmin qilmaydi va yashirin SIM kartaga ega emas. U dastlab QR kod orqali olingan umumiy maxfiy kalit va aniq vaqt asosida server bilan bir xil natijani mustaqil hisoblaydi.
:::

## Vazifa 5: Bildirishnoma hujumi (2FA charchatish) va undan himoya

Ba'zi yirik ilovalar 6 raqamli kod kiritish o‘rniga telefonga qulay bildirishnoma (push) yuboradi: *«Kirishga ruxsat berasizmi? [Ha] / [Yo‘q]»*. Bu juda qulay, ammo hujumchilar bunga qarshi **2FA charchatish hujumi (MFA fatigue)** degan ayyor usulni o‘ylab topishgan.

Bu hujum qanday ishlaydi? Hujumchi sizning parolingizni allaqachon bilib olgan bo‘ladi (masalan, eski [[malumotlar-sizishi|ma'lumotlar sizishidan]]). Keyin u tungi soat 02:00 da hisobingizga ketma-ket 15–20 marta kirishga urinadi. Telefoningiz tinimsiz jiringlab, «Kirishga ruxsat berasizmi?» oynasini chiqaraveradi. Uyqusiragan yoki asabiylashgan odam «ovozini o‘chiray» deb tasodifan **«Ha»** tugmasini bosib qo‘yadi — va hujumchi darhol hisobga kiradi.

Yangi boshlovchilar ko‘pincha «ehtimol ilova o‘zi xato qilib so‘rayapti, Ha bosib qo‘ysam to‘xtaydi» deb katta xato qilishadi. Qat'iy qoida: agar siz aynan o‘sha soniyada hisobingizga kirmayotgan bo‘lsangiz, **hech qachon «Ha» tugmasini bosmang**. Har safar **«Yo‘q / Bu men emasman»** tugmasini bosing va darhol parolingizni almashtiring, chunki bildirishnoma kelgani parolingiz fosh bo‘lganini bildiradi.

::scene chat
title: Hisob xavfsizlik oynasi
subtitle: Kutilmagan so‘rovlar
time: "02:14"
messages:
  - from: Kirish tizimi
    text: "Yangi qurilmadan kirish so‘rovi (203.0.113.91). Ruxsat berasizmi?"
  - from: Kirish tizimi
    text: "Yangi qurilmadan kirish so‘rovi (203.0.113.91). Ruxsat berasizmi?"
  - from: Kirish tizimi
    text: "Yangi qurilmadan kirish so‘rovi (203.0.113.91). Ruxsat berasizmi?"
  - from: Siz
    me: true
    text: Men hozir kirmayapman. «Yo‘q, bu men emasman» ni bosaman va darhol parolni almashtiraman.
::end

:::simpler
Tunda eshigingizni noma'lum odam ketma-ket taqillatsa, «ovozini o‘chiray» deb eshikni ochib bermaysiz. Kutilmagan 2FA so‘rovlarida ham doim «Yo‘q» bosing va qulfni (parolni) almashtiring.
:::

:::question
prompt: Kechasi uxlayotganingizda telefoningizga «Hisobingizga kirishga ruxsat berasizmi?» degan bildirishnomalar ketma-ket kelaversa, nima qilishingiz kerak?
options:
  - Bildirishnomalar to‘xtashi uchun bir marta «Ha» tugmasini bosib qo‘yasiz
  - Hisob sozlamasidan 2FA himoyasini vaqtincha butunlay o‘chirib qo‘yasiz
  - «Yo‘q, bu men emasman» ni bosib, zudlik bilan hisob parolini yangilaysiz
  - Telefon ovozini o‘chirib, parolni o‘zgartirmasdan uxlashda davom etasiz
answer: «Yo‘q, bu men emasman» ni bosib, zudlik bilan hisob parolini yangilaysiz
explanation: «Ha» bosish hujumchini hisobingizga kiritib yuboradi, 2FA ni o‘chirish esa uni yanada osonlashtiradi, parolni o‘zgartirmaslik esa fosh bo‘lgan parolni ochiq qoldiradi. To‘g‘ri chora — so‘rovni rad etib darhol parolni almashtirishdir.
:::

## Vazifa 6: Qaysi hisoblarda 2FA eng avval yoqiladi va telefon almashtirganda nima qilinadi?

Hamma hisoblarga bir kunda 2FA qo‘yish qiyin tuyulsa, eng muhimidan boshlang. Birinchi o‘rinda — **asosiy elektron pochta** va **parol menejeri**. Chunki pochtangiz buzilsa, hujumchi deyarli barcha boshqa saytlardagi parollarni tiklab tortib oladi. Ikkinchi o‘rinda — asosiy messenjer va ijtimoiy tarmoqlar (ular orqali do‘stlaringizga fishing tarqatishlari mumkin). Uchinchi o‘rinda — o‘yinlar, bulutli saqlash va o‘quv platformalari.

Yana bir keng tarqalgan xato — **eski telefonni sotishdan yoki tozalashdan oldin 2FA ni ko‘chirmaslik**. Agar autentifikator ilovasi faqat eski telefonda qolib, u tozalanib ketsa va sizda zaxira kodlar bo‘lmasa, o‘z hisobingizdan chiqib qolishingiz mumkin. Shuning uchun telefon almashtirganda avval yangi telefonga autentifikatorni ko‘chirib tekshiring, zaxira kodlaringiz joyida ekaniga ishonch hosil qiling, shundan keyingina eski telefonni tozalang.

::steps
- title: 1. Asosiy pochta va menejer
  body: Eng avval elektron pochtangiz va parol menejeringizga autentifikator orqali 2FA yoqing.
- title: 2. Messenjer va ijtimoiy tarmoqlar
  body: Do‘stlaringiz va yaqinlaringiz nomidan fishing bo‘lmasligi uchun chat va profillarga 2FA qo‘shing.
- title: 3. Zaxira kodlarni saqlang
  body: Har bir hisobning zaxira kodlarini qog‘ozga yozib, uyda xavfsiz joyda saqlang.
- title: 4. Telefon almashtirishdan oldin ko‘chiring
  body: Eski telefonni tozalashdan avval autentifikatorni yangi telefonga o‘tkazib, kirishni sinab ko‘ring.
::end

:::simpler
Avval barcha kalitlar turadigan bosh eshikni (elektron pochtani) qulflang. Telefon almashtirayotganda esa eski kalitni tashlamasdan oldin yangi kalit eshikni ochishini tekshiring.
:::

:::question
prompt: Yangi telefon sotib oldingiz va eski telefoningizni tozalab topshirmoqchisiz. 2FA autentifikator ilovasi bilan bog‘liq eng muhim ehtiyot chorasi qaysi?
options:
  - Avval autentifikatorni yangi telefonga ko‘chirib tekshirish va zaxira kodlarni saqlash
  - Eski telefonni darhol tozalab yuborish, chunki kodlar yangi telefonda o‘zi paydo bo‘ladi
  - Barcha hisoblardan 2FA himoyasini butunlay o‘chirib, boshqa hech qachon yoqmaslik
  - Autentifikatorning maxfiy QR kodini sinf chat guruhiga yuborib, u yerda saqlab qo‘yish
answer: Avval autentifikatorni yangi telefonga ko‘chirib tekshirish va zaxira kodlarni saqlash
explanation: Kodlar yangi telefonda o‘zidan-o‘zi paydo bo‘lmaydi, 2FA ni butunlay o‘chirish himoyani yo‘qotadi, QR kodni guruhga yuborish esa maxfiy kalitni hammaga ochadi. Eski telefonni tozalashdan oldin yangi telefonda 2FA ishlashini tekshirish shart.
:::

## Vazifa 7: Kichik ish: Tungi soat 01:30 dagi ikki tomonlama hujum

Tasavvur qiling, tungi soat 01:30 da telefoningizda ikkita voqea ketma-ket sodir bo‘ldi:
1. O‘yin platformasi ilovasidan 4 marta ketma-ket bildirishnoma keldi: *«203.0.113.45 manzilidan kirish so‘rovi. Tasdiqlaysizmi?»*.
2. Bir daqiqadan so‘ng messenjeringizga noma'lum raqamdan `"O‘yin yordam markazi"` nomi bilan xabar keldi: *«Hisobingizga hujum bo‘layotganini ko‘rdik! Hujumni to‘xtatish uchun ilovada chiqqan 6 raqamli kodni bizga tezda yuboring!»*.

Keling, dalillarni tahlil qilaylik. Hujumchi sizning parolingizni bilib olgani uchun tizim sizga 2FA bildirishnomalarini yuboryapti (MFA charchatish urinishi). Siz «Ha» bosmaganingizni ko‘rib, endi u ikkinchi hiylaga — o‘zini «yordam markazi» qilib ko‘rsatib [[fishing]] orqali kodni qo‘lga kiritishga o‘tdi.

Bu yerda ikkita qadam sizni to‘liq himoya qiladi: (1) barcha kutilmagan kirish so‘rovlariga **«Yo‘q»** deb javob berish va «yordam markazi» chatiga hech qanday kod yubormasdan uni bloklash; (2) rasmiy o‘yin ilovasini o‘zingiz ochib, parolni darhol yangi noyob parol iborasiga almashtirish va boshqa qurilmalardagi seanslarni yopish.

::compare
leftTitle: Hujumchining hiylasi
rightTitle: Sizning to‘g‘ri himoyangiz
rows:
  - label: 4 ta push so‘rov
    left: Uyqusirab «Ha» bosishingizga umid qiladi
    right: Hammasida «Yo‘q, bu men emasman» ni bosing
    diff: true
  - label: Soxta «yordam markazi»
    left: «Hujumni to‘xtatish uchun kod bering» deydi
    right: Kod bermang, chatni bloklang va shikoyat qiling
    diff: true
  - label: Fosh bo‘lgan parol
    left: Hujumchi parolingizni allaqachon biladi
    right: Rasmiy ilovada darhol yangi noyob parol qo‘ying
    diff: true
::end

:::simpler
Hujumchi avval bildirishnoma bilan charchatadi, o‘xshamasa o‘zini «yordamchi» qilib ko‘rsatib kod so‘raydi. Ikkalasini ham rad eting va darhol parolni yangilang.
:::

:::question
prompt: Yuqoridagi tungi voqeada hisobingizni to‘liq himoya qilish uchun qaysi harakatlar ketma-ketligi TO‘G‘RI?
options:
  - «Yordam markazi»ga 6 raqamli kodni yuborib, hujumni o‘sha yerda to‘xtatishni so‘rash
  - Faqat «yordam markazi» chatini bloklab qo‘yib, hisob parolini o‘zgarishsiz qoldirish
  - Push so‘rovlardan birini tasdiqlab, hisobga qaysi qurilma kirayotganini tekshirish
  - Push so‘rovlarni rad etish, chatni bloklash va rasmiy ilovada parolni yangilash
answer: Push so‘rovlarni rad etish, chatni bloklash va rasmiy ilovada parolni yangilash
explanation: Kodni yuborish yoki so‘rovni tasdiqlash hujumchiga darhol eshikni ochadi, parolni o‘zgartirmaslik esa fosh bo‘lgan parolni ochiq qoldiradi. Faqat so‘rovlarni rad etib, firibgarni bloklab, darhol parolni almashtirish to‘liq himoya beradi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

[[ikki-bosqichli-himoya|Ikki bosqichli himoya]] (2FA) — parolingiz fosh bo‘lganda ham hisobingizni saqlab qoladigan ikkinchi mustahkam qalqondir. U bitta emas, ikki xil tasdiqlash omilini (odatda «biladigan narsangiz» + «sizda bor qurilma») talab qiladi.

Imkon bor barcha muhim hisoblarda — eng avval asosiy elektron pochta, parol menejeri va messenjerlarda — SMS o‘rniga oflayn ishlaydigan autentifikator ilovasini yoqing. [[zaxira-kod|Zaxira kodlarni]] qog‘ozga yozib uyda saqlang, kutilmagan push so‘rovlarini hech qachon tasdiqlamang va [[bir-martalik-kod|6 raqamli kodni]] hech kimga bermang.

Bugun bajarish uchun qisqa 2FA tekshiruv ro‘yxati:
- Asosiy elektron pochta sozlamasiga kirib, 2FA yoqilganini va autentifikator ilovasi bog‘langanini tekshiring.
- Hosil qilingan bir martalik zaxira kodlarni telefon ekranida emas, uydagi daftarga yozib xavfsiz joyda saqlang.
- Agar siz kirmagan vaqtda telefonga tasdiqlash so‘rovi yoki SMS kod kelsa, uni rad eting va darhol parolingizni almashtiring.

Keyingi darsda ijtimoiy tarmoqlardagi shaxsiy ma'lumotlaringiz va raqamli izingizni qanday himoyalashni o‘rganasiz.

::diagram tree
id: 2fa-xulosa
title: 2FA ning 4 oltin qoidasi
description: Ikki bosqichli himoyani to‘g‘ri ishlatish uchun shu to‘rt qoidani yodda tuting.
children:
  - id: qoida-ilova
    title: Autentifikator tanlang
    description: SMS dan ko‘ra xavfsizroq va internetsiz (oflayn) ham ishlaydi.
  - id: qoida-zaxira
    title: Zaxira kodni saqlang
    description: Telefon yo‘qolganda hisobga qaytish uchun qog‘ozga yozib uyda saqlang.
  - id: qoida-sir
    title: Kodni hech kimga bermang
    description: Rasmiy texnik yordam hech qachon 6 raqamli kod yoki QR kod so‘ramaydi.
  - id: qoida-rad
    title: Kutilmagan so‘rovni rad eting
    description: Siz kirmagan paytda push yoki kod kelsa — rad eting va parolni almashtiring.
::end

:::simpler
2FA parolingiz o‘g‘irlanganda ham hisobingizni qutqaradi: autentifikator yoqing, zaxira kodni uyda saqlang va kelgan kodni hech kimga bermang.
:::

:::question
prompt: Quyidagi gaplardan qaysi biri ikki bosqichli himoya (2FA) haqida NOTO‘G‘RI?
options:
  - 2FA ikki xil tasdiqlash omilini (masalan, parol va qurilmadagi kodni) birlashtiradi
  - Autentifikator ilovasi mobil aloqa yo‘q paytda ham 6 raqamli kod yarata oladi
  - 2FA yoqilgan bo‘lsa, parolni kuchli qo‘yish va almashtirish shart emas
  - Zaxira kodlar telefon yo‘qolganda hisobga kirish uchun xavfsiz joyda saqlanishi kerak
answer: 2FA yoqilgan bo‘lsa, parolni kuchli qo‘yish va almashtirish shart emas
explanation: 2FA ning uchta to‘g‘ri xususiyati (ikki xil omil, oflayn autentifikator, zaxira kodlar) haqiqatdir. Noto‘g‘ri fikr shuki, 2FA zaif parolni oqlamaydi — kuchli noyob parol birinchi devor, 2FA esa ikkinchi devordir, ikkalasi birga kerak.
:::
