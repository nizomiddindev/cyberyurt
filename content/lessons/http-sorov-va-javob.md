---
id: http-sorov-va-javob
title: HTTP so‘rov va javob
pathId: veb-xavfsizlik
pathTitle: Veb xavfsizligi
pathOrder: 3
moduleId: veb-asoslari
moduleTitle: Veb qanday ishlaydi
moduleOrder: 1
lessonOrder: 1
prerequisites:
  - internet-qanday-ishlaydi
  - havolani-oqish
hasTerminal: true
---

## Senariy

Maktab matematika olimpiadasi natijalari e'lon qilingan kuni sinf guruhida turli xatoliklar haqida xabarlar chiqa boshladi:

::scene chat
title: 9-A olimpiada guruhi
subtitle: 24 a'zo
time: "15:10"
messages:
  - from: Aziz
    text: "Men olimpiada.example/natijalar sahifasini ochdim, hamma narsa darhol chiqdi!"
  - from: Malika
    text: "Menda esa olimpiada.example/natija yozsam 404 xatosi chiqyapti, sayt buzilganmi?"
  - from: Bekzod
    text: "Men hakamlar bo‘limini ochib ko‘rdim — 403 yozuvi chiqdi. Nega raqamlar har xil?"
  - from: Siz
    me: true
    text: Sayt buzilmagan. 200, 404 va 403 — bu server yuboradigan HTTP holat kodlari, har biri alohida ma'no beradi.
::end

Brauzer manzil satriga bitta havola yozib Enter bosganingizda, orqa fonda oddiy matnli suhbat boshlanadi. Bu suhbat [[http]] protokoli qoidalari bo‘yicha quriladi: brauzer aniq tuzilgan [[sorov]] yuboradi, [[server]] esa unga [[javob]] qaytaradi. Bu darsda siz HTTP xabarlarining ichki tuzilishini, usullarni, holat kodlarini va xavfsizlik sarlavhalarini o‘qish hamda terminalda tahlil qilishni o‘rganasiz.

## Vazifa 1: HTTP suhbati qanday boshlanadi?

Har safar sahifa ochganingizda, rasm yuklaganingizda yoki formaga ma'lumot yuborganingizda, [[brauzer]] va [[server]] o‘rtasida [[sorov]] hamda [[javob]] almashinuvi bo‘lib o‘tadi. HTTP matnga asoslangan [[protokol]] bo‘lib, uning xabarlari odam ham o‘qiy oladigan aniq tartibda tuziladi. Eng avval brauzer so‘rov qatorini yozadi: qaysi usul ishlatilishi (`GET` yoki `POST`), serverdagi qaysi [[yol]] kerakligi (`/natijalar`) va protokol versiyasi (`HTTP/1.1`).

So‘rov qatoridan keyin bir nechta [[sarlavha]] satrlari keladi. Ularda qaysi [[domen|domenga]] murojaat qilinayotgani (`Host: olimpiada.example`), brauzer qanday javob kutayotgani va agar foydalanuvchi kirgan bo‘lsa, uning identifikatori ko‘rsatiladi. Sarlavhalardan so‘ng bitta bo‘sh qator qo‘yiladi va kerak bo‘lsa so‘rov tanasi (masalan, forma ma'lumotlari) joylashadi. Server shu xabarni qabul qilib, xuddi shunday tuzilgan javob qaytaradi: birinchi qatorda [[holat-kodi]], keyin javob sarlavhalari, bo‘sh qator va nihoyat sahifaning [[html]] kodi.

Yangi o‘rganuvchilar ko‘pincha bitta sahifa ochilganda atigi bitta HTTP so‘rov ketadi deb o‘ylashadi. Aslida esa brauzer avval HTML sahifani oladi, keyin uning ichidagi har bir rasm, uslub fayli va skript uchun alohida-alohida qo‘shimcha so‘rovlar yuboradi. Xavfsizlik nuqtayi nazaridan yana bir muhim qoida shuki, oddiy HTTP suhbati [[ochiq-matn]] ko‘rinishida uzatiladi; shuning uchun real saytlarda bu butun suhbat [[https]] (ya'ni [[tls]] shifrlash qatlami) ichida himoyalanishi shart.

::diagram flow
- Brauzer GET /natijalar HTTP/1.1 so‘rovini tuzadi
- So‘rov TLS orqali shifrlanib serverga boradi
- Server so‘rovni tekshirib 200 OK javobini tayyorlaydi
- Brauzer sarlavha va HTML tanasini o‘qib ekranga chiqaradi
::end

:::simpler
HTTP suhbati pochta orqali standart blankada yozishishga o‘xshaydi. Siz blankaga «menga /natijalar sahifasini bering» deb yozib yuborasiz, server esa «200 — mana sahifa» degan rasmiy javob blankasini qaytaradi.
:::

:::question
prompt: HTTP so‘rov va javobida sarlavhalar bilan asosiy tana (body) bir-biridan nima bilan ajratiladi?
options:
  - Uchta yulduzcha belgisi (***) bilan
  - Nuqtali vergul (;) belgisi bilan
  - Bitta bo‘sh qator bilan
  - Serverning IP manzili bilan
answer: Bitta bo‘sh qator bilan
explanation: HTTP standartida sarlavhalar blokining tugagani va tana boshlangani aynan bitta bo‘sh qator bilan belgilanadi. Yulduzcha, nuqtali vergul yoki IP manzil bunday ajratuvchi sifatida ishlatilmaydi.
:::

## Vazifa 2: GET va POST usullarining farqi

HTTP so‘rovining eng birinchi so‘zi — bu usul (method). U serverga aynan nima qilmoqchi ekaningizni bildiradi. Kundalik veb ishlashida eng ko‘p uchraydigan ikki usul `GET` va `POST` hisoblanadi. `GET` usuli ma'lumotni o‘qish va sahifa olish uchun yaratilgan: masalan, `GET /kitoblar?sinf=9` so‘rovi serverdan 9-sinf kitoblari ro‘yxatini so‘raydi, lekin serverdagi ma'lumotlarni o‘zgartirmaydi. Barcha qo‘shimcha [[parametr|parametrlar]] to‘g‘ridan-to‘g‘ri [[url]] satrining oxiriga yoziladi.

`POST` usuli esa serverga yangi ma'lumot yuborish yoki biror o‘zgarish kiritish uchun ishlatiladi: hisobga kirish, izoh qoldirish yoki ro‘yxatdan o‘tish. `POST` da yuborilayotgan maydonlar URL satrida emas, balki so‘rov tanasida (body) joylashadi. Boshqa usullar ham bor: `PUT` mavjud yozuvni yangilash uchun, `DELETE` esa yozuvni o‘chirish uchun qo‘llanadi.

Ko‘pchilik yangi boshlovchilar ikki jiddiy xatoga yo‘l qo‘yadi. Birinchisi — parol yoki maxfiy kalitni `GET` parametrida yuborish (`?parol=1234`). Bunday havola brauzer tarixida, server [[log]] fayllarida va ekran rasmida ochiq qolib ketadi. Ikkinchi xato esa `POST` o‘z-o‘zidan shifrlangan deb o‘ylashdir. Aslida `POST` ma'lumotni faqat manzil satridan tanaga o‘tkazadi; agar aloqa `http://` bo‘lsa, tarmoqni tinglayotgan kishi tanani ham oson o‘qiydi. Himoya uchun parol va shaxsiy ma'lumotlar har doim `POST` usulida va albatta [[https]] orqali yuborilishi lozim.

::compare
leftTitle: GET usuli
rightTitle: POST usuli
rows:
  - label: Asosiy vazifasi
    left: Sahifa yoki ma'lumotni o‘qish
    right: Serverga ma'lumot yuborish yoki saqlash
    diff: true
  - label: Ma'lumot qayerda ketadi
    left: URL ichida (?kalit=qiymat)
    right: So‘rov tanasida (body)
    diff: true
  - label: Server logida ko‘rinishi
    left: URL bilan birga yozilib qoladi
    right: Odatda tana logga tushmaydi
    diff: true
  - label: Parol yuborish uchun
    left: Mutlaqo yaroqsiz
    right: Faqat HTTPS bilan birga yaroqli
    diff: true
::end

:::simpler
`GET` — kutubxonachidan «9-sinf kitobini ko‘rsating» deb so‘rash. `POST` — yopiq qog‘ozga o‘z javobingizni yozib, topshirish qutisiga tashlash. Lekin qog‘ozni yopiq konvertga (HTTPS) solmasangiz, yo‘lda baribir ko‘rinadi.
:::

:::question
prompt: Nima uchun login va parolni GET so‘rovidagi URL parametri (?parol=...) orqali yuborish xavfli?
options:
  - URL brauzer tarixi, xatcho‘plar va server loglarida ochiq saqlanib qoladi
  - GET so‘rovi besh belgidan uzun bo‘lgan hech qanday matnni qabul qilmaydi
  - GET so‘rovi faqat rasm fayllarini yuklab olish uchun mo‘ljallangan
  - Zamonaviy veb-serverlar GET so‘rovini qabul qilmasdan darhol rad etadi
answer: URL brauzer tarixi, xatcho‘plar va server loglarida ochiq saqlanib qoladi
explanation: GET so‘rovlari uzun matn ham tashiydi va matnli sahifalar uchun keng ishlatiladi, serverlar uni doim qabul qiladi. Xavf shundaki, URL manzili log fayllarida va brauzer tarixida saqlanadi, natijada parol sizib chiqadi.
:::

## Vazifa 3: Holat kodlari oilalari (2xx, 3xx, 4xx, 5xx)

Server har bir HTTP [[javob|javobining]] birinchi qatorida uch xonali [[holat-kodi]] qaytaradi. Masalan, `HTTP/1.1 200 OK` yoki `HTTP/1.1 404 Not Found`. Bu raqamlarni bitta-bitta yodlash shart emas — eng birinchi raqam uning qaysi oilaga tegishli ekanini darhol aytib beradi. `2xx` oilasi muvaffaqiyatni bildiradi (`200 OK` — sahifa topildi va yuborildi, `201 Created` — yangi yozuv yaratildi).

`3xx` oilasi boshqa manzilga yo‘naltirishni (redirect) anglatadi: masalan, siz `http://olimpiada.example` deb yozsangiz, server `301` yoki `302` kodi va `Location: https://olimpiada.example` sarlavhasi bilan sizni xavfsiz manzilga o‘tkazadi. `4xx` oilasi mijoz tomonidagi xatoni ko‘rsatadi: `400` noto‘g‘ri so‘rov, `401` hisobga kirilmagan (autentifikatsiya kerak), `403` kirilgan bo‘lsa ham ruxsat yo‘q, `404` esa so‘ralgan manzil mavjud emas. `5xx` oilasi (`500`, `502`, `503`) esa server ichidagi nosozlikni bildiradi.

Yangi boshlovchilar ko‘pincha `401` va `403` kodlarini adashtirishadi yoki `404` chiqsa sayt butunlay ishdan chiqdi deb o‘ylashadi. Xavfsizlik tahlilida holat kodlari eng muhim dalildir: masalan, logda ketma-ket yuzlab `401` ko‘rinsa, kimdir parol taxmin qilayotgan bo‘lishi mumkin; bitta foydalanuvchidan ko‘plab `404` kelsa, yashirin sahifalar izlanayotgan bo‘ladi; kutilmagan `500` xatolari esa noto‘g‘ri kiritilgan matn server kodini izdan chiqarganidan darak beradi.

::diagram tree
id: status-codes
title: HTTP holat kodlari
description: Birinchi raqam server javobining umumiy natijasini bildiradi.
children:
  - id: s2xx
    title: 2xx — Muvaffaqiyat
    description: So‘rov to‘g‘ri bajarildi (masalan, 200 OK, 201 Created).
  - id: s3xx
    title: 3xx — Yo‘naltirish
    description: Brauzer Location sarlavhasidagi boshqa manzilga o‘tishi kerak (301, 302).
  - id: s4xx
    title: 4xx — Mijoz xatosi
    description: So‘rovda xato bor yoki ruxsat yetarli emas (400, 401, 403, 404).
  - id: s5xx
    title: 5xx — Server xatosi
    description: Server so‘rovni qayta ishlashda ichki muammoga duch keldi (500, 503).
::end

:::simpler
Holat kodlari pochta bo‘limidagi qisqa muhrlarga o‘xshaydi: `2xx` — «topshirildi», `3xx` — «boshqa oynaga o‘ting», `4xx` — «manzil noto‘g‘ri yoki ruxsat yo‘q», `5xx` — «bo‘limda elektr o‘chdi».
:::

Keling, terminalda namuna HTTP javob faylini yaratib, uning birinchi qatoridagi holat kodini `head` bilan ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "HTTP/1.1 200 OK" > javob.http
    note: birinchi qator — protokol va 200 OK holat kodi
  - cmd: 'echo "X-Frame-Options: DENY" >> javob.http'
    note: xavfsizlik sarlavhasi qo‘shildi
  - cmd: 'echo "X-Debug-Build: sinov-12" >> javob.http'
    note: dasturchi unutgan sinov sarlavhasi qo‘shildi
  - cmd: head -n 1 javob.http
    out: HTTP/1.1 200 OK
    note: birinchi qatorda holat kodi aniq ko‘rindi
::end

:::terminal-task
instruction: |-
  Terminalda `echo -e "HTTP/1.1 200 OK\nX-Frame-Options: DENY\nX-Debug-Build: sinov-12" > javob.http` bilan namuna javob faylini yarating, so‘ng `head -n 1 javob.http` buyrug‘i bilan holat qatorini o‘qing.
matchCommand: ^head\s+-n\s*1\s+['"]?javob\.http['"]?$
checkFile: ~/javob.http
:::

## Vazifa 4: HTTP sarlavhalarini o‘qish va ortiqcha ma'lumot xavfi

HTTP [[sarlavha|sarlavhalari]] oddiy foydalanuvchiga sahifa ichida ko‘rinmaydi, lekin ular har bir so‘rov va javob bilan birga yuradi. Har bir sarlavha `Nom: Qiymat` shaklida yoziladi. Masalan, `Content-Type: text/html` brauzerga kelgan ma'lumot rasm emas, HTML sahifa ekanini tushuntiradi. `User-Agent` esa brauzer va operatsion tizim nomini bildiradi. `Host` sarlavhasi bitta serverda bir nechta sayt ishlaganda qaysi domen so‘ralganini ajratib beradi.

Ayrim sarlavhalar `X-` bilan boshlanadi yoki dasturchilar tomonidan maxsus sinov uchun qo‘shiladi (masalan, `Server: VebServer/2.4.1` yoki `X-Debug-Build: sinov-12`). Ko‘pchilik yangi dasturchilar bunday qatorlarni sahifada ko‘rinmaydi deb o‘ylab, serverda qoldirib ketishadi. Bu xato «ortiqcha texnik ma'lumot sizishi» deyiladi: hujumchi aniq dastur versiyasini ko‘rib, aynan o‘sha eski versiyadagi ma'lum [[zaiflik|zaifliklarni]] tezroq izlay boshlaydi.

Himoyalanish qoidasi oddiy: haqiqiy ishlab turgan serverda `X-Debug-*` yoki ichki token saqlovchi sinov sarlavhalari qolmasligi kerak, server versiya qatorlari esa imkon qadar qisqartiriladi. Tahlilchi sifatida esa siz `grep` va `cut` yordamida fayldagi `X-` sarlavhalarini bir necha soniyada ajratib tekshira olasiz.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep "^X-" javob.http
    out: |-
      X-Frame-Options: DENY
      X-Debug-Build: sinov-12
    note: faqat X- bilan boshlangan sarlavhalar ajraldi
  - cmd: grep "^X-Debug-Build:" javob.http | cut -d ' ' -f 2
    out: sinov-12
    note: sarlavhaning aniq qiymati kesib olindi
::end

:::simpler
HTTP sarlavhalari quti ustidagi yorliqlarga o‘xshaydi. «Sinuvchan buyum» degan yorliq foydali, lekin «ombor kaliti eshik tagida» deb yozilgan sinov yorlig‘ini qutida qoldirib ketish xavfli.
:::

:::terminal-task
instruction: Avvalgi vazifada yaratgan `javob.http` faylidan `grep "^X-" javob.http` buyrug‘i bilan barcha `X-` sarlavhalarini chiqaring.
matchCommand: ^grep\s+['"]?\^X-['"]?\s+['"]?javob\.http['"]?(?:\s*\|.*)?$
checkFile: ~/javob.http
:::

## Vazifa 5: Xavfsizlik sarlavhalari saytni qanday himoyalaydi?

Sarlavhalar faqat texnik ma'lumot tashimaydi — ularning ichida brauzerga qat'iy himoya qoidalarini buyuradigan maxsus xavfsizlik sarlavhalari bor. Server ularni har bir javobga qo‘shib yuborsa, brauzer xavfli harakatlarni avtomatik ravishda to‘sib qo‘yadi. Masalan, `Strict-Transport-Security` (HSTS) brauzerga «bu saytga keyingi safar ham faqat HTTPS orqali ulan, oddiy HTTP ga tushma» degan buyruq beradi.

Ikkinchi muhim sarlavha `X-Frame-Options: DENY` bo‘lib, u begona saytlar sizning sahifangizni ko‘rinmas ramka (iframe) ichiga solib, foydalanuvchini aldab tugma bostirishining (clickjacking) oldini oladi. Uchinchi muhim sarlavha `X-Content-Type-Options: nosniff` — u brauzerga fayl turini o‘zicha taxmin qilmasdan, faqat server aytgan `Content-Type` ga qat'iy amal qilishni buyuradi. To‘rtinchi kuchli vosita esa [[csp|Content-Security-Policy]] bo‘lib, sahifada faqat ruxsat etilgan manbadagi skriptlar ishlashini ta'minlaydi.

Yangi dasturchilar ko‘pincha faqat parol sahifasiga e'tibor berib, bu sarlavhalarni umuman qo‘shishmaydi. Natijada hatto parol kuchli bo‘lsa ham, brauzer tarafidan qilinadigan hujumlarga eshik ochiq qoladi. Yaxshi odat: sayt tayyor bo‘lgach, uning javob sarlavhalarini tekshirib, asosiy to‘rt xavfsizlik sarlavhasi joyida ekaniga ishonch hosil qilishdir.

::steps
- title: "1. Strict-Transport-Security (HSTS)"
  body: Brauzerni doim shifrlangan HTTPS ulanishidan foydalanishga majbur qiladi.
- title: "2. X-Frame-Options: DENY"
  body: Sahifani begona sayt ichida yashirin ramkada ochishni taqiqlaydi.
- title: "3. X-Content-Type-Options: nosniff"
  body: Oddiy rasm yoki matn faylini brauzer adashib skript sifatida bajarib yuborishini to‘sadi.
- title: "4. Content-Security-Policy (CSP)"
  body: Qaysi manbalardan skript va uslub yuklanishini qat'iy ro‘yxat bilan cheklaydi.
::end

:::simpler
Xavfsizlik sarlavhalari maktab ichidagi aniq ichki tartib qoidalariga o‘xshaydi: qaysi eshikdan kirish mumkin, kim sahnaga chiqa oladi va nima olib kirish taqiqlangan — hammasi kiraverishda yozib qo‘yiladi.
:::

:::question
prompt: Server javobida Strict-Transport-Security (HSTS) sarlavhasi bo‘lishi brauzerga nima buyuradi?
options:
  - Sahifadagi barcha tashqi rasmlar va skriptlarni yuklamasdan o‘chirib qo‘yishni
  - Foydalanuvchi login va parolini keyingi safar URL parametri orqali yuborishni
  - Serverdan kelgan barcha 404 xatolarini avtomatik 200 OK kodiga almashtirishni
  - Keyingi tashriflarda ham ushbu saytga faqat HTTPS orqali ulanishni
answer: Keyingi tashriflarda ham ushbu saytga faqat HTTPS orqali ulanishni
explanation: HSTS rasmlarni o‘chirmaydi, parolni URL ga qo‘ymaydi va holat kodlarini o‘zgartirmaydi. Uning aniq vazifasi brauzerga bu domen bilan faqat shifrlangan HTTPS orqali ishlashni eslatib qo‘yishdir.
:::

## Vazifa 6: Server jurnalida HTTP kodlarini tahlil qilish

Amaliyotda himoyachilar bitta javobni emas, yuzlab HTTP so‘rov yozilgan [[log]] faylini tekshirishadi. Har bir qatorda odatda mijozning [[ip-manzil|IP manzili]], so‘ralgan usul va yo‘l hamda server qaytargan [[holat-kodi]] turadi. Masalan, `192.0.2.15 GET /natijalar 200` qatori oddiy muvaffaqiyatli tashrifni bildiradi; bunday yozuvlar kun davomida ko‘plab foydalanuvchilardan tabiiy ravishda kelib turadi.

Agar jurnalda bitta IP manzildan qisqa vaqtda `/admin`, `/backup`, `/hakamlar` kabi bo‘limlarga ketma-ket `403` va `404` javoblari ko‘payib ketsa, bu kimdir saytdagi yashirin sahifalarni qidirayotganining yaqqol belgisidir. Yangi o‘rganuvchilar ko‘pincha ikki xatoga yo‘l qo‘yishadi: birinchidan, butun faylni ko‘z bilan o‘qib chiqishga urinib muhim qatorni o‘tkazib yuborishadi; ikkinchidan, `grep 403` deb bo‘sh joysiz yozib, ichida `403` raqami bor IP manzil yoki sana qatorlarini ham adashib qo‘shib olishadi.

Aniqroq filtrlash uchun `grep " 403"` (oldida bo‘sh joy bilan) va `wc -l` buyruqlarini [[quvur]] orqali ulab ishlating. Shunda siz faqat haqiqiy `403` holat kodli qatorlarni ajratib, necha marta ruxsatsiz urinish bo‘lganini bir soniyada sanab bera olasiz. Himoya sifatida bunday faol manzil tarmoq devorida vaqtincha cheklanadi va ma'muriy bo‘limlarning ruxsat sozlamalari qayta tekshiriladi.

Quyidagi terminal misolida `olimpiada.log` faylini yaratamiz va `403` ruxsatsiz kirish urinishlarini ajratib sanaymiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "192.0.2.11 GET /natijalar 200" > olimpiada.log
    note: oddiy muvaffaqiyatli tashrif qatori
  - cmd: echo "198.51.100.77 GET /hakamlar 403" >> olimpiada.log
    note: ruxsatsiz bo‘limga birinchi urinish
  - cmd: echo "198.51.100.77 GET /admin 403" >> olimpiada.log
    note: ikkinchi 403 urinish qo‘shildi
  - cmd: grep " 403" olimpiada.log
    out: |-
      198.51.100.77 GET /hakamlar 403
      198.51.100.77 GET /admin 403
    note: barcha 403 urinishlar bitta IP manzildan kelgani ko‘rindi
  - cmd: grep " 403" olimpiada.log | wc -l
    out: "2"
    note: jami ikkita ruxsatsiz urinish qayd etilgan
::end

:::simpler
Katta jurnaldan ko‘z bilan xato izlash ming betlik kitobni birma-bir varaqlashga o‘xshaydi. `grep " 403"` esa aynan ruxsat rad etilgan satrlarni darhol chiqarib beradigan tezkor qidiruvdir.
:::

:::terminal-task
instruction: Terminalda `echo -e "192.0.2.11 GET /natijalar 200\n198.51.100.77 GET /hakamlar 403\n198.51.100.77 GET /admin 403" > olimpiada.log` buyrug‘ini bajaring, keyin `grep " 403" olimpiada.log | wc -l` bilan 403 holat kodli qatorlarni sanang.
matchCommand: (?:^|\|\s*)wc\s+-l$
checkFile: ~/olimpiada.log
:::

## Vazifa 7: Kichik ish: Olimpiada portalidagi g‘alati javoblar

Tasavvur qiling, siz maktabingizning `olimpiada.example` saytida navbatchi yordamchisiz. Sinov paytida ikkita alohida HTTP javob yozib olindi va siz ularni taqqoslab, qaysi muammo xavfsizlikka taalluqli ekanini aniqlashingiz kerak.

Birinchi holatda foydalanuvchi `/natija` deb bitta harfni tushirib yozgan va server `HTTP/1.1 404 Not Found` qaytargan, javobda barcha xavfsizlik sarlavhalari joyida, ortiqcha sinov qatorlari yo‘q. Ikkinchi holatda esa `/kirish` sahifasiga `GET /kirish?login=ali&parol=Qish2026` tarzida so‘rov ketgan, server `200 OK` qaytargan, lekin javob sarlavhalari ichida `X-Debug-Server: test-db-10.0.0.4` qatori turibdi va `Strict-Transport-Security` yo‘q.

Bu yerda birinchi holat shunchaki foydalanuvchi yozgan manzildagi imlo xatosi bo‘lib, hech qanday maxfiy ma'lumot chiqib ketmagan. Ikkinchi holatda esa bir yo‘la uchta xavfsizlik xatosi bor: parol `GET` so‘rovi orqali URL da ketgan (demak logga tushgan), server ichki infratuzilma manzilini (`X-Debug-Server`) hammaga ochib qo‘ygan va HSTS himoyasi yoqilmagan. Himoyachi sifatida birinchi navbatda kirish formasini `POST` + `HTTPS` ga o‘tkazish, `X-Debug-Server` sarlavhasini olib tashlash va HSTS ni yoqish haqida xabar berasiz.

::compare
leftTitle: 1-holat (/natija)
rightTitle: 2-holat (/kirish)
rows:
  - label: Holat kodi
    left: 404 Not Found
    right: 200 OK
    diff: true
  - label: Parol uzatilishi
    left: Parol yuborilmagan
    right: GET URL ichida ochiq ketgan
    diff: true
  - label: Javob sarlavhalari
    left: Faqat kerakli va xavfsizlik sarlavhalari
    right: X-Debug-Server ichki manzilni oshkor qilgan
    diff: true
  - label: Xavf darajasi
    left: Oddiy imlo xatosi
    right: Jiddiy xavfsizlik muammosi
    diff: true
::end

:::simpler
`404` xatosi ko‘pincha shunchaki noto‘g‘ri eshik raqamini yozishdir. Ammo `200 OK` bilan ochilgan sahifa parolni manzil satrida ko‘rsatsa va ichki sirni sarlavhada yuborsa, haqiqiy xavf aynan o‘sha yerda.
:::

:::question
prompt: Yuqoridagi kichik ishda qaysi holat darhol tuzatilishi shart bo‘lgan xavfsizlik muammosini ko‘rsatmoqda?
options:
  - 1-holat, chunki 404 kodi server buzilib, baza fayllari o‘chganini anglatadi
  - 2-holat, chunki parol GET URL da ketgan va X-Debug-Server ichki manzilni ochgan
  - Ikkalasi ham xavfsiz, chunki javoblar orasida 500 server xatosi uchramagan
  - Faqat 1-holatdagi manzil imlo xatosini tuzatish xavfsizlik uchun yetarli
answer: 2-holat, chunki parol GET URL da ketgan va X-Debug-Server ichki manzilni ochgan
explanation: "404 kodi server buzilganini emas, so‘ralgan yo‘l topilmaganini bildiradi. 500 xatosi yo‘qligi sayt xavfsiz degani emas: 2-holatda parol loglarda qolib ketadi va ichki server nomi tashqariga sizib chiqmoqda."
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz veb-saytlar bilan muloqotning asosi bo‘lgan HTTP protokolini ichkaridan ko‘rdingiz. Endi bilasizki, har bir [[sorov]] usul (`GET` yoki `POST`), yo‘l, [[sarlavha|sarlavhalar]] va zarurat bo‘lsa tanadan iborat; har bir [[javob]] esa uch xonali [[holat-kodi]], javob sarlavhalari va sahifa mazmunini olib keladi. `GET` sahifa o‘qish uchun, `POST` esa serverga ma'lumot yuborish uchun xizmat qiladi, ammo parol va shaxsiy ma'lumotlarni hech qachon `GET` URL parametriga qo‘ymang va har doim [[https]] ([[tls]]) shifrlashi yoqilganini tekshiring.

Holat kodlari oilalarini eslab qoling: `2xx` muvaffaqiyat, `3xx` yo‘naltirish, `4xx` mijoz xatosi yoki ruxsat yetishmasligi (`401` — kirilmagan, `403` — ruxsat yo‘q, `404` — topilmadi), `5xx` esa server ichki xatosi. Shuningdek, foydali xavfsizlik sarlavhalari (HSTS, `X-Frame-Options`, `X-Content-Type-Options`, CSP) brauzerda qo‘shimcha qalqon vazifasini o‘taydi, keraksiz `X-Debug-*` sarlavhalari esa ortiqcha ichki ma'lumotni oshkor qilib qo‘yadi. Terminalda `head`, `grep` va `wc -l` bilan HTTP javoblari va jurnallarini tekshirish ko‘nikmasini ham egalladingiz. Keyingi darsda brauzer sizning kirganingizni qanday eslab qolishini — cookie va sessiya mexanizmini o‘rganasiz.

:::simpler
HTTP xabari — so‘rov, sarlavha, holat kodi va tanadan iborat tushunarli muloqot. Parolni hech qachon GET URL ga qo‘ymang, HTTPS ni tekshiring va sarlavhalarda ortiqcha sir qoldirmang.
:::

:::question
prompt: Server jurnalida bitta IP manzildan 1 daqiqa ichida /admin, /zaxira va /panel sahifalariga ketma-ket 403 va 404 javoblari qayd etildi. Bu eng avvalo nimadan darak beradi?
options:
  - Serverdagi barcha maxfiy fayllar avtomatik tarzda qayta shifrlanganidan
  - Foydalanuvchi brauzeri zamonaviy HTTPS protokolini qo‘llab-quvvatlamasligidan
  - O‘sha IP manzildan yashirin yoki cheklangan sahifalar qidirilayotganidan
  - Saytning bosh sahifasidagi barcha rasmlar muvaffaqiyatli yuklanganidan
answer: O‘sha IP manzildan yashirin yoki cheklangan sahifalar qidirilayotganidan
explanation: 403 va 404 javoblari rasmlar yuklangani yoki HTTPS yo‘qligini bildirmaydi va fayllar shifrlanganiga ham dalil emas. Bitta manzildan ko‘plab ma'muriy yo‘llarga ketma-ket 403/404 kelishi yashirin bo‘limlar izlanayotganining tipik belgisidir.
:::
