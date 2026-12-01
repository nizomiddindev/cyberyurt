---
id: xat-sarlavhalari
title: Xat sarlavhalarini o‘qish
pathId: kiber-izquvar
pathTitle: Kiber izquvar
pathOrder: 6
moduleId: dalillar
moduleTitle: Dalillarni o‘qish
moduleOrder: 1
lessonOrder: 2
prerequisites:
  - fishingni-tanish
  - insidentga-javob
hasTerminal: true
---

## Senariy

Dushanba kuni ertalab maktabning pochta shlyuzi (mail gateway) bir soat ichida o‘nlab shubhali xatlarni to‘xtatib qoldi. Xatlar go‘yo rasmiy «Yulduz Bank» manzilidan kelgandek ko‘rinar edi, ammo texnik tekshiruv boshqa narsani ko‘rsatdi:

::scene monitor
title: Maktab pochta shlyuzi
time: "08:30"
metric: Soxta From sarlavhali xatlar (1 soatda)
from: 1
to: 48
alert: "Ogohlantirish: 48 ta xatda SPF=fail va DKIM=fail aniqlandi"
action: Tahlilchi xat sarlavhasidagi Received va DMARC qatorlarini tekshirdi
result: Soxta pochta serveri (203.0.113.9) aniqlandi va bloklandi.
::end

Oddiy foydalanuvchi elektron xatda faqat «Kimdan» (`From`) va mavzuni ko‘radi. Biroq firibgar `From` qatoriga istalgan rasmiy nomni yozib qo‘yishi mumkin. Kiber izquvar esa xatning «orqa tomoni»ni — ya'ni [[xat-sarlavhasi|xat sarlavhasini]] ochib, uning aslida qaysi serverdan kelganini aniq o‘qiydi. Bu darsda `Received`, `From`, `Reply-To` va [[spf]]/[[dkim]]/[[dmarc]] natijalarini tahlil qilishni o‘rganasiz.

## Vazifa 1: Xat sarlavhasi nima va From qatori nega aldaydi?

Har bir elektron xat ikki qismdan iborat: siz ko‘radigan asosiy matn (body) va ko‘zdan yashirilgan texnik [[xat-sarlavhasi]] (header). Sarlavhada xat qaysi pochta serverlaridan o‘tgani, qaysi soatda yetib kelgani, asl jo‘natuvchi IP manzili va xavfsizlik tekshiruvlari natijalari yoziladi. Pochta dasturida «Asl nusxani ko‘rish» (Show original / View source) tugmasini bossangiz, aynan shu matn ochiladi.

Nima uchun oddiy `From` qatoriga ko‘r-ko‘rona ishonib bo‘lmaydi? Chunki elektron pochta protokoli (SMTP) yaratilgan paytda xavfsizlik qat'iy tekshirilmagan. Hujumchi xuddi qog‘oz konvertning «Kimdan» joyiga «Bank direktori» deb qo‘lda yozib yuborgandek, elektron xatning `From` qatoriga ham `info@yulduz.example` deb yozib yuborishi mumkin. Bu hiyla [[manzil-soxtalashtirish]] (Email Spoofing) deb ataladi.

Yangi boshlovchilar ko‘p qiladigan xato — xatning yuqorisida rasmiy domen ko‘rinsa, «demak bu 100 foiz o‘sha bankdan kelgan» deb ishonishdir. Izquvar esa `From` qatorini faqat tekshirilmagan da'vo deb qaraydi va uni texnik dalillar (`Received`, `Return-Path`, `SPF`, `DKIM`, `DMARC`) bilan tekshirib chiqadi. Pochta qutingizda har qanday shubhali xat kelganda uni ochishdan oldin asl sarlavhasini ko‘rish odatini shakllantiring — bu sizga xat ortidagi haqiqiy manbani ko‘rsatadi.

::compare
leftTitle: Oddiy foydalanuvchi ko‘radigan qism
rightTitle: Izquvar tekshiradigan sarlavha
rows:
  - label: Kimdan (From)
    left: Yulduz Bank <info@yulduz.example>
    right: Qalbakilashtirilishi mumkin bo‘lgan da'vo
    diff: true
  - label: Qayerdan keldi (Received)
    left: Odatda yashirilgan
    right: Haqiqiy server IP manzili (203.0.113.9)
    diff: true
  - label: Javob manzili (Reply-To)
    left: Javob yozguncha sezilmaydi
    right: Boshqa begona domen (tez@boshqa.example)
    diff: true
  - label: Haqiqiylik tekshiruvi
    left: Ko‘rinmaydi
    right: SPF, DKIM va DMARC natijalari aniq yozilgan
    diff: true
::end

:::simpler
Xat sarlavhasi — bu qog‘oz konvertdagi pochta muhrlariga o‘xshaydi. Konvertga istalgan odam «Bankdan» deb yozishi mumkin, lekin pochta bo‘limi bosgan muhr xat aslida qayerdan jo‘natilganini ochib beradi.
:::

:::question
prompt: Elektron xatning «From» (Kimdan) qatorida rasmiy bank manzili yozilgan bo‘lsa, nega bu o‘z-o‘zidan xat haqiqiy ekanini isbotlamaydi?
options:
  - Chunki From qatorini hujumchi manzil soxtalashtirish (spoofing) orqali qalbakilashtirishi mumkin
  - Chunki banklar hech qachon From qatorini to‘ldirmaydi
  - Chunki From qatori faqat xatning hajmini ko‘rsatadi
  - Chunki brauzer barcha From qatorlarini tasodifiy almashtirib qo‘yadi
answer: Chunki From qatorini hujumchi manzil soxtalashtirish (spoofing) orqali qalbakilashtirishi mumkin
explanation: Banklar From qatorini to‘ldiradi va brauzer uni o‘zgartirmaydi, lekin elektron pochta standartida From maydonini istalgan matn bilan to‘ldirish mumkin. Haqiqiylikni tasdiqlash uchun Received, SPF, DKIM va DMARC natijalarini tekshirish shart.
:::

## Vazifa 2: From, Reply-To va Return-Path farqini tahlil qilish

Sarlavhada manzil bilan bog‘liq uchta asosiy qator uchraydi va ularning har biri alohida vazifa bajaradi:
- **`From`** — foydalanuvchi ekranida ko‘rinadigan jo‘natuvchi nomi va manzili.
- **`Reply-To`** — siz «Javob berish» tugmasini bosganingizda xatingiz aslida qayerga ketishini belgilaydi. Firibgarlar ko‘pincha `From` qatoriga rasmiy tashkilotni yozib, `Reply-To` qatoriga o‘zlarining begona manzilini (`tez@boshqa.example`) qo‘yib qo‘yishadi!
- **`Return-Path`** — agar xat yetib bormasa, pochta serveri xato xabarini qaytaradigan texnik manzil (konvert jo‘natuvchisi).

Masalan, agar `From: info@yulduz.example` bo‘lsa-yu, `Reply-To: tez@boshqa.example` ko‘rsatilgan bo‘lsa, siz javob yozganingizda xatingiz bankka emas, firibgarning shaxsiy qutisiga tushadi.

Keling, terminalda sinov xat sarlavhasi (`xat.eml`) yaratib, `From` va `Reply-To` qatorlarini `grep` bilan ajratib olamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: 'echo "Received: from 203.0.113.9" > xat.eml'
    note: server yo‘li qatori yozildi
  - cmd: 'echo "Authentication-Results: spf=fail dkim=fail" >> xat.eml'
    note: tekshiruv natijasi qo‘shildi
  - cmd: 'echo "From: info@yulduz.example" >> xat.eml'
    note: ko‘rinadigan From qatori qo‘shildi
  - cmd: 'echo "Reply-To: tez@boshqa.example" >> xat.eml'
    note: yashirin Reply-To qatori qo‘shildi
  - cmd: 'grep -i "From:|Reply-To:" xat.eml'
    out: |-
      From: info@yulduz.example
      Reply-To: tez@boshqa.example
    note: ikki domen bir-biriga mos emas!
::end

Boshlovchilar qiladigan xato — `From` va `Reply-To` har doim bir xil bo‘lishi shart deb o‘ylashdir. Ba'zan haqiqiy yangilik xatlarida ham ular farq qilishi mumkin, lekin ikkalasi ham bir xil tashkilotning rasmiy domeniga tegishli bo‘ladi. Bank nomidan kelib, mutlaqo begona domenga `Reply-To` qo‘yilishi esa kuchli [[fishing]] belgisidir. Shuningdek, agar `Return-Path` qatori ham mutlaqo boshqa tashqi serverni ko‘rsatsa, bu xat rasmiy bank tizimidan chiqmaganini tasdiqlaydi.

:::simpler
`From` — tashrif qog‘ozidagi chiroyli ism, `Reply-To` esa siz javob xat yuboradigan asl quti. Agar xat «bankdan» kelib, javobingiz «boshqa.example» qutisiga ketayotgan bo‘lsa, bu tuzoq.
:::

:::terminal-task
instruction: 'Terminalda `echo "Received: from 203.0.113.9" > xat.eml`, `echo "Authentication-Results: spf=fail dkim=fail" >> xat.eml`, `echo "From: info@yulduz.example" >> xat.eml` va `echo "Reply-To: tez@boshqa.example" >> xat.eml` buyruqlarini bajaring, so‘ng `grep -i "From:|Reply-To:" xat.eml` bilan ikkala qatorni chiqaring.'
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?From:\|Reply-To:['"]?\s+xat\.eml$
checkFile: ~/xat.eml
:::

## Vazifa 3: Received zanjirini pastdan tepaga o‘qish

Elektron xat sizning qutingizga yetib kelguncha bir nechta pochta serverlari (o‘tish nuqtalari) orqali o‘tadi. Xatni qabul qilgan har bir server sarlavhaning **eng tepasiga** o‘zining `Received:` qatorini qo‘shib boradi.

Shuning uchun izquvarlarning oltin qoidasi bor: **`Received` qatorlari har doim PASTDAN TEPAGA qarab o‘qiladi!**
- **Eng pastki `Received`** — xatni eng birinchi bo‘lib qabul qilgan (jo‘natuvchiga eng yaqin) server.
- **Eng yuqorigi `Received`** — xatni oxirgi bo‘lib qabul qilgan (sizning pochta serveringiz).

Nima uchun bu muhim? Hujumchi xatni yuborishdan oldin uning eng pastiga o‘zi soxta `Received` qatori yozib qo‘yishi ham mumkin, ammo sizning pochta serveringiz qo‘shgan eng yuqorigi `Received` qatorini u soxtalashtira olmaydi! Sizning serveringiz o‘ziga aynan qaysi IP manzil ulanganini aniq yozib qo‘yadi.

Keling, terminalda `xat.eml` faylidan `Received:` qatorini ajratib, jo‘natuvchi IP manzilini topamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: 'grep -i "Received:" xat.eml'
    out: "Received: from 203.0.113.9"
    note: xatni yuborgan serverning haqiqiy IP manzili ko‘rindi
::end

Ko‘pchilik boshlovchilar odatdagidek tepadan pastga o‘qib, eng yuqoridagi o‘z pochta serverini hujumchi serveri deb adashtirib qo‘yishadi. Har doim pastdan tepaga qarab xatning safarini kuzating va sizning serveringiz qaysi tashqi IP dan xat olganiga qarang.

::diagram flow
- Jo‘natuvchi server (203.0.113.9) — eng pastki Received
- Oraliq pochta serveri (relay.example) — o‘rta Received
- Sizning pochta serveringiz (mx.maktab.example) — eng yuqorigi Received
- Xat qutingiz (Inbox)
::end

:::simpler
`Received` qatorlari ustma-ust taxlangan daftar varaqlariga o‘xshaydi: har bir pochta bo‘limi o‘z muhrini eng tepaga qo‘yadi. Xat qayerdan boshlanganini bilish uchun pastdan tepaga qarab o‘qish kerak.
:::

:::terminal-task
instruction: Terminalda `grep -i "Received:" xat.eml` buyrug‘ini bajarib, xat qaysi IP manzildan kelganini toping.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?[Rr]eceived:?['"]?\s+xat\.eml$
checkFile: ~/xat.eml
:::

## Vazifa 4: SPF va DKIM — pochta haqiqiyligini tekshiruvchi ikki qalqon

[[manzil-soxtalashtirish]] muammosini hal qilish uchun uchta zamonaviy standart ishlab chiqilgan: [[spf]], [[dkim]] va [[dmarc]]. Avval birinchi ikkitasini tushunib olaylik.

**[[spf]] (Sender Policy Framework)** — bu domen egasining DNS da e'lon qilgan ruxsatnoma ro‘yxati. Masalan, `yulduz.example` domeni o‘z DNS yozuvida «Mening nomimdan faqat `198.51.100.10` serveri xat yubora oladi» deb ko‘rsatadi. Agar xat `203.0.113.9` serveridan kelsa, qabul qiluvchi server bu ro‘yxatni tekshiradi va sarlavhaga `spf=fail` deb yozadi.

**[[dkim]] (DomainKeys Identified Mail)** — bu raqamli imzo. Jo‘natuvchi rasmiy server xatni yuborishdan oldin uni maxfiy kalit bilan raqamli imzolaydi. Qabul qiluvchi server domenning ochiq kaliti orqali shu imzoni tekshiradi. Agar xat yo‘lda biror harfga o‘zgartirilgan bo‘lsa yoki imzo soxta bo‘lsa, natija `dkim=fail` chiqadi. Imzo to‘g‘ri bo‘lsa, `dkim=pass` bo‘ladi.

Yangi boshlovchilar ko‘p qiladigan xato — «SPF=pass chiqdi, demak xat 100 foiz xavfsiz» deb o‘ylashdir. Ehtiyot bo‘ling! Agar firibgar o‘zining `yulduz-soxta.example` domenini sotib olib, unga to‘g‘ri SPF va DKIM sozlasa, tekshiruv `pass` chiqadi! Shuning uchun `pass` natijasini ko‘rganda ham **qaysi domen** uchun `pass` bo‘lganini (`d=yulduz.example`mi yoki `d=yulduz-soxta.example`mi) albatta tekshiring.

::diagram tree
id: mail-auth
title: Uchta pochta tekshiruv mexanizmi
description: Har birining o‘z vazifasi bor va ular birgalikda eng kuchli himoyani beradi.
children:
  - id: spf-node
    title: SPF (Ruxsat etilgan serverlar)
    description: Xatni yuborgan IP manzil shu domen nomidan xat yuborishga haqlimi?
  - id: dkim-node
    title: DKIM (Raqamli imzo)
    description: Xat haqiqatan ham shu server tomonidan imzolanganmi va yo‘lda o‘zgarmaganmi?
  - id: dmarc-node
    title: DMARC (Qoida va moslik)
    description: SPF/DKIM dagi domen ko‘rinadigan From domeniga mosmi va xato bo‘lsa xat bilan nima qilinsin?
::end

:::simpler
SPF — kuryer kompaniyaning rasmiy ro‘yxatida bormi-yo‘qligini tekshiradi. DKIM — konvertdagi mum muhr buzilmaganini tekshiradi.
:::

:::question
prompt: Xat sarlavhasida `spf=fail` natijasi chiqishi texnik jihatdan nimani anglatadi?
options:
  - Xat ichidagi matn juda uzun ekanini
  - Xatni yuborgan pochta serverining IP manzili o‘sha domenning ruxsat etilgan serverlar ro‘yxatida yo‘qligini
  - Qabul qiluvchining pochta qutisi to‘lib qolganini
  - Xatda rasm ilovasi yo‘qligini
answer: Xatni yuborgan pochta serverining IP manzili o‘sha domenning ruxsat etilgan serverlar ro‘yxatida yo‘qligini
explanation: SPF matn uzunligi, quti hajmi yoki rasm borligini tekshirmaydi. U faqat jo‘natuvchi server IP manzili domen egasi DNS da ko‘rsatgan ruxsatnoma ro‘yxatiga kirishi yoki kirmasligini tekshiradi.
:::

## Vazifa 5: DMARC va Authentication-Results qatorini o‘qish

Endi uchinchi qalqon — [[dmarc]] (Domain-based Message Authentication, Reporting, and Conformance) qanday ishlashini ko‘raylik. SPF va DKIM tekshiruv natijasini beradi, ammo ularning o‘zi «tekshiruv muvaffaqiyatsiz tugasa xatni nima qilaylik?» degan savolga javob bermaydi. Buni aynan DMARC hal qiladi.

DMARC ikki muhim ishni bajaradi. Birinchidan, u **moslikni (alignment)** tekshiradi: SPF yoki DKIM dan o‘tgan domen foydalanuvchi ko‘rayotgan `From:` domeniga mos kelishi kerak. Ikkinchidan, DMARC domen egasining qabul qiluvchi serverga bergan uchta siyosatidan birini belgilaydi:
- **`p=none`** — xatni o‘tkazib yubor, lekin menga hisobot yubor (faqat kuzatish).
- **`p=quarantine`** — shubhali xatni Spam (karantin) papkasiga tashla.
- **`p=reject`** — soxta xatni umuman qabul qilma, darhol rad et (eng kuchli himoya).

Bu uchala tekshiruvning yakuniy natijasi sarlavhadagi `Authentication-Results:` qatorida jamlanadi. Keling, terminalda `xat.eml` dagi `spf=` tekshiruv natijasini ajratib olamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep -i "spf=" xat.eml
    out: "Authentication-Results: spf=fail dkim=fail"
    note: ham SPF, ham DKIM muvaffaqiyatsiz — bu aniq soxta xat!
::end

Boshlovchilar ko‘p qiladigan xato — `p=none` siyosati bor domenni «butunlay himoyalangan» deb hisoblashdir. `p=none` faqat kuzatish rejimidir; soxta xatlarni haqiqatan to‘sish uchun tashkilotlar `p=quarantine` yoki `p=reject` qo‘yishadi. Izquvar `Authentication-Results` qatorida `fail` ko‘rishi bilan xatni darhol shubhali deb belgilaydi.

:::simpler
DMARC — bu darvozabonga berilgan buyruq: «Agar kuryer ro‘yxatda yo‘q (SPF fail) va muhri soxta (DKIM fail) bo‘lsa, xatni qabul qilma — orqaga qaytar (`reject`) yoki spam qutisiga tashla (`quarantine`).»
:::

:::terminal-task
instruction: Terminalda `grep -i "spf=" xat.eml` buyrug‘ini bajarib, xatning autentifikatsiya natijasini tekshiring.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?spf=['"]?\s+xat\.eml$
checkFile: ~/xat.eml
:::

## Vazifa 6: Ko‘rinadigan nom va o‘xshash domen (Lookalike) aldovi

Ba'zan `Authentication-Results` qatorida `spf=pass dkim=pass dmarc=pass` deb yozilgan bo‘ladi, lekin xat baribir [[fishing]] bo‘lib chiqadi! Qanday qilib?

Hujumchilar bunga ikki xil yo‘l bilan erishishadi. Birinchi yo‘l — **Ko‘rinadigan nom (Display Name) aldovi**: hujumchi bepul pochta qutisi ochadi, lekin uning ism qismiga «Maktab Direktori» deb yozib qo‘yadi:
`From: "Maktab Direktori" <dost123@tezkor-pochta.example>`
Telefon ekranida ko‘pincha faqat `"Maktab Direktori"` ko‘rinadi, burchak qavslar ichidagi manzil yashirinib qoladi. `tezkor-pochta.example` haqiqiy pochta xizmati bo‘lgani uchun SPF ham, DKIM ham `pass` chiqadi!

Ikkinchi yo‘l — **o‘xshash domen (lookalike domain)**: hujumchi `yulduz.example` o‘rniga `yu1duz.example` yoki `yulduz-xavfsizlik.example` domenini ro‘yxatdan o‘tkazadi va o‘z domeniga to‘liq SPF, DKIM va DMARC sozlab qo‘yadi. Texnik tekshiruvlar «ha, bu xat rostdan ham `yu1duz.example` dan kelgan» deb `pass` beradi, lekin u haqiqiy bank domeni emas!

Shuningdek, ba'zi firibgarlar xalqaro alifbodagi o‘xshash harflardan (masalan, lotin `o` o‘rniga boshqa alifbodagi o‘xshash harf) ham foydalanishadi; zamonaviy pochta tizimlari bunday domenlarni `xn--...` ko‘rinishida ochib ko‘rsatadi. Shuning uchun kiber izquvar har doim ikki qatlamli tekshiruv o‘tkazadi: avval burchak qavslar (`<...>`) ichidagi domen **harfma-harf** to‘g‘riligini tekshiradi, keyin esa SPF, DKIM va DMARC natijasini ko‘radi.

::compare
leftTitle: Manzil soxtalashtirish (Spoofing)
rightTitle: O‘xshash domen (Lookalike)
rows:
  - label: From manzili
    left: info@yulduz.example (haqiqiy domen o‘g‘irlangan)
    right: info@yu1duz.example («l» o‘rnida «1» raqami)
    diff: true
  - label: SPF / DKIM / DMARC
    left: Odatda fail chiqadi
    right: Pass chiqishi mumkin (firibgarning o‘z domeni!)
    diff: true
  - label: Qanday aniqlanadi
    left: Authentication-Results tekshiruvi bilan
    right: Domenni harfma-harf rasmiy manzil bilan solishtirish orqali
    diff: true
::end

:::simpler
SPF va DKIM faqat «xat haqiqatan ham konvertda yozilgan manzildan chiqdi» deb tasdiqlaydi. Agar konvertdagi manzilning o‘zi bitta harfga almashtirilgan bo‘lsa (`yu1duz.example`), uni sizning hushyor ko‘zingiz fosh etadi.
:::

:::question
prompt: 'From: "Yulduz Bank" <info@yu1duz.example> xatida spf=pass va dkim=pass chiqsa, bu xatga ishonish mumkinmi?'
options:
  - Ha, chunki SPF va DKIM pass chiqqan har qanday xat mutlaqo xavfsiz
  - Yo‘q, chunki firibgar o‘xshash `yu1duz.example` domenini sotib olib, o‘z domeniga SPF va DKIM sozlab qo‘ygan
  - Ha, chunki ko‘rinadigan nomda «Yulduz Bank» deb to‘g‘ri yozilgan
  - Yo‘q, chunki haqiqiy xatlarda SPF har doim fail chiqishi kerak
answer: Yo‘q, chunki firibgar o‘xshash `yu1duz.example` domenini sotib olib, o‘z domeniga SPF va DKIM sozlab qo‘ygan
explanation: SPF va DKIM faqat ko‘rsatilgan domen (`yu1duz.example`) haqiqiy jo‘natuvchi ekanini tasdiqlaydi, lekin bu domen bankning rasmiy domeni (`yulduz.example`) emas. Ko‘rinadigan nomni esa istalgan odam yozishi mumkin.
:::

## Vazifa 7: Kichik ish — «Stipendiya qarori» xatini fosh etish

Maktab kotibiyatiga shubhali elektron xat keldi va izquvar sifatida uning sarlavhasini tahlil qilish sizga topshirildi. Xatning asosiy matnida maktab o‘quvchilarining pasport nusxalari va ism-familiyalarini javob xati bilan bugun soat 17:00 gacha yuborish so‘ralgan. Xodim bu xat rasmiy ekaniga shubha qilib, javob yozishdan oldin uning asl sarlavhasini sizga topshirdi:

```text
Received: from mail.tashqi-server.example (203.0.113.45) by mx.maktab.example
Authentication-Results: mx.maktab.example; spf=fail; dkim=none; dmarc=fail (p=reject)
Return-Path: <bounce@tashqi-server.example>
From: "Ta'lim Granti" <grant@talim-rasmiy.example>
Reply-To: <hujjat.yigish@bepul-pochta.example>
Subject: Shoshilinch: 500 dollar stipendiya uchun hujjat yuboring!
```

Keling, barcha dalillarni bir joyga jamlaymiz:
1. **`From` vs `Return-Path` va `Reply-To`**: Xat o‘zini `talim-rasmiy.example` deb ko‘rsatmoqda, lekin `Return-Path` (`tashqi-server.example`) ham, `Reply-To` (`bepul-pochta.example`) ham mutlaqo boshqa domenlar! Agar xodim «Javob berish» tugmasini bosib o‘quvchilar hujjatini jo‘natsa, xat rasmiy tashkilotga emas, firibgarning bepul pochta qutisiga ketadi.
2. **`Received`**: Xat `talim-rasmiy.example` serveridan emas, `203.0.113.45` IP manzilli begona serverdan kelgan. Bu haqiqiy jo‘natuvchi serverning texnik izidir.
3. **`Authentication-Results`**: `spf=fail` (IP manzil ruxsat etilmagan), `dkim=none` (raqamli imzo umuman yo‘q), `dmarc=fail` va domen egasining siyosati `p=reject` (qabul qilinmasin).
4. **Mantiqiy dalil**: Mavzuda shoshirish va kutilmagan pul va'dasi bor — bu [[ijtimoiy-muhandislik]] belgisidir. Shuning uchun xat rad etiladi, `203.0.113.45` manzili bloklanadi va barcha xodimlar ogohlantiriladi. Bunday holatda sarlavhani saqlab qolish keyingi hujumlarni oldindan to‘sishga yordam beradi.

::steps
- title: 1. From va Reply-To ni solishtirdik
  body: "Uch xil domen chiqdi: talim-rasmiy.example, tashqi-server.example va bepul-pochta.example."
- title: 2. Received IP ni topdik
  body: Haqiqiy jo‘natuvchi server — 203.0.113.45 (tashqi-server.example).
- title: 3. SPF/DKIM/DMARC ni o‘qidik
  body: SPF fail, DKIM yo‘q, DMARC fail (p=reject).
- title: 4. Yakuniy qaror
  body: Bu 100 foiz soxtalashtirilgan fishing xati — foydalanuvchilarga yetkazmasdan rad etiladi va IP bloklanadi.
::end

:::simpler
Bu xatda hamma texnik signallar qizil yonib turibdi: xat boshqa serverdan kelgan, raqamli imzosi yo‘q, javob esa begona pochta qutisiga yo‘naltirilgan.
:::

:::question
prompt: Yuqoridagi kichik ishda maktab xodimi ushbu xatga «Javob berish» tugmasini bosib o‘quvchilar ro‘yxatini yuborsa, xat qaysi manzilga ketadi?
options:
  - grant@talim-rasmiy.example manziliga
  - hujjat.yigish@bepul-pochta.example manziliga (Reply-To qatorida ko‘rsatilgan begona pochtaga)
  - mx.maktab.example serverining o‘ziga
  - Hech qayerga ketmaydi, chunki DKIM yo‘q
answer: hujjat.yigish@bepul-pochta.example manziliga (Reply-To qatorida ko‘rsatilgan begona pochtaga)
explanation: Pochta dasturlari javob yuborishda From o‘rniga Reply-To manzilini ishlatadi. Firibgar aynan shuning uchun Reply-To qatoriga o‘zining bepul-pochta.example manzilini yozib qo‘ygan.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz elektron xatning faqat tashqi ko‘rinishiga emas, uning texnik pasportiga — [[xat-sarlavhasi|xat sarlavhasiga]] qarab haqiqatni aniqlay olasiz. Bu ko‘nikma ham shaxsiy pochtangizni himoya qilishda, ham kelajakda SOC tahlilchisi sifatida fishing xatlarini tekshirishda eng ko‘p kerak bo‘ladigan vositadir.

Eslab qolish kerak bo‘lgan asosiy qoidalar:
- **`From` qatori soxtalashtirilishi mumkin**: uni har doim `Reply-To`, `Return-Path` va rasmiy domen yozilishi bilan solishtiring.
- **`Received` zanjirini pastdan tepaga o‘qing**: eng yuqoridagi qatorni sizning pochta serveringiz yozadi va u haqiqiy tashqi ulanish IP manzilini aniq ko‘rsatadi.
- **[[spf]]** — jo‘natuvchi server IP manzili DNS ro‘yxatida ruxsat etilganmi; **[[dkim]]** — raqamli imzo to‘g‘ri va xat yo‘lda o‘zgarmaganmi; **[[dmarc]]** — domenlar mosmi va xato bo‘lsa xat bilan nima qilinadi (`none`, `quarantine`, `reject`).
- **O‘xshash domenlarni unutmang**: `pass` natijasi chiqqanda ham burchak qavslar ichidagi domenni harfma-harf tekshiring (`yu1duz.example` vs `yulduz.example`).
- **Terminalda tezkor tahlil**: `grep -i` yordamida uzun sarlavhadan kerakli `Received:`, `From:`, `Reply-To:` va `Authentication-Results:` qatorlarini bir soniyada ajratib oling va dalil sifatida saqlang.

::diagram flow
- Xat sarlavhasini oching -> From va Reply-To ni solishtiring
- Received zanjirini pastdan tepaga o‘qing
- Authentication-Results da SPF, DKIM va DMARC natijasini ko‘ring
- Domenni harfma-harf tekshirib yakuniy qaror chiqaring
::end

:::simpler
Xat sarlavhasini o‘qish — xatning pasportini tekshirishdir. `Received` qayerdan kelganini, `Reply-To` javob qayerga ketishini, `SPF/DKIM/DMARC` esa haqiqiyligini ko‘rsatadi.
:::

:::question
prompt: Elektron xat sarlavhasini tekshirayotganda quyidagi qoidalardan qaysi biri to‘g‘ri?
options:
  - Received qatorlari har doim pastdan tepaga qarab o‘qiladi, DMARC esa SPF/DKIM muvaffaqiyatsiz bo‘lganda xat bilan nima qilishni belgilaydi
  - Received qatorlari faqat xatdagi rasmlar sonini ko‘rsatadi
  - Reply-To qatori har doim From qatori bilan bir xil bo‘lishi texnik jihatdan majburiy
  - DMARC p=none siyosati barcha soxta xatlarni avtomatik o‘chirib tashlaydi
answer: Received qatorlari har doim pastdan tepaga qarab o‘qiladi, DMARC esa SPF/DKIM muvaffaqiyatsiz bo‘lganda xat bilan nima qilishni belgilaydi
explanation: Received qatorlari rasmlarni emas, serverlar zanjirini ko‘rsatadi; Reply-To From dan farq qilishi mumkin (va firibgarlar bundan foydalanadi); p=none esa xatlarni o‘chirmaydi, faqat hisobot yig‘adi.
:::
