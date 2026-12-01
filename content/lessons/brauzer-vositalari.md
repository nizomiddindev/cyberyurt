---
id: brauzer-vositalari
title: Brauzer vositalari va sahifa kodi
pathId: veb-xavfsizlik
pathTitle: Veb xavfsizligi
pathOrder: 3
moduleId: veb-asoslari
moduleTitle: Veb qanday ishlaydi
moduleOrder: 1
lessonOrder: 3
prerequisites:
  - cookie-va-sessiya
hasTerminal: true
---

## Senariy

Maktabning bahorgi robototexnika tanlovi uchun yangi ro‘yxatga olish sahifasi ishga tushirildi. Sahifa tashqaridan oddiy ko‘rinsa ham, uning manzil yo‘lida dasturchi sinov fayllarini unutib qoldirgani ma'lum bo‘ldi:

::scene path
path: /portal/tanlov/index.html
notes:
  /: Saytning bosh ildizi (tanlov.example)
  portal: Maktab tadbirlari bo‘limi
  tanlov: Robototexnika tanlovi papkasi
  index.html: Brauzerga to‘liq yuboriladigan HTML sahifa kodi
::end

Ko‘pchilik foydalanuvchilar saytni faqat ekranda ko‘rinadigan tugma va matnlar deb o‘ylaydi. Aslida [[brauzer]] har bir sahifaning [[html]], CSS va [[javascript]] kodini sizning kompyuteringizga yuklab oladi. Bu darsda [[devtools]] nima ekanini, brauzer nimalarni ko‘ra olishini, nima uchun `robots.txt` yoki yashirin tugmalar xavfsizlik vositasi emasligini hamda sahifa kodini terminalda tekshirishni o‘rganasiz.

## Vazifa 1: DevTools nima va unda qanday bo‘limlar bor?

Har bir zamonaviy [[brauzer]] ichida [[devtools|ishlab chiquvchi vositalari]] (DevTools) oldindan o‘rnatilgan bo‘ladi. Uni odatda `F12` tugmasi yoki sahifada o‘ng tugmani bosib «Tekshirish» (Inspect) orqali ochish mumkin. Bu vosita buzish dasturi emas — dasturchilar sahifadagi xatolarni tuzatish, dizaynni sozlash va tarmoq tezligini tekshirish uchun undan har kuni foydalanishadi.

DevTools to‘rtta asosiy bo‘limdan iborat. **Elements** (Elementlar) bo‘limi sahifaning jonli [[html]] daraxtini va uslublarini ko‘rsatadi. **Network** (Tarmoq) bo‘limi sahifa ochilganda ketgan barcha [[http]] so‘rovlarni, [[holat-kodi|holat kodlarini]] va [[sarlavha|sarlavhalarni]] yozib boradi. **Console** (Konsol) [[javascript]] xatolarini ko‘rsatadi, **Application** (Ilova) esa brauzer saqlayotgan [[cookie]] va mahalliy xotira (`localStorage`) yozuvlarini chiqaradi.

Yangi o‘rganuvchilar ko‘pincha Elements bo‘limida biror matn yoki narxni o‘zgartirib, «saytni buzdim» deb o‘ylashadi. Aslida siz faqat o‘z kompyuteringiz xotirasidagi vaqtinchalik nusxani tahrirlagan bo‘lasiz — sahifani yangilashingiz bilan serverdagi asl ko‘rinish qaytadi. Himoyachi uchun muhim xulosa shuki, brauzerga yetib kelgan **har qanday** matn, izoh yoki skriptni foydalanuvchi bemalol o‘qiy va tahrirlay oladi.

::diagram tree
id: devtools-tabs
title: Brauzer DevTools bo‘limlari
description: Har bir bo‘lim sahifaning boshqa bir texnik qatlamini ko‘rsatadi.
children:
  - id: elements
    title: Elements (Elementlar)
    description: Sahifaning HTML tuzilishi, yashirin maydonlari va CSS uslublari.
  - id: network
    title: Network (Tarmoq)
    description: Barcha HTTP so‘rov va javoblar, holat kodlari va sarlavhalar.
  - id: console
    title: Console (Konsol)
    description: JavaScript xabarlari va sahifadagi skript xatolari.
  - id: application
    title: Application (Ilova)
    description: Cookie fayllari, sessionStorage va localStorage yozuvlari.
::end

:::simpler
DevTools — sahifa orqasiga qarash oynasi. U serverni o‘zgartirmaydi, faqat brauzeringizga kelgan chizma (HTML), xatlar (Network) va eslatmalarni (Cookie) yaqindan ko‘rsatib beradi.
:::

:::question
prompt: Agar siz DevTools dagi Elements bo‘limida saytdagi e'lon matnini o‘zgartirsangiz, aslida nima sodir bo‘ladi?
options:
  - Faqat sizning brauzeringizdagi nusxa o‘zgaradi, sahifa yangilansa asl holiga qaytadi
  - Sayt serveridagi e'lon matni hamma foydalanuvchilar uchun doimiy ravishda o‘zgaradi
  - Saytning ma'lumotlar bazasidagi tegishli jadval avtomatik yangilanib saqlanadi
  - Boshqa foydalanuvchilarning faol sessiyalari yopilib, qayta kirish so‘raladi
answer: Faqat sizning brauzeringizdagi nusxa o‘zgaradi, sahifa yangilansa asl holiga qaytadi
explanation: Elements bo‘limi faqat sizning kompyuteringizga yuklangan nusxani tahrirlaydi. U server fayllarini ham, bazani ham, boshqa foydalanuvchilar sessiyasini ham o‘zgartira olmaydi.
:::

## Vazifa 2: HTML manba kodidagi unutilgan izohlar

[[html]] fayllarida dasturchilar o‘zlari uchun eslatma yozishda `<!-- ... -->` ko‘rinishidagi izohlardan foydalanishadi. Brauzer bunday izohlarni ekranda chizmaydi, shuning uchun oddiy tashrif buyuruvchi ularni ko‘rmaydi. Ammo sahifa manba kodini (`Ctrl+U` yoki DevTools) ochgan har qanday odam hamma izohlarni qatorma-qator o‘qiy oladi.

Haqiqiy hayotda eng ko‘p uchraydigan dasturchi xatolaridan biri — sinov paytida qoldirilgan izohlarni o‘chirmay saytni internetga chiqarishdir. Masalan, `<!-- SINOV: zaxira sahifa /eski-panel -->` yoki `<!-- TODO: parol tekshiruvini keyin yoqamiz -->` kabi yozuvlar hujumchiga tayyor yo‘l xaritasini berib qo‘yadi. Ba'zan dasturchilar bunday yozuvni [[base64]] ko‘rinishiga o‘tkazib qo‘ysam hech kim tushunmaydi deb o‘ylashadi, lekin Base64 shifrlash emas — uni bir soniyada ochish mumkin.

Himoyalanish qoidasi qat'iy: saytni ishga tushirishdan oldin HTML va JavaScript fayllaridan barcha sinov izohlari, vaqtinchalik havolalar va ichki eslatmalar olib tashlanishi kerak. Keling, terminalda namunaviy `sahifa.html` faylini yaratib, undagi HTML izohini `grep` bilan topamiz.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "<h1>Robototexnika tanlovi</h1>" > sahifa.html
    note: sahifa sarlavhasini faylga yozdik
  - cmd: 'echo "<!-- SINOV_ESLATMA: c2lub3ZfcmVqaW0= -->" >> sahifa.html'
    note: HTML izohi qo‘shildi
  - cmd: grep "<!--" sahifa.html
    out: "<!-- SINOV_ESLATMA: c2lub3ZfcmVqaW0= -->"
    note: ekranda ko‘rinmaydigan izoh bir buyruq bilan topildi
::end

:::simpler
HTML izohi qog‘ozning orqa tomoniga qalam bilan yozilgan eslatmaga o‘xshaydi: oldidan qaraganda ko‘rinmaydi, lekin qog‘ozni ag‘dargan (manba kodini ochgan) har kim o‘qiydi.
:::

:::terminal-task
instruction: |-
  Terminalda `echo -e "<h1>Robototexnika tanlovi</h1>\n<!-- SINOV_ESLATMA: c2lub3ZfcmVqaW0= -->\n<p>Ro‘yxatdan o‘tish ochiq.</p>" > sahifa.html` buyrug‘i bilan sahifa faylini yarating, so‘ng `grep "<!--" sahifa.html` bilan HTML izohini toping.
matchCommand: ^grep\s+['"]?<!--['"]?\s+['"]?sahifa\.html['"]?(?:\s*\|.*)?$
checkFile: ~/sahifa.html
:::

## Vazifa 3: Mijoz (brauzer) va server tekshiruvi farqi

Ko‘plab formalarda brauzer o‘zi kichik tekshiruvlar bajaradi: masalan, «ism bo‘sh bo‘lmasin», «yosh 13 dan katta bo‘lsin» yoki `maxlength="20"`. Bu mijoz tomonidagi (client-side) tekshiruv deyiladi. U foydalanuvchi uchun qulay, chunki xatoni darhol ekranda ko‘rsatib, serverga ortiqcha so‘rov yuborishni kamaytiradi.

Lekin yangi dasturchilarning eng katta xatosi — faqat mijoz tomonidagi tekshiruvga ishonib qolishdir. Masalan, tugmani `disabled` qilib qo‘yish, yashirin `<input type="hidden" name="narx" value="50000">` maydoniga ishonish yoki faqat [[javascript]] ichida «admin ekanini» tekshirish umuman himoya bermaydi. Chunki foydalanuvchi DevTools da o‘sha atributni olib tashlashi yoki to‘g‘ridan-to‘g‘ri boshqa HTTP so‘rov yuborishi mumkin.

Xavfsizlikning oltin qoidasi shunday: **brauzerdan kelgan hech bir ma'lumotga ko‘r-ko‘rona ishonmang**. Mijoz tomoni faqat qulaylik uchundir; narxni hisoblash, foydalanuvchi huquqini tekshirish, maydon uzunligi va formatini nazorat qilish har doim **server** tomonida qayta tekshirilishi shart.

::compare
leftTitle: Brauzer (mijoz) tekshiruvi
rightTitle: Server tekshiruvi
rows:
  - label: Qayerda ishlaydi
    left: Foydalanuvchining o‘z qurilmasida
    right: Dasturchi nazoratidagi serverda
    diff: true
  - label: Foydalanuvchi o‘zgartira oladimi
    left: Ha, DevTools orqali oson o‘zgartiriladi
    right: Yo‘q, server kodiga tashqaridan kirib bo‘lmaydi
    diff: true
  - label: Asosiy maqsadi
    left: Tezkor qulaylik va xatoni ko‘rsatish
    right: Haqiqiy xavfsizlik va ma'lumot butunligi
    diff: true
  - label: O‘zi yolg‘iz yetarlimi
    left: Hech qachon yetarli emas
    right: Majburiy asosiy himoya qatlami
    diff: true
::end

:::simpler
Brauzer tekshiruvi — do‘kon peshtaxtasidagi «iltimos, pulini to‘lang» degan yozuv. Server tekshiruvi esa chiqishdagi kassir: aynan u to‘lov haqiqatan o‘tganini tekshiradi.
:::

:::question
prompt: Onlayn do‘kon formasida mahsulot narxi yashirin HTML maydonida (type="hidden") yuborilsa va server uni qayta tekshirmasa, qanday xavf tug‘iladi?
options:
  - Brauzer yashirin maydonli formani xato deb hisoblab, serverga yuborishni to‘sadi
  - HTTPS shifrlashi yashirin maydonlarni o‘tkazmagani uchun aloqa avtomatik uziladi
  - Mahsulot sahifasidagi barcha rasmlar va uslublar yuklanmay qoladi
  - Foydalanuvchi DevTools orqali narx qiymatini o‘zgartirib yuborishi mumkin
answer: Foydalanuvchi DevTools orqali narx qiymatini o‘zgartirib yuborishi mumkin
explanation: Yashirin HTML maydoni sahifa ochilishiga ham, rasmlarga ham, HTTPS ga ham xalaqit bermaydi. Xavf shundaki, brauzerdagi har qanday qiymatni o‘zgartirish mumkin, shuning uchun server narxni doim o‘z bazasidan olishi shart.
:::

## Vazifa 4: robots.txt va «yashirish — himoya emas» qoidasi

Deyarli har bir yirik saytning ildizida `robots.txt` nomli oddiy matnli fayl bo‘ladi (masalan, `tanlov.example/robots.txt`). Uning asl vazifasi qidiruv tizimi robotlariga qaysi sahifalarni qidiruv natijasiga kiritmaslikni (`Disallow: /ichki-hisobot`) odob bilan aytib qo‘yishdir.

Ammo yangi dasturchilar ko‘pincha katta xatoga yo‘l qo‘yishadi: maxfiy boshqaruv paneli yoki zaxira papkasini parol bilan yopish o‘rniga shunchaki `robots.txt` ga `Disallow: /hakamlar-arxiv` deb yozib qo‘yishadi. Vaholanki `robots.txt` hammaga ochiq fayl. Tekshiruvchi yoki hujumchi birinchi bo‘lib aynan shu faylni ochadi va dasturchi yashirmoqchi bo‘lgan barcha manzillar ro‘yxatini bir soniyada ko‘rib oladi.

Xavfsizlikda bu tamoyil «yashirish — himoya emas» deb ataladi. Biror sahifaning havolasini menyudan olib tashlash yoki `robots.txt` ga yozish unga kirishni to‘smaydi. Haqiqiy himoya — o‘sha sahifaga faqat kirgan va yetarli huquqqa ega foydalanuvchini qo‘yish ([[autentifikatsiya]] va [[avtorizatsiya]])dir. Keling, terminalda `robots.txt` faylini tekshirib ko‘ramiz.

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: 'echo "User-agent: *" > robots.txt'
    note: robots.txt bosh qatori yaratildi
  - cmd: 'echo "Disallow: /hakamlar-arxiv" >> robots.txt'
    note: yashirilgan arxiv yo‘li qo‘shildi
  - cmd: 'echo "Disallow: /sinov-zaxira" >> robots.txt'
    note: ikkinchi yashirilgan yo‘l qo‘shildi
  - cmd: grep "^Disallow:" robots.txt
    out: |-
      Disallow: /hakamlar-arxiv
      Disallow: /sinov-zaxira
    note: qidiruvdan yashirilgan yo‘llar darhol ro‘yxat bo‘lib chiqdi
::end

:::simpler
`robots.txt` — kutubxona eshigidagi «iltimos, 3-xonaga kirmang, u yerda kalitlar bor» degan qog‘ozga o‘xshaydi. Qulf o‘rnatmasangiz, bu yozuv faqat e'tiborni tortadi.
:::

:::terminal-task
instruction: |-
  Terminalda `echo -e "User-agent: *\nDisallow: /hakamlar-arxiv\nDisallow: /sinov-zaxira\nAllow: /" > robots.txt` buyrug‘ini bajaring, so‘ng `grep "^Disallow:" robots.txt` bilan yashirilgan yo‘llarni ajrating.
matchCommand: ^grep\s+['"]?\^Disallow:['"]?\s+['"]?robots\.txt['"]?(?:\s*\|.*)?$
checkFile: ~/robots.txt
:::

## Vazifa 5: Manba kodidagi Base64 izohni tekshirish

2-vazifada yaratgan `sahifa.html` faylida `<!-- SINOV_ESLATMA: c2lub3ZfcmVqaW0= -->` degan qator bor edi. Ko‘plab yangi dasturchilar ichki qayd, vaqtinchalik parol yoki sinov manzilini [[base64]] ga o‘tkazib qo‘ysa, odam ko‘ziga tushunarsiz ko‘rinadi va xavfsiz bo‘ladi deb o‘ylashadi. Bu keng tarqalgan xato «kodlashni shifrlash bilan adashtirish» deb ataladi.

Aslida `=` belgisi bilan tugaydigan yoki faqat lotin harflari va raqamlardan tuzilgan bunday satrni ko‘rgan har qanday tahlilchi uni darhol [[kodlash|kodlangan]] matn deb tanib oladi. Terminalda bu uch qadamda tekshiriladi: avval `grep "SINOV_ESLATMA" sahifa.html` bilan aynan kerakli izoh qatorini topasiz, keyin `cut -d ' ' -f 3` bilan uchinchi bo‘lakdagi Base64 satrini kesib olasiz, nihoyat `base64 -d` buyrug‘iga uzatib asl matnni ko‘rasiz.

Himoyalanish qoidasi mutlaqo qat'iy: hech qanday maxfiy kalit, parol, yopiq yo‘l yoki ichki token brauzerga yuboriladigan [[html]] yoki [[javascript]] fayliga na ochiq holda, na Base64 shaklida joylashtirilmasligi shart. Barcha sirlar faqat server tomonida saqlanishi kerak. Keling, `sahifa.html` ichidagi o‘sha Base64 qiymatni terminalda ochib ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep "SINOV_ESLATMA" sahifa.html | cut -d ' ' -f 3
    out: c2lub3ZfcmVqaW0=
    note: izoh ichidan uchinchi bo‘lak (Base64 satri) ajratildi
  - cmd: grep "SINOV_ESLATMA" sahifa.html | cut -d ' ' -f 3 | base64 -d
    out: sinov_rejim
    note: bir soniyada asl matn ochildi — Base64 hech qachon sirni yashira olmaydi
::end

:::simpler
Base64 matnni qulflamaydi, shunchaki boshqa alifboda yozib qo‘yadi. Uni o‘qish uchun maxfiy kalit kerak emas, `base64 -d` buyrug‘i darhol asl matnni ko‘rsatadi.
:::

:::terminal-task
instruction: Avval yaratgan `sahifa.html` faylidan `grep "SINOV_ESLATMA" sahifa.html | cut -d ' ' -f 3 | base64 -d` buyrug‘i bilan Base64 eslatmani oching.
matchCommand: (?:^|\|\s*)base64\s+-d$
checkFile: ~/sahifa.html
:::

## Vazifa 6: Brauzer xotirasi va nimani hech qachon mijoz tomonida saqlamaslik kerak?

DevTools dagi **Application** bo‘limida siz nafaqat cookie fayllarini, balki `localStorage` va `sessionStorage` deb ataladigan brauzer omborlarini ham ko‘rasiz. Saytlar bu joylarga odatda foydalanuvchining qorong‘i/yorug‘ mavzu tanlovi, qoralama matni yoki til sozlamasini saqlaydi.

Muammo shundaki, `localStorage` ichidagi barcha ma'lumotlar sahifadagi istalgan [[javascript]] kodiga to‘liq ochiq bo‘ladi — unga `HttpOnly` bayrog‘ini qo‘yib bo‘lmaydi. Agar saytga [[xss]] orqali begona skript tushib qolsa, u `localStorage` ichida turgan sessiya tokenini bir qator kod bilan o‘qib olishi mumkin. Shuningdek, JavaScript fayllarining o‘zida (mijoz kodida, frontend) bazaga ulanish paroli, pullik xizmatning maxfiy API kaliti yoki ma'muriy kirish kodini yozib qo‘yish ham juda keng tarqalgan xatodir.

Himoya qilish uchun oddiy ro‘yxatga amal qiling: brauzer kodi va `localStorage` faqat ochiq sozlamalar uchun; maxfiy kalitlar faqat serverning muhit o‘zgaruvchilarida (`.env`) turadi; sessiya identifikatori esa `HttpOnly` cookie ichida saqlanadi.

::steps
- title: 1. Maxfiy kalitlarni serverda saqlang
  body: Ma'lumotlar bazasi paroli va maxfiy API kalitlari hech qachon HTML yoki JS faylida bo‘lmasin.
- title: 2. Sinov izohlarini tozalang
  body: Saytni chiqarishdan oldin HTML izohlari va vaqtinchalik havolalarni olib tashlang.
- title: 3. Har bir tekshiruvni serverda takrorlang
  body: Narx, rol va ruxsatlarni brauzer yuborgan qiymatga emas, server bazasiga qarab tekshiring.
- title: 4. Sessiyani localStorage ga qo‘ymang
  body: Kirish tokenini JavaScript o‘qiy olmaydigan HttpOnly va Secure cookie ichida saqlang.
::end

:::simpler
Brauzer — hamma kirib ko‘ra oladigan zal. U yerga faqat ochiq plakatlarni ilish mumkin; seyf va kalitlar har doim qulflangan orqa xonada (serverda) turishi kerak.
:::

:::question
prompt: Quyidagilardan qaysi birini brauzerga yuboriladigan JavaScript faylida yoki localStorage da saqlash xavfsiz hisoblanadi?
options:
  - Ma'lumotlar bazasiga ulanish uchun bosh parolni
  - Foydalanuvchining qorong‘i yoki yorug‘ mavzu tanlovini
  - Serverning pullik to‘lov xizmati uchun maxfiy API kalitini
  - Boshqa foydalanuvchilarning shaxsiy pochta va telefon raqamlarini
answer: Foydalanuvchining qorong‘i yoki yorug‘ mavzu tanlovini
explanation: Baza paroli, maxfiy API kaliti va begonalarning shaxsiy ma'lumotlari hech qachon brauzer kodida saqlanmasligi kerak, chunki har kim DevTools orqali ularni o‘qiy oladi. Mavzu tanlovi esa maxfiy bo‘lmagan oddiy interfeys sozlamasidir.
:::

## Vazifa 7: Kichik ish: Tanlov sahifasidagi uchta topilma

Robototexnika tanlovi saytini (`tanlov.example`) ishga tushirishdan oldin sinovdan o‘tkazyapsiz. Siz DevTools va terminal yordamida uchta narsani topdingiz:
1. `index.html` ichida `<!-- TEST: natijalar /hakam-2026 sahifasida -->` izohi qolib ketgan.
2. Ro‘yxatdan o‘tish formasida `<input type="hidden" name="ball" value="0">` maydoni bor va server shu qiymatni bazaga to‘g‘ridan-to‘g‘ri yozib qo‘yadi.
3. `robots.txt` faylida `Disallow: /hakam-2026` yozilgan, ammo `/hakam-2026` sahifasida hech qanday parol yoki kirish tekshiruvi yo‘q.

Keling, uchala topilmani tahlil qilamiz. Birinchidan, HTML izohi ham, `robots.txt` ham ichki sahifa manzilini ochiq oshkor qilib qo‘ygan. Ikkinchidan, `/hakam-2026` da server tomonida kirish ruxsati yo‘qligi sababli havolani bilgan har qanday odam hakamlar sahifasini ocha oladi. Uchinchidan, `ball` maydoni brauzerdan yuborilayotgani uchun foydalanuvchi DevTools da `0` ni `100` ga o‘zgartirib, o‘ziga soxta ball yozib qo‘yishi mumkin.

Himoyachi sifatida siz dasturchiga aniq uchta tuzatish tavsiya qilasiz: `/hakam-2026` sahifasiga qat'iy server autentifikatsiyasi va hakam roli tekshiruvini qo‘yish, `ball` qiymatini formadan butunlay olib tashlab faqat server tomonida belgilash va HTML dan barcha sinov izohlarini tozalash.

::diagram flow
- "Topilma 1: HTML izohi va robots.txt /hakam-2026 manzilini oshkor qildi"
- "Topilma 2: /hakam-2026 sahifasida server ruxsat tekshiruvi yo‘q"
- "Topilma 3: Yashirin ball maydoni DevTools orqali o‘zgartirilishi mumkin"
- "Yechim: Serverda rol tekshiruvi + ballni serverda hisoblash + izohni o‘chirish"
::end

:::simpler
Saytni himoyalash uchun eshik manzilini yashirish emas, eshikka qulf qo‘yish kerak; ballni esa o‘quvchining o‘z qog‘ozidan emas, hakamning daftaridan olish shart.
:::

:::question
prompt: Yuqoridagi kichik ishda `/hakam-2026` sahifasini haqiqatan himoyalash uchun eng muhim chora qaysi?
options:
  - Faqat `robots.txt` faylidan `/hakam-2026` qatorini o‘chirib qo‘yish
  - Sahifa manzilini `/hakam-999` ga o‘zgartirib, uni hech kimga aytmaslik
  - Serverda foydalanuvchi hakam ekanini tekshiruvchi kirish va rol nazoratini qo‘yish
  - Sahifa ichidagi HTML matnini Base64 ko‘rinishiga o‘tkazib joylashtirish
answer: Serverda foydalanuvchi hakam ekanini tekshiruvchi kirish va rol nazoratini qo‘yish
explanation: robots.txt ni o‘chirish, nomini o‘zgartirish yoki matnni Base64 ga o‘tkazish haqiqiy himoya bermaydi («yashirish — himoya emas»). Faqat server tomonidagi kirish va rol tekshiruvi begona tashriflarni to‘sadi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Bu darsda siz [[devtools]] orqali brauzer nimalarni ko‘ra olishini va nima uchun mijoz tomoni (frontend) hech qachon ishonchli xavfsizlik qal'asi bo‘la olmasligini bilib oldingiz. Sahifaning [[html]] kodi, ko‘rinmaydigan `<!-- ... -->` izohlari, `<input type="hidden">` maydonlari, [[javascript]] fayllari, `robots.txt` va `localStorage` — bularning hammasi foydalanuvchining o‘z kompyuterida va ko‘z o‘ngida turadi.

Esda tuting: [[base64]] kodlash maxfiylik bermaydi, `robots.txt` esa ruxsatsiz kirishni to‘sadigan qulf emas, Elements bo‘limida qilingan o‘zgarish esa faqat mahalliy nusxaga ta'sir qiladi. Shuning uchun barcha muhim tekshiruvlar (mahsulot narxi, o‘quvchi bali, foydalanuvchi huquqi, maxfiy API kalitlari) faqat serverda bajarilishi va saqlanishi shart. Sessiya kalitlarini `localStorage` da emas, `HttpOnly` cookie ichida tutish kerak. Keyingi modulda biz veb-ilovalardagi eng mashhur ikki xato sinfi — kiritish tekshiruvi (SQL inyeksiya) hamda XSS va ruxsat nazorati zaifliklarini himoya nuqtayi nazaridan o‘rganamiz.

:::simpler
Brauzerga yuborilgan hamma narsa ochiq kitobdir. Yashirishga emas, server tomonidagi qat'iy tekshiruvga tayaning.
:::

:::question
prompt: Nima uchun dasturchilar foydalanuvchi kiritgan ma'lumotni brauzerda tekshirgan bo‘lsalar ham, serverda uni qayta tekshirishlari shart?
options:
  - Brauzer tekshiruvini DevTools yoki maxsus HTTP so‘rov bilan chetlab o‘tish mumkin
  - Brauzer tekshiruvi faqat inglizcha harflarni taniydi, boshqa tillarda ishlamaydi
  - Server brauzerdan yuborilgan POST so‘rovlarining tanasini o‘qiy olmaydi
  - Brauzerdagi tekshiruv har safar ishga tushganda tarmoq tezligini nolga tushiradi
answer: Brauzer tekshiruvini DevTools yoki maxsus HTTP so‘rov bilan chetlab o‘tish mumkin
explanation: Brauzer har qanday tilni tekshira oladi, server esa POST so‘rovlarini bemalol o‘qiydi. Asosiy sabab shundaki, mijoz tomoni foydalanuvchi nazoratida bo‘lgani uchun uni chetlab o‘tish oson; haqiqiy himoya faqat serverda bo‘ladi.
:::
