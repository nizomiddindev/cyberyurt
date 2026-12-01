---
id: soc-nima
title: SOC nima?
pathId: kiberxavfsizlik-asoslari
pathTitle: Kiberxavfsizlik asoslari
pathOrder: 2
moduleId: mudofaa-asoslari
moduleTitle: Mudofaa asoslari
moduleOrder: 1
lessonOrder: 1
prerequisites:
  - fayl-nima
  - terminal-bilan-tanishuv
hasTerminal: false
---

## Senariy

Tungi soat 03:00. Shahar uxlayapti, lekin bankning xavfsizlik ekrani bir soniya ham dam olmaydi:

::scene monitor
title: Bank xavfsizlik markazi
time: "03:00"
metric: Noto‘g‘ri parol urinishlari (1 daqiqada)
from: 14
to: 10000
alert: "Ogohlantirish: bitta manzildan 1 daqiqada 10 000 ta noto‘g‘ri parol — bu tasodif emas"
action: Tahlilchi hujum kelayotgan IP manzilni (198.51.100.42) blokladi
result: Hujum 5 daqiqada to‘xtatildi. Birorta ham hisob buzilmadi.
::end

Mijozlar ertalab hech narsani sezmadi va bank tizimi uzilishsiz ishlashda davom etdi. Bu ishni kim, qanday vositalar bilan va qanday tartibda amalga oshirdi? Bu darsda SOC markazi tuzilishi, insidentga javob berish bosqichlari, haqiqiy va yolg‘on signallar farqi, SIEM tizimi, xavflilik darajalari va dalillarni saqlash qoidalarini o‘rganasiz.

## Vazifa 1: SOC jamoasi tuzilishi

Katta banklar, davlat tashkilotlari, shifoxonalar va yirik onlayn xizmatlarda minglab kompyuter va [[server|serverlar]] tunu kun ishlaydi. Ularning xavfsizligini bitta odam yolg‘iz kuzata olmaydi. Shuning uchun maxsus markaz — [[soc]] (Security Operations Center — Xavfsizlik operatsiyalari markazi) tashkil etiladi.

SOC — bu 24 soat, haftasiga 7 kun navbatchilik qiladigan mutaxassislar jamoasi, jarayonlar va dasturiy vositalar majmuasidir. Tashkilotning eng yuqori darajasida butun axborot xavfsizligi strategiyasi va budjetini boshqaradigan [[ciso]] (Chief Information Security Officer) turadi. SOC ning o‘zida esa ish uch pog‘onaga bo‘lingan: 1-daraja tahlilchi (Tier 1) yangi kelgan signallarni birinchi bo‘lib saralaydi; 2-daraja tahlilchi (Tier 2) tasdiqlangan murakkab hujumlarni chuqur tekshiradi; insident javobgari (Incident Responder) esa hujumni darhol to‘xtatib, tizimni xavfsiz tiklaydi.

Yangi o‘rganuvchilar ko‘pincha «SOC da hamma xodimlar faqat dastur kodini yozadi» deb o‘ylashadi. Aslida SOC mutaxassislarining asosiy ishi — tizim [[log|loglarini]] o‘qish, tarmoq [[trafik|trafikini]] kuzatish, shubhali xatti-harakatni tez payqash va aniq protokol bo‘yicha jamoa bo‘lib harakat qilishdir. Quyidagi tuzilmadagi har bir kartani bosib, vazifasini o‘qing:

::diagram tree
id: ciso
title: CISO
description: Kompaniya rahbariyatida axborot xavfsizligi strategiyasi, budjeti va umumiy siyosatiga javobgar bosh rahbar.
children:
  - id: soc-menejeri
    title: SOC menejeri
    description: SOC jamoasining kundalik ishini boshqaradi, navbatchilikni rejalashtiradi va CISOga hisobot beradi.
    children:
      - id: tier-1
        title: 1-daraja tahlilchi
        description: Yangi ogohlantirishlarni (alert) birinchi bo‘lib ko‘radi va yolg‘on signalni haqiqiy tahdiddan ajratadi.
      - id: tier-2
        title: 2-daraja tahlilchi
        description: Murakkab hujumlarni chuqur tekshiradi, loglarni tahlil qiladi va zararlanish ko‘lamini aniqlaydi.
      - id: ir
        title: Insident javobgari
        description: Hujumni to‘xtatadi, zararlangan kompyuterni tarmoqdan ajratadi va tizimni tiklaydi.
::end

:::simpler
SOC — bu tashkilotning raqamli qo‘riqchilar markazi. CISO — bosh rahbar, SOC menejeri — navbatchilik boshlig‘i, 1-daraja tahlilchi — birinchi bo‘lib signalni tekshiruvchi kuzatuvchi, 2-daraja va insident javobgari esa hujumni chuqur o‘rganib to‘xtatuvchi mutaxassislar.
:::

:::question
prompt: SOC jamoasida yangi kelgan ogohlantirishlarni birinchi bo‘lib saralab, yolg‘on signallarni haqiqiy tahdiddan ajratadigan mutaxassis kim?
options:
  - CISO
  - 1-daraja tahlilchi
  - Sayt dizayneri
  - Faqat foydalanuvchining o‘zi
answer: 1-daraja tahlilchi
explanation: CISO umumiy strategiyani boshqaradi, sayt dizayneri SOC tarkibiga kirmaydi, oddiy foydalanuvchi esa server ogohlantirishlarini ko‘rmaydi. Birinchi navbatda barcha signallarni ko‘rib saralaydigan mutaxassis — 1-daraja tahlilchi (Tier 1).
:::

## Vazifa 2: SOC qanday qilib hujumni to‘xtatadi?

SOC mutaxassislari tizimdagi har bir [[log|logni]] uzluksiz kuzatib borishadi. Agar [[fishing]] xati orqali biror xodimning paroli o‘g‘irlansa yoki tashqaridan [[brute-force]] hujumi boshlansa, tizimda g‘alati harakat qayd etiladi va bu [[insident]] sifatida ro‘yxatga olinadi.

Insident paytida vahima qilish va tartibsiz tugmalarni bosish eng katta xatodir. Shuning uchun barcha SOC jamoalari oldindan yozilgan aniq reja (playbook) bo‘yicha to‘rt bosqichda ishlaydi: (1) **Aniqlash (Detection)** — g‘alati signalni payqash; (2) **Tahlil (Triage)** — bu oddiy xatomi yoki haqiqiy hujummi, qaysi hisoblar xavf ostida ekanini tekshirish; (3) **Cheklash (Containment)** — hujumchi boshqa kompyuterlarga o‘tmasligi uchun shubhali IP manzilni bloklash yoki zararlangan kompyuterni tarmoqdan ajratish; (4) **Tiklash va saboq (Recovery)** — parollarni yangilash, tizimni toza holatga qaytarish va himoya qoidalarini kuchaytirish.

O‘sha tungi hujum paytida SOC jamoasining ichki chatida nimalar bo‘lganini ko‘ring:

::scene chat
title: SOC navbatchilari
subtitle: 4 a'zo · tungi navbatchilik
time: "03:01"
messages:
  - from: 1-daraja tahlilchi
    text: "Yangi signal: bitta IP manzildan daqiqasiga 10 000 ta noto‘g‘ri parol. Tekshiryapman"
  - from: 1-daraja tahlilchi
    text: Bu yolg‘on signal emas, haqiqiy hujum. 2-darajaga uzatdim
  - from: 2-daraja tahlilchi
    text: Loglarni ko‘rdim. Hujumchi parol tanlayapti, hali birorta ham hisob buzilmagan
  - from: Insident javobgari
    text: IP manzil bloklandi, xavf ostidagi hisoblar vaqtincha qulflandi. Ertalab parollar yangilanadi
  - from: SOC menejeri
    text: Yaxshi ishladingiz. CISO ga hisobot tayyorlayman
::end

::steps
- title: 1. Aniqlash (Detection)
  body: Tizim loglarida g‘alati harakat (masalan, tungi 03:00 da minglab xato parol) paydo bo‘ladi va signal chiqadi.
- title: 2. Tahlil (Triage)
  body: 1-daraja va 2-daraja tahlilchilar bu signal oddiy xato emas, haqiqiy hujum ekanini va ko‘lamini tasdiqlaydi.
- title: 3. Cheklash (Containment)
  body: Hujumchi tizim ichida tarqalmasligi uchun shubhali IP, akkaunt yoki qurilma darhol ajratiladi va bloklanadi.
- title: 4. Tiklash va saboq (Recovery)
  body: Parollar yangilanadi, tizim tekshiriladi va keyingi safar bunday hujum o‘tmasligi uchun himoya kuchaytiriladi.
::end

:::simpler
SOC ishi 4 aniq bosqichdan iborat: avval xavfni payqaydi, keyin rostligini tekshiradi, so‘ng hujum tarqalishini to‘xtatadi va oxirida tizimni avvalgi xavfsiz holatiga qaytaradi.
:::

:::question
prompt: Nima uchun "Cheklash (Containment)" bosqichi tizimni tiklashdan oldin bajariladi?
options:
  - Serverdagi barcha eski log yozuvlarini tezda o‘chirib yuborish uchun
  - Tashkilotdagi internet ulanish tezligini avvalgidan keskin oshirish uchun
  - Hujumchi boshqa tizimlarga tarqalishini va yangi zararni to‘xtatish uchun
  - Xodimlarning barcha shaxsiy hisoblarini bazadan butunlay o‘chirish uchun
answer: Hujumchi boshqa tizimlarga tarqalishini va yangi zararni to‘xtatish uchun
explanation: Loglarni o‘chirish dalillarni yo‘qotadi, internet tezligi xavfsizlik chorasi emas, barcha hisoblarni o‘chirish esa ishni to‘xtatib qo‘yadi. Avval zararlangan qismni cheklab qo‘yilmasa, hujumchi tizim tiklanayotgan paytda yana zarar yetkazaveradi.
:::

## Vazifa 3: Haqiqiy tahdid va yolg‘on signal farqi

SOC monitoriga har kuni yuzlab va ba'zan minglab ogohlantirishlar (alert) keladi. Ularning hammasi ham haqiqiy kiberhujum emas. 1-daraja tahlilchining eng muhim mahorati — **haqiqiy tahdid (True Positive)** bilan **yolg‘on signalni (False Positive)** bir-biridan tez va aniq ajratishdir.

Masalan, maktab o‘qituvchisi dushanba kuni soat 08:30 da maktab ichki tarmog‘idan (`192.168.1.24`) Caps Lock yoqilganini sezmay 4 marta noto‘g‘ri parol terib, 5-urinishda to‘g‘ri kirdi. Himoya tizimi «Ko‘p xato parol!» deb ogohlantirish berishi mumkin, ammo kontekstga qaralganda bu oddiy inson xatosi — ya'ni **yolg‘on signal**.

Aksincha, tungi soat 03:00 da tashqi begona IP manzildan (`198.51.100.42`) 1 daqiqa ichida 50 ta turli xodim hisobiga 10 000 marta parol sinalsa — bu aniq **haqiqiy tahdid**. Yangi tahlilchilar ba'zan bitta xatoga yo‘l qo‘yishadi: yolg‘on signallar ko‘pligidan charchab (**ogohlantirish charchog‘i — alert fatigue**), hamma signalni tekshirmasdan yopib yuborishadi va haqiqiy hujumni o‘tkazib yuborishadi. Yechim — shovqinli qoidalarni sozlab tozalash va har bir signalda vaqt, manzil va chastotani kontekst bilan tekshirishdir.

::compare
leftTitle: Yolg‘on signal (False Positive)
rightTitle: Haqiqiy tahdid (True Positive)
rows:
  - label: Misol
    left: Xodim ish vaqtida 3–4 marta parolni adashtirdi
    right: Tunda tashqi IP 1 daqiqada 10 000 parol sinadi
    diff: true
  - label: Manzil va vaqt
    left: Odatiy ofis IP manzili va ish soati
    right: Noma'lum tashqi IP va g‘ayrioddiy soat
    diff: true
  - label: Tahlilchi harakati
    left: Tekshirib tasdiqlaydi, yolg‘on signal deb yopadi
    right: Darhol 2-darajaga uzatadi va cheklashni boshlaydi
    diff: true
::end

:::simpler
Tutun detektori oshxonada non kuyganda ham chalinishi mumkin (yolg‘on signal), lekin xonada haqiqiy yong‘in chiqqanda ham chalinadi (haqiqiy tahdid). Tahlilchi ikkalasini tekshirib ajratadi.
:::

:::question
prompt: O‘qituvchi ish vaqtida maktab kompyuteridan Caps Lock yoqilgani sabab 3 marta noto‘g‘ri parol kiritib, 4-safar to‘g‘ri kirdi. SOC monitorida chiqqan ogohlantirish nimaga misol?
options:
  - Yolg‘on signal (False Positive)
  - Kritik tovlamachi dastur hujumi
  - Ma'lumotlar bazasining to‘liq yo‘qolishi
  - DNS serverining ishdan chiqishi
answer: Yolg‘on signal (False Positive)
explanation: Bu yerda na tovlamachi dastur, na ma'lumot yo‘qolishi, na DNS nosozligi bor. Oddiy inson xatosi tufayli chiqqan xavfsizlik ogohlantirishi yolg‘on signal (False Positive) deyiladi.
:::

## Vazifa 4: SIEM — barcha loglarni bir ekranga yig‘ish

Tasavvur qiling, bir tashkilotda 200 ta kompyuter, 15 ta server, 5 ta marshrutizator va pochta tizimi bor. Agar tahlilchi hujumni topish uchun har kuni 220 ta qurilmaning har biriga alohida kirib [[log]] faylini tekshirsa, umri yetmas edi.

Aynan shu muammoni **SIEM** (Security Information and Event Management — Xavfsizlik ma'lumotlari va voqealarini boshqarish tizimi) hal qiladi. SIEM barcha serverlar, noutbuklar, tarmoq qurilmalari va ilovalardan kelayotgan loglarni avtomatik ravishda **bitta markaziy bazaga** yig‘adi.

Bundan ham muhimi — SIEM turli qurilmalardan kelgan ma'lumotlarni **bir-biriga bog‘laydi (korrelyatsiya)**. Masalan: pochta serveri «Ali shubhali xat oldi» deb yozdi, 2 daqiqa o‘tib noutbuk «yangi `.exe` ishga tushdi» deb yozdi, 10 soniyadan keyin esa router «noma'lum `203.0.113.88` manziliga ulanish ketdi» deb yozdi. Alohida qaralganda har bir voqea kichik ko‘rinishi mumkin, ammo SIEM ularni bitta chiziqqa terib darhol yuqori xavfli ogohlantirish chiqaradi. Yangi o‘rganuvchilar ba'zan «SIEM hamma hujumni o‘zi sehrli tarzda to‘xtatadi» deb o‘ylashadi — aslida SIEM ko‘z va quloqdir, uning qoidalarini to‘g‘ri sozlash va qaror chiqarish uchun baribir bilimli tahlilchi kerak.

::diagram flow
- Serverlar, noutbuklar va routerlar o‘z loglarini yuboradi
- SIEM barcha loglarni bitta markaziy tizimga yig‘adi
- Qoidalar bir-biriga bog‘liq shubhali zanjirni aniqlaydi
- SOC tahlilchisi ekranida aniq ogohlantirish paydo bo‘ladi
::end

:::simpler
SIEM xuddi katta savdo markazidagi barcha kameralar tasvirini bitta xonadagi ekranga chiqarib beradigan tizimga o‘xshaydi — qo‘riqchi har bir qavatga yugurib yurmasdan hamma joyni bir vaqtda ko‘radi.
:::

:::question
prompt: SOC markazida SIEM tizimining asosiy vazifasi nima?
options:
  - Xodimlar uchun kundalik slayd va taqdimot dizaynini avtomatik chizib berish
  - Barcha foydalanuvchilarning shaxsiy fayllarini o‘chirib, serverda joy bo‘shatish
  - Parol menejeri o‘rniga xodimlar parollarini ochiq jadval shaklida chop etish
  - Turli qurilmalar loglarini bir joyga yig‘ib, bog‘liq tahdidlardan ogohlantirish
answer: Turli qurilmalar loglarini bir joyga yig‘ib, bog‘liq tahdidlardan ogohlantirish
explanation: SIEM dizayn chizmaydi, shaxsiy fayllarni o‘chirmaydi va parollarni ochiq chop etmaydi. U tashkilotdagi barcha qurilmalar loglarini markazlashtirib tahlil qiladi va tahlilchiga ogohlantirish beradi.
:::

## Vazifa 5: Xavflilik darajasi va birinchi navbatda nimani hal qilish kerak?

Tungi navbatchilikda SOC ekranida bir vaqtning o‘zida 25 ta ogohlantirish chiqib qolishi odatiy holat. Hammasini bir soniyada tekshirib bo‘lmaydi, shuning uchun tahlilchilar voqealarni **xavflilik darajasi (Severity)** bo‘yicha saralashadi: Past (Low), O‘rta (Medium), Yuqori (High) va Kritik (Critical).

**Kritik (Critical)** — zarar hozirning o‘zida tarqalayotgan yoki asosiy tizim buzilgan holat (masalan, [[tovlamachi-dastur]] serverdagi fayllarni shifrlayapti yoki bosh administrator hisobi egallangan). **Yuqori (High)** — faol hujum ketayotgani aniq, masalan bitta IP dan kuchli [[brute-force]] yoki shubhali skript ishga tushishi. **O‘rta (Medium)** — e'tibor talab qiladigan g‘alati holat (masalan, noma'lum shahardan bitta kirish urinishi). **Past (Low)** — kichik hodisa (masalan, bitta oddiy skanerlash yoki yangilanish eslatmasi).

Yangi boshlovchilar ko‘pincha bitta xato qilishadi: ular «avval oson va kichik Low signallarni tez yopib qo‘yay, keyin qiyiniga o‘taman» deyishadi. Bu juda xavfli. Siz 10 daqiqa davomida kichik signallarni yopib o‘tirganingizda, Kritik darajadagi hujum butun tarmoqni qulflab qo‘yishi mumkin. Har doim eng yuqori xavflilik darajasidan (Critical -> High -> Medium -> Low) boshlanadi.

::diagram tree
id: xavflilik
title: Xavflilik darajalari (ustuvorlik)
description: SOC jamoasi bir nechta signal kelganda doim eng yuqori xavflisidan boshlaydi.
children:
  - id: kritik
    title: Kritik (Critical) — Darhol
    description: Faol tovlamachi dastur, asosiy ma'lumotlar sizishi yoki admin hisobi buzilishi.
  - id: yuqori
    title: Yuqori (High) — Tezkor
    description: Kuchli brute-force hujumi, zararli fayl ishga tushishi yoki shubhali ichki harakat.
  - id: orta
    title: O‘rta (Medium) — Navbat bilan
    description: G‘ayrioddiy vaqtda kirish urinishi yoki siyosatga zid dastur o‘rnatilishi.
  - id: past
    title: Past (Low) — Keyinroq
    description: Tashqi port tekshiruvi, oddiy xato kirishlar yoki kichik sozlama ogohlantirishlari.
::end

:::simpler
Shifoxonaning tez yordam bo‘limida shifokor avval barmog‘i tirnalganni emas, hayoti xavf ostida turgan bemorni qabul qiladi. SOC da ham doim avval Critical va High signallar tekshiriladi.
:::

:::question
prompt: "SOC ekranida bir vaqtda ikkita signal chiqdi: (A) xodim kunduzi 2 marta parol adashtirdi (Low) va (B) moliya serverida fayllar ommaviy shifrlanmoqda (Critical). Tahlilchi nimadan boshlashi kerak?"
options:
  - Avval A signalini yopadi, chunki u juda tez va oson hal bo‘ladi
  - Darhol B (Critical) signalini cheklashdan boshlaydi, chunki zarar tarqalmoqda
  - Ikkala ogohlantirishni ham tungi navbatchilik tugab, ertalabgacha qoldiradi
  - Moliya serverini barcha log fayllari bilan birga darhol formatlab tashlaydi
answer: Darhol B (Critical) signalini cheklashdan boshlaydi, chunki zarar tarqalmoqda
explanation: Oson Low signal bilan band bo‘lish yoki ertalabgacha kutish Kritik hujumga butun serverni yo‘q qilish uchun vaqt beradi, loglarni formatlash esa dalillarni yo‘qotadi. Doimo Critical darajadagi faol tahdid birinchi cheklanadi.
:::

## Vazifa 6: Dalillarni saqlash va insidentdan keyingi saboq

Hujum to‘xtatilgach ish tugamaydi. Kiberxavfsizlikda **dalillarni saqlash** nihoyatda muhim. Agar insident paytida kimdir shoshib «hammasi toza bo‘lsin» deb serverni darhol o‘chirib yoqsa yoki [[log]] fayllarini o‘chirib tashlasa, 2-daraja tahlilchi va [[forensika]] mutaxassisi uchta eng muhim savolga javob topa olmay qoladi: hujumchi qayerdan kirdi, qancha vaqt ichkarida bo‘ldi va yana qaysi kompyuterlarga tegdi?

Shuning uchun cheklash paytida zararlangan qurilma odatda elektrdan uzilmasdan, faqat **tarmoqdan ajratiladi** (Wi-Fi/kabel o‘chiriladi) va barcha loglar hamda vaqt belgilari saqlab qo‘yiladi.

Tizim to‘liq tiklangandan keyin jamoa **insidentdan keyingi tahlil (Lessons Learned)** o‘tkazadi. Bu yerda maqsad biror xodimni ayblash emas, balki tizimni kuchaytirishdir: masalan, agar hujum fishing orqali kirgan bo‘lsa — barcha hisoblarda [[ikki-bosqichli-himoya]] yoqiladi va SIEM ga yangi aniqlash qoidasi qo‘shiladi. Shu tariqa har bir sinov tashkilotni oldingidan mustahkamroq qiladi.

::steps
- title: 1. Tarmoqdan ajrating, logni o‘chirmang
  body: Zararlangan qurilmani tarmoqdan uzing, ammo log fayllari va vaqt belgilarini dalil sifatida saqlab qoling.
- title: 2. Kirish nuqtasini aniqlang
  body: Hujumchi qaysi zaiflik, parol yoki fishing xati orqali kirganini toping — aks holda ertaga yana kiradi.
- title: 3. Teshikni yoping va tizimni tiklang
  body: Yangilanish o‘rnating, parollarni almashtiring va toza zaxira nusxadan tiklang.
- title: 4. Saboq chiqaring
  body: Yangi SIEM qoidalari yozing va jamoani o‘qiting, shunda bunday hujum keyingi safar boshlanishidayoq to‘xtatiladi.
::end

:::simpler
Uyingizga o‘g‘ri qaysi derazadan kirganini bilmasdan shunchaki xonani yig‘ishtirib qo‘ysangiz, u ertaga o‘sha derazadan yana kiradi. Avval izlarni o‘rganib, o‘sha zaif joyni mustahkamlang.
:::

:::question
prompt: Insidentni cheklash va tekshirish paytida nima uchun server loglarini darhol o‘chirib tashlash katta xato hisoblanadi?
options:
  - Loglar o‘chirilsa, barcha kompyuter monitorlari qora-oq rangga o‘tib qoladi
  - Loglar o‘chirilsa, tashkilotdagi parol menejeri dasturi ishlamay qoladi
  - Loglar o‘chirilsa, hujumchi qayerdan kirgani va qaysi tizimga tekkanini bilib bo‘lmaydi
  - Loglarni o‘chirish faqat CISO rahbarining shaxsiy parolini o‘zgartirib yuboradi
answer: Loglar o‘chirilsa, hujumchi qayerdan kirgani va qaysi tizimga tekkanini bilib bo‘lmaydi
explanation: Loglar monitor rangiga, parol menejeriga yoki CISO paroliga aloqador emas. Loglar — hujumning qachon, qayerdan va qanday sodir bo‘lganini ko‘rsatadigan asosiy dalillardir; ularni o‘chirish teshikni topishga yo‘l qo‘ymaydi.
:::

## Vazifa 7: Kichik ish: Tungi navbatchilikdagi uchta ogohlantirishni saralash

Tasavvur qiling, siz maktablar tarmog‘i SOC markazida 1-daraja tahlilchi bo‘lib navbatchilik qilyapsiz. Soat 02:40 da SIEM ekraningizda bir vaqtda uchta ogohlantirish chiqdi:

- **Signal A (14:10 da qayd etilgan, kechikib ko‘rilgan)**: `192.168.10.14` (informatika xonasi) kompyuteridan o‘quvchi 2 marta xato parol yozib, 3-safar muvaffaqiyatli kirdi.
- **Signal B (02:39 — hozir davom etmoqda)**: tashqi `203.0.113.66` manzilidan elektron kundalik admin sahifasiga 2 daqiqa ichida 850 ta noto‘g‘ri parol urinishi va ketidan bitta muvaffaqiyatli kirish (`OK`) qayd etildi.
- **Signal C (02:35)**: zaxira nusxa serveri har kecha belgilangan jadval bo‘yicha soat 02:35 da arxiv nusxasini yaratdi.

Keling, dalillarni solishtiramiz. Signal A va Signal C — oddiy kutilgan faoliyat (yolg‘on signal). Signal B esa **Kritik haqiqiy tahdid**: tashqi noma'lum IP dan tunda 850 ta parol sinovidan keyin **muvaffaqiyatli kirish (`OK`)** bo‘lgan, demak hujumchi parolni topib ichkariga kirgan.

1-daraja tahlilchi sifatida siz Signal B ni darhol **Critical** deb belgilaysiz, 2-daraja tahlilchi va insident javobgariga zudlik bilan uzatasiz (eskalatsiya) va cheklash choralarini boshlaysiz: `203.0.113.66` ni bloklash, o‘sha admin hisobini vaqtincha qulflab faol seansini uzish hamda barcha loglarni dalil sifatida saqlab qo‘yish.

::compare
leftTitle: SIEM ogohlantirishi
rightTitle: Tahlil va ustuvorlik
rows:
  - label: Signal A (2 xato -> OK)
    left: Kunduzi, maktab ichki IP manzili
    right: Yolg‘on signal (Low) — inson xatosi
    diff: false
  - label: Signal B (850 XATO -> OK)
    left: Tunda, tashqi 203.0.113.66, admin hisobi
    right: Haqiqiy tahdid (Critical) — darhol cheklash va uzatish
    diff: true
  - label: Signal C (02:35 zaxira)
    left: Rejalashtirilgan tungi zaxira vazifasi
    right: Yolg‘on signal (Low) — odatiy tizim ishi
    diff: false
::end

:::simpler
850 ta xato urinishdan keyin bitta «OK» chiqishi — o‘g‘ri eshikni buzib ichkariga kirganini bildiradi. Rejali zaxira va kunduzgi mayda xatoni chetga surib, darhol Signal B ni to‘xtatasiz.
:::

:::question
prompt: Yuqoridagi uchta signal orasida qaysi biri eng xavfli haqiqiy tahdid va nima uchun?
options:
  - Signal A, chunki o‘quvchi kunduzi ikki marta noto‘g‘ri parol kiritib xato qilgan
  - Signal C, chunki zaxira nusxa serveri kechasi soat 02:35 da arxiv yaratgan
  - Uchala signal ham bir xil darajada xavfsiz bo‘lib, hech qanday chora shart emas
  - Signal B, chunki 850 ta brute-force urinishidan so‘ng admin hisobiga kirilgan
answer: Signal B, chunki 850 ta brute-force urinishidan so‘ng admin hisobiga kirilgan
explanation: Signal A oddiy inson xatosi, Signal C esa oldindan rejalashtirilgan tungi zaxira jarayoni. Signal B da ko‘plab xato urinishlardan keyin muvaffaqiyatli kirish (`OK`) yuz bergani hujumchi admin hisobiga kirib olganini ko‘rsatadi va zudlik bilan cheklashni talab qiladi.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz yirik tashkilotlarni tunu kun himoya qiladigan [[soc]] markazi ichkaridan qanday ishlashini bilasiz. [[ciso]] strategiyani belgilaydi, SOC menejeri jamoani boshqaradi, SIEM barcha [[log|loglarni]] bir ekranga jamlaydi, 1-daraja va 2-daraja tahlilchilar haqiqiy tahdidlarni yolg‘on signallardan ajratadi, insident javobgari esa hujumni to‘xtatib tizimni tiklaydi.

Har bir [[insident]] to‘rt aniq bosqichda boshqariladi: **Aniqlash -> Tahlil -> Cheklash -> Tiklash va saboq**.

Yangi tahlilchi uchun qisqa tekshiruv ro‘yxati:
- Ogohlantirish kelganda avval uning vaqti, manba IP manzili va odatiy ish jadvaliga (me'yorga) mosligini tekshirib, yolg‘on signalni haqiqiy tahdiddan ajrating.
- Bir vaqtda bir nechta signal tushsa, xavflilik darajasi yuqori (Critical/High) va faol buzilish alomatlari bor hodisani birinchi o‘ringa qo‘ying.
- Hujumni cheklash paytida loglarni o‘chirmang — ular 2-daraja tahlil va kelajakdagi himoya qoidalarini kuchaytirish uchun asosiy dalildir.

Keyingi darsda siz o‘zingiz haqiqiy SOC tahlilchisidek terminalga o‘tirib, server loglarini `grep`, `cut`, `sort` va `uniq` yordamida qo‘lda tahlil qilishni o‘rganasiz.

::diagram flow
- SIEM barcha qurilmalar loglarini yig‘ib signal chiqaradi
- 1-daraja tahlilchi yolg‘on signalni ajratib, Critical/High tahdidni ustuvor qo‘yadi
- 2-daraja va Insident javobgari hujumni cheklaydi va dalillarni saqlaydi
- Tizim tiklanadi va kelajak hujumlari uchun yangi himoya qoidalari qo‘shiladi
::end

:::simpler
SOC — bu jamoa, SIEM vositasi va aniq 4 bosqichli reja uyg‘unligi: payqa, tekshir, chekla va saboq chiqarib tikla.
:::

:::question
prompt: SOC markazida insidentga javob berishning to‘g‘ri ketma-ketligi qaysi?
options:
  - Tiklash -> Loglarni o‘chirish -> Aniqlash -> Cheklash
  - Cheklash -> Tahlilsiz hamma hisobni o‘chirish -> Kutish
  - Aniqlash -> Tahlil -> Cheklash -> Tiklash va saboq
  - Yolg‘on signallarni birinchi tuzatish -> Critical hujumni ertaga qoldirish
answer: Aniqlash -> Tahlil -> Cheklash -> Tiklash va saboq
explanation: "Loglarni o‘chirish, tahlilsiz hamma hisobni o‘chirish yoki Critical hujumni kechiktirish xavfsizlikni buzadi. To‘g‘ri va xalqaro standartga mos zanjir: Aniqlash -> Tahlil -> Cheklash -> Tiklash va saboq."
:::
