---
id: zararli-dastur-turlari
title: Zararli dastur turlari va xavfsiz tahlil
pathId: kiber-izquvar
pathTitle: Kiber izquvar
pathOrder: 6
moduleId: tahlil
moduleTitle: Tahlil
moduleOrder: 2
lessonOrder: 1
prerequisites:
  - fayl-turi
  - xesh-nima
  - insidentga-javob
hasTerminal: true
---

## Senariy

Maktab elektron pochtasiga notanish manzildan «Choraklik hisobot» nomi bilan shubhali ilova keldi. Xavfsizlik tahlilchisi faylni ochmasdan turib, avval uning nomini ko‘zdan kechirdi:

::scene file
name: hisobot_2026.docx.exe
looks: Matn hujjati (.docx)
really: Ishga tushadigan troyan dasturi (.exe)
note: Izquvar shubhali faylni hech qachon asosiy kompyuterda ishga tushirmaydi — avval statik tahlil qiladi.
::end

Ko‘pchilik barcha xavfli dasturlarni bitta so‘z bilan «virus» deb ataydi. Aslida [[zararli-dastur|zararli dasturlarning]] turlari ko‘p va ularning har biri tizimda butunlay boshqacha harakat qiladi. Bu darsda virus, tarmoq qurti, troyan, tovlamachi dastur va josus dastur o‘rtasidagi farqlarni hamda mudofaachilar shubhali fayllarni ishga tushirmasdan qanday xavfsiz tahlil qilishini o‘rganasiz.

## Vazifa 1: Virus, tarmoq qurti (Worm) va Troyan — ular nimasi bilan farq qiladi?

Hujum turini to‘g‘ri tanish himoya chorasini tez tanlashga yordam beradi. Birinchi uchta asosiy tur aynan **qanday kirishi va tarqalishi** bilan farqlanadi:

- **[[virus|Kompyuter virusi]]**: mustaqil yashamaydi — boshqa halol fayl yoki dasturga yopishib oladi. Foydalanuvchi o‘sha zararlangan faylni ochmaguncha yoki ishga tushirmaguncha virus faollashmaydi va ko‘paymaydi.
- **[[qurt-dastur|Tarmoq qurti (Worm)]]**: boshqa faylga yopishishi ham, foydalanuvchi bosishi ham shart emas! U tarmoqdagi yangilanmagan kompyuterlarning dasturiy [[zaiflik|zaifliklaridan]] foydalanib, bir mashinadan ikkinchisiga o‘zi mustaqil tarqaladi. Aynan shuning uchun cheklash bosqichida tarmoqni uzish va tizimlarni o‘z vaqtida yangilash juda muhim.
- **[[troyan|Troyan (Trojan)]]**: ko‘payishga urinmaydi, balki foydalanuvchini aldashga tayanadi. U o‘zini foydali dastur, «bepul o‘yin», «hisobot.docx.exe» yoki «video pleer yangilanishi» qilib ko‘rsatadi. Foydalanuvchi uni o‘z qo‘li bilan ishga tushirgach, troyan yashirincha tizimga eshik ochadi yoki boshqa zararli fayllarni yuklab oladi.

Yangi boshlovchilar ko‘p qiladigan xato — «men hech qanday shubhali faylni bosmadim, demak kompyuterim zararlanishi mumkin emas» deb o‘ylashdir. Virus va troyandan ehtiyotkorlik qutqaradi, lekin tarmoq qurtidan himoyalanish uchun muntazam [[yangilanish]] va xavfsizlik devori (firewall) zarur.

::compare
leftTitle: Tarqalish va niqoblanish turi
rightTitle: Qaysi zararli dastur?
rows:
  - label: Halol faylga birikib, ochilganda ko‘payadi
    left: Foydalanuvchi harakati kerak
    right: Virus
    diff: true
  - label: Tarmoq zaifligi orqali o‘zi tarqaladi
    left: Foydalanuvchi bosishi shart emas
    right: Tarmoq qurti (Worm)
    diff: true
  - label: O‘zini foydali o‘yin yoki hujjat qilib ko‘rsatadi
    left: O‘zi ko‘paymaydi, aldov bilan o‘rnatiladi
    right: Troyan (Trojan)
    diff: true
::end

:::simpler
Virus — boshqa qog‘ozga yopishib ko‘chadigan bo‘yoq; qurt — ochiq qolgan derazalardan o‘zi qo‘shni xonaga o‘tib ketadigan zararkunanda; troyan esa ichida o‘g‘ri yashiringan sovg‘a qutisi.
:::

:::question
prompt: Foydalanuvchi hech qanday faylni bosmasa ham, yangilanmagan tarmoq zaifligi orqali bir kompyuterdan boshqasiga mustaqil tarqala oladigan zararli dastur turi qaysi?
options:
  - Tarmoq qurti (Worm)
  - Oddiy matn muharriri
  - Fayl kengaytmasi
  - Ekran qulfi
answer: Tarmoq qurti (Worm)
explanation: Matn muharriri, kengaytma va ekran qulfi zararli dastur emas. Virusdan farqli ravishda, tarmoq qurti (worm) foydalanuvchi harakatisiz ham tarmoqdagi ochiq zaifliklar orqali o‘zi mustaqil tarqaladi.
:::

## Vazifa 2: Tovlamachi dastur (Ransomware) va Josus dastur (Spyware)

Keyingi ikkita tur o‘zining **maqsadi va yetkazadigan zarari** bilan ajralib turadi:

- **[[tovlamachi-dastur|Tovlamachi dastur (Ransomware)]]**: tizimga tushgach, foydalanuvchining barcha hujjat, rasm va loyiha fayllarini [[shifrlash]] orqali qulflab qo‘yadi. Ekranda «fayllaringizni qaytarish uchun pul to‘lang» degan talab chiqadi. Muhim mudofaa qoidasi: pul to‘lash fayllar qaytishiga hech qachon kafolat bermaydi va hujumchilarni yanada kuchaytiradi. Tovlamachi dasturga qarshi eng kuchli va yagona ishonchli qalqon — alohida joyda (oflayn diskda yoki himoyalangan bulutda) saqlanadigan muntazam [[zaxira-nusxa|zaxira nusxadir]].
- **[[josus-dastur|Josus dastur (Spyware)]]**: tovlamachi dasturdan farqli ravishda, u shovqin ko‘tarmaydi va o‘zini yashirishga harakat qiladi. U orqa fonda jim ishlab, klaviaturada bosilgan tugmalarni (keylogger), saqlangan brauzer parollarini, ekran tasvirlarini yoki telefon xabarlarini yig‘ib, hujumchi serveriga jo‘natib turadi. Ba'zan zararlangan telefon g‘alati qizishi, batareyasi tez tugashi yoki internet trafigi sababsiz oshishi bilan sezilishi mumkin.

Yangi boshlovchilar ko‘p qiladigan xato — zaxira nusxani doimiy ravishda o‘sha kompyuterga ulangan bitta fleshkada qoldirishdir. Agar kompyuterga tovlamachi dastur tushsa, u ulangan fleshkadagi zaxira fayllarni ham qo‘shib shifrlab qo‘yadi! Zaxira disk nusxa olingandan so‘ng albatta uzib qo‘yilishi kerak.

::diagram tree
id: malware-goals
title: Zararli dasturlarning asosiy maqsadlari
description: Har bir oila tizimda o‘ziga xos vazifani bajaradi.
children:
  - id: ransom
    title: Tovlamachi dastur (Ransomware)
    description: Fayllarni shifrlab bloklaydi va ochish uchun pul talab qiladi. Himoya — oflayn zaxira nusxa.
  - id: spy
    title: Josus dastur (Spyware)
    description: Jim ishlab parol, tugma bosishlari va shaxsiy ma'lumotlarni yashirincha o‘g‘irlaydi.
  - id: troyan-drop
    title: Troyan (Trojan)
    description: Halol dastur niqobida tizimga kirib, keyinchalik tovlamachi yoki josus dasturni olib kiradi.
::end

:::simpler
Tovlamachi dastur uyingizdagi barcha qutilarni qulflab kalitini olib ketadi (shuning uchun boshqa joyda zaxira nusxa saqlaysiz). Josus dastur esa deraza ortida jim o‘tirib parollaringizni yozib oladi.
:::

:::question
prompt: Tovlamachi dastur (ransomware) hujumidan keyin fayllaringizni pul to‘lamasdan qaytarib olishning eng ishonchli yo‘li qaysi?
options:
  - Kompyuterni tarmoqdan ajratmasdan hujumchiga pul o‘tkazish
  - Oldindan olingan va kompyuterdan uzib saqlangan toza oflayn zaxira nusxadan tiklash
  - Fayllarning kengaytmasini qo‘lda `.txt` ga o‘zgartirib chiqish
  - Kompyuter monitorini yangisiga almashtirish
answer: Oldindan olingan va kompyuterdan uzib saqlangan toza oflayn zaxira nusxadan tiklash
explanation: Pul to‘lash fayllar ochilishiga kafolat bermaydi, kengaytmani o‘zgartirish shifrlangan faylni ochmaydi, monitor almashtirish esa diskka ta'sir qilmaydi. Faqat hujum yetib bormagan toza zaxira nusxa ma'lumotlarni kafolatli qaytaradi.
:::

## Vazifa 3: Mudofaachilar shubhali faylni qanday xavfsiz tahlil qiladi?

Haqiqiy zararli faylni tekshirayotgan kiber izquvar uni hech qachon o‘zining ishchi kompyuterida ikki marta bosib ishga tushirmaydi! Buning o‘rniga xavfsizlik mutaxassislari ikkita xavfsiz yondashuvdan foydalanishadi: **[[statik-tahlil]]** va **[[qumdon]] (Sandbox)** ichida dinamik tahlil.

**Statik tahlil** — bu faylni *umuman ishga tushirmasdan* tekshirishdir. Bunda izquvar quyidagilarni ko‘radi:
1. Faylning haqiqiy turi (`file` buyrug‘i va [[sehrli-baytlar]]).
2. Faylning kriptografik barmoq izi — [[sha256]] va MD5 [[xesh|xeshi]]. Xeshni xavfsizlik bazalarida tekshirib, bu fayl ilgari ma'lum bo‘lgan zararli dasturmi-yo‘qmi darhol bilish mumkin.
3. Fayl ichidagi oddiy o‘qiladigan matnlar (`strings` buyrug‘i) — ba'zan u yerda zararli domenlar, IP manzillar yoki fayl yo‘llari ko‘rinib qoladi.

**Dinamik tahlil** esa faqat maxsus yopiq muhit — [[qumdon]] (internetdan va asosiy kompyuterdan ajratilgan virtual mashina) ichida o‘tkaziladi. Qumdon ichida fayl nima qilishi (qaysi fayllarni yaratishi, qaysi manzilga ulanishga urinishi) xavfsiz kuzatiladi, so‘ngra qumdon butunlay tozalab tashlanadi.

Boshlovchilarning eng xavfli xatosi — «mening kompyuterimda antivirus bor, shubhali faylni ochib ko‘rsam hech narsa qilmaydi» deb o‘ylashdir. Yangi yaratilgan zararli dasturni antivirus hali tanimasligi mumkin. Hech qachon shubhali faylni o‘z kompyuteringizda ishga tushirmang!

::steps
- title: 1. Ishga tushirmang
  body: Shubhali faylni hech qachon asosiy kompyuterda ochmang va bosmang.
- title: 2. Statik tahlil qiling
  body: Avval fayl turi (file), xeshi (sha256sum) va ichidagi satrlarni (strings) tekshiring.
- title: 3. Xeshni bazada tekshiring
  body: Fayl xeshini xavfsizlik hamjamiyati ma'lumotlar bazasi bilan solishtiring.
- title: 4. Zarur bo‘lsa qumdonda kuzating
  body: Faqat tajribali mutaxassislar yopiq virtual qumdon ichida fayl xulqini sinaydi.
::end

:::simpler
Statik tahlil — shubhali xatni ochmasdan rentgen apparatidan o‘tkazishga o‘xshaydi. Qumdon esa portlovchi moddani qalin temir laboratoriya ichida masofadan sinashga o‘xshaydi.
:::

:::question
prompt: Statik tahlilning dinamik (qumdon) tahlilidan asosiy farqi nimada?
options:
  - Statik tahlilda shubhali fayl umuman ishga tushirilmaydi — faqat uning turi, xeshi va ichki matni tekshiriladi
  - Statik tahlil faqat telefonlarda bajariladi
  - Dinamik tahlil paytida kompyuter elektrdan uzib qo‘yiladi
  - Statik tahlil faylni darhol o‘chirib tashlaydi
answer: Statik tahlilda shubhali fayl umuman ishga tushirilmaydi — faqat uning turi, xeshi va ichki matni tekshiriladi
explanation: Statik tahlil eng birinchi va xavfsiz qadam bo‘lib, fayl kodini bajarmasdan uning barmoq izi (xesh), turi va ichidagi matn satrlarini o‘rganadi. Dinamik tahlil esa faylni ajratilgan qumdonda ishga tushirib kuzatadi.
:::

## Vazifa 4: Amaliyot — `file` va `sha256sum` bilan barmoq izi olish

Endi o‘ng tomondagi terminalda xavfsiz o‘quv mashqini bajaramiz. Biz haqiqiy zararli kod emas, balki tahlil mashqi uchun oddiy matnli sinov fayli (`namuna.bin`) yaratamiz va uning turini hamda noyob xeshini tekshiramiz.

Eslab qoling: ikkita faylning nomi har xil bo‘lsa ham (`hisobot.exe` va `oyin.exe`), agar ichidagi baytlar bir xil bo‘lsa, ularning [[sha256]] xeshi harfma-harf bir xil chiqadi! Shu sababli kiber izquvarlar zararli fayllarni nomiga qarab emas, aynan xeshiga qarab butun tarmoqdan qidirishadi va bloklashadi.

Quyidagi buyruqlar natijasini kuzating:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "URL=http://sinov-c2.example/ping" > namuna.bin
    note: xavfsiz o‘quv namunasi yaratildi
  - cmd: echo "NOTE=statik tahlil namunasi" >> namuna.bin
    note: ikkinchi qator qo‘shildi
  - cmd: file namuna.bin
    out: "namuna.bin: ASCII text"
    note: nom .bin bo‘lsa ham, haqiqiy turi ASCII matn
  - cmd: sha256sum namuna.bin
    out: 4f8d357a1fa228451137c7a4517e8b24830cfcadb47f60510ced7a88a81f000b  namuna.bin
    note: faylning noyob SHA-256 barmoq izi olindi
::end

Ko‘rib turganingizdek, fayl nomi `.bin` bilan tugasa ham `file` buyrug‘i uning ichidagi baytlarni tekshirib `ASCII text` ekanini aytdi, `sha256sum` esa uning 64 belgili noyob barmoq izini chiqardi. Haqiqiy hodisada agar xodim `hisobot.pdf` deb yuborgan faylga `file` buyrug‘i `ELF executable` yoki `PE32 executable` deb javob bersa, bu uning kengaytmasi soxtalashtirilganini bir soniyada isbotlaydi. Boshlovchilar ko‘p qiladigan xato — fayl xeshini boshqalarga aytganda faqat boshidagi 4-5 belgisini yozib qoldirishdir; to‘liq tekshiruv uchun doim barcha 64 belgini saqlab oling va asl faylni asosiy kompyuterda ishga tushirmasdan tekshiring.

:::simpler
Fayl nomini o‘zgartirish kiyim almashtirishga o‘xshaydi, lekin `sha256sum` barmoq izi o‘zgarmaydi. Izquvar faylni aynan shu xeshi orqali taniydi.
:::

:::terminal-task
instruction: Terminalda `echo "URL=http://sinov-c2.example/ping" > namuna.bin` va `echo "NOTE=statik tahlil namunasi" >> namuna.bin` buyruqlari bilan o‘quv namunasini yarating, so‘ng `file namuna.bin` va `sha256sum namuna.bin` buyruqlarini bajaring.
matchCommand: ^sha256sum\s+namuna\.bin$
checkFile: ~/namuna.bin
:::

## Vazifa 5: MD5, SHA-256 va `strings` bilan buzilish belgilarini (IOC) topish

Xavfsizlik hisobotlarida [[buzilish-belgisi]] (IOC — Indicator of Compromise) sifatida ko‘pincha uchta narsa beriladi: faylning xeshlari (SHA-256 va ba'zan eski tizimlar uchun MD5), shubhali domenlar (`sinov-c2.example`) va IP manzillar.

Nima uchun mudofaachilar `strings` buyrug‘ini yaxshi ko‘rishadi? Haqiqiy ikkilik (binary) dastur faylini `cat` bilan ochsangiz, ekranda tushunarsiz belgilar chiqadi. `strings` buyrug‘i esa fayl ichidan faqat inson o‘qiy oladigan (kamida 4 belgili) ASCII matn satrlarini ajratib beradi. Ko‘pincha zararli dastur mualliflari ichida qoldirgan server manzili, xato xabari yoki yaratiladigan fayl nomi aynan `strings` orqali ko‘rinib qoladi.

Keling, `namuna.bin` faylining MD5 xeshini olib, so‘ng `strings` va `grep` quvuri bilan ichidagi domen manzilini topamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: md5sum namuna.bin
    out: d5c8f612323b2eff77cb858b6e6c31b7  namuna.bin
    note: 32 belgili MD5 xesh hisoblandi
  - cmd: strings namuna.bin | grep example
    out: URL=http://sinov-c2.example/ping
    note: faylni ishga tushirmasdan turib ichidagi URL topildi!
::end

Yangi boshlovchilar e'tibor berishi kerak bo‘lgan texnik fakt: eski **MD5** algoritmi bugun xavfsizlikda ishonchli hisoblanmaydi (chunki bir xil MD5 beradigan ikki xil fayl yasash — to‘qnashuv topish mumkin). Shuning uchun asosiy standart har doim **SHA-256** dir; MD5 faqat eski qidiruv bazalari bilan solishtirish uchun qo‘shimcha sifatida ko‘riladi. Bundan tashqari, `strings` hamma zararli fayllarda ham ochiq matn bermasligi mumkin, chunki ba'zi hujumchilar matnni shifrlab qo‘yadi — shuning uchun statik tahlil qumdon tahlili bilan to‘ldiriladi.

:::simpler
`strings` buyrug‘i yopiq qora quti ichidan faqat tushunarli so‘zlar va veb-manzillarni terib chiqaradigan magnitga o‘xshaydi — qutini ishga tushirish shart emas.
:::

:::terminal-task
instruction: Terminalda `md5sum namuna.bin` buyrug‘ini bajaring, so‘ng `strings namuna.bin | grep example` quvuri bilan fayl ichidagi domen qatorini ajratib oling.
matchCommand: (?:^|\|\s*)grep\s+['"]?example['"]?$
checkFile: ~/namuna.bin
:::

## Vazifa 6: Zararli dasturlardan kundalik himoyalanishning 5 qatlami

Zararli dastur turlarini bilish — yarim g‘alaba; ikkinchi yarmi — ularning qurilmangizga kirish yo‘lini yopishdir. Yaxshi mudofaa hech qachon bitta dasturga (masalan, faqat antivirusga) tayanmaydi. U «chuqur mudofaa» (defense in depth), ya'ni bir nechta mustaqil qatlamdan iborat bo‘ladi:

1. **O‘z vaqtida [[yangilanish]]**: operatsion tizim va brauzerni yangilab turish tarmoq qurtlari (worm) foydalanadigan zaifliklarni yopadi.
2. **Ehtiyotkor yuklab olish**: dasturlarni faqat rasmiy sayt yoki [[rasmiy-dokon]] dan olish, chatdan kelgan `.exe`, `.apk` va makrosli hujjatlarni ochmaslik troyan va viruslar yo‘lini to‘sadi.
3. **Minimal huquqlar**: kundalik ishda administrator (`root`) huquqisiz oddiy hisobdan foydalanish zararli dasturning butun tizimni egallashini qiyinlashtiradi.
4. **Oflayn [[zaxira-nusxa]]**: muhim fayllarning kompyuterdan uzilgan nusxasini saqlash tovlamachi dastur (ransomware) tahdidini puchga chiqaradi.
5. **Kuzatuv va antivirus**: tizimning ichki himoya dasturini hech qachon o‘chirmaslik — ko‘p «bepul o‘yin» saytlari ataylab «antivirusni vaqtincha o‘chiring» deb yozadi, bu esa yuz foiz troyan belgisidir!

Yangi boshlovchilar qiladigan eng xavfli xato — bepul dastur o‘rnatish uchun antivirusni o‘z qo‘li bilan o‘chirib qo‘yishdir. Halol dastur sizdan hech qachon himoyani o‘chirishni so‘ramaydi.

::diagram flow
- Qatlam 1: Rasmiy manba va fayl kengaytmasini tekshirish
- Qatlam 2: Tizim va brauzerni muntazam yangilash
- Qatlam 3: Antivirusni yoqiq saqlash va oddiy foydalanuvchi huquqi
- Qatlam 4: Oflayn zaxira nusxa (ransomware ga qarshi)
::end

:::simpler
Himoya qatlamlari qishki kiyimga o‘xshaydi: bitta yupqa ko‘ylak o‘rniga bir necha qatlam kiysangiz, shamol biridan o‘tsa ham keyingisi sizni sovuqdan saqlab qoladi.
:::

:::question
prompt: Biror saytdan yuklab olingan «bepul dastur» yo‘riqnomasida «O‘rnatishdan oldin antivirusni vaqtincha o‘chirib qo‘ying» deb yozilgan bo‘lsa, bu nimani bildiradi?
options:
  - Dastur juda sifatli va tez ishlashi uchun antivirus xalaqit berayotganini
  - Fayl ichida antivirus bloklaydigan troyan yoki boshqa zararli dastur borligi ehtimoli juda yuqoriligini
  - Antivirus faqat ertalab ishlashini
  - Kompyuteringizda qattiq disk to‘lib qolganini
answer: Fayl ichida antivirus bloklaydigan troyan yoki boshqa zararli dastur borligi ehtimoli juda yuqoriligini
explanation: Ishonchli rasmiy dasturlar foydalanuvchidan antivirusni o‘chirishni talab qilmaydi. Bunday ko‘rsatma ko‘pincha qaroqchi saytlarda tarqatiladigan troyan va parol o‘g‘irlovchi dasturlarni himoyadan o‘tkazish uchun yoziladi.
:::

## Vazifa 7: Kichik ish — «Kutilmagan hisob-faktura» faylini statik tahlil qilish

Maktab buxgalteriyasiga noma'lum manzildan `tolov_jadval.pdf.exe` nomli fayl keldi. Xodim uni ochmasdan sizga (kiber izquvarga) yubordi. Siz faylni ishga tushirmasdan statik tahlil o‘tkazdingiz va quyidagi natijalarni oldingiz:
- **`file` natijasi**: `PE32 executable (Windows dasturi)` — ya'ni u PDF emas, haqiqiy ishga tushadigan dastur.
- **`sha256sum` natijasi**: xavfsizlik ma'lumotlar bazasida bu xesh ma'lum **troyan + josus dastur** (parol o‘g‘irlovchi) oilasiga tegishli ekani chiqdi.
- **`strings` natijasi**: fayl ichida `http://yigish-panel.example/upload` manzili va `browser_passwords` satri topildi.

::scene monitor
title: Statik tahlil hisoboti
time: "15:10"
metric: Fayldan topilgan IOC (buzilish belgilari)
from: 1
to: 4
alert: "Xavf: soxta .pdf.exe, ma'lum troyan xeshi va yigish-panel.example manzili"
action: Fayl karantinga olindi, domen va xesh tarmoq himoyasida bloklandi
result: Hech bir kompyuter zararlanmadi, parollar xavfsiz qoldi.
::end

Ko‘rib turganingizdek, faylni bir marta ham ishga tushirmasdan turib uning haqiqiy turini (troyan va josus dastur), maqsadini (brauzer parollarini o‘g‘irlash) va tarmoq [[buzilish-belgisi|IOC]] sini (`yigish-panel.example`) aniq topdingiz. Endi xavfsizlik jamoasi uchta tezkor himoya chorasini ko‘rishi mumkin: birinchidan, bu SHA-256 xeshini barcha kompyuterlardagi himoya tizimiga kiritib faylni bloklaydi; ikkinchidan, `yigish-panel.example` domeniga chiquvchi barcha so‘rovlarni tarmoq devorida yopadi; uchinchidan, pochta loglaridan xuddi shu fayl boshqa xodimlarga ham kelgan-kelmaganini tekshirib chiqadi. Bundan tashqari, buxgalteriya xodimining ehtiyotkorligi va faylni ochmasdan xavfsizlik jamoasiga topshirgani tufayli butun muassasa moliyaviy va ma'lumot yo‘qotishidan saqlanib qolgani alohida qayd etiladi.

:::simpler
Bu kichik ishda izquvar faylni ochmasdan turib uni to‘liq fosh etdi: nomi PDF, ichi Windows dasturi, xeshi ma'lum troyan, ichida esa begona server manzili yozilgan.
:::

:::question
prompt: Yuqoridagi kichik ishda faylni ishga tushirmasdan topilgan `http://yigish-panel.example/upload` manzili va faylning SHA-256 xeshi mudofaachilar uchun nima sifatida ishlatiladi?
options:
  - Yangi o‘quv sayti reklamasi sifatida
  - Butun tarmoq bo‘ylab shu tahdidni qidirish va bloklash uchun buzilish belgilari (IOC) sifatida
  - Kompyuter ekranini bezash uchun fon rasmi sifatida
  - Xodimning parolini tiklash kodi sifatida
answer: Butun tarmoq bo‘ylab shu tahdidni qidirish va bloklash uchun buzilish belgilari (IOC) sifatida
explanation: Fayl xeshi va uning aloqa qiladigan zararli domeni IOC (Indicator of Compromise) hisoblanadi. Himoyachilar bu belgilarni antivirus va tarmoq devoriga kiritib, boshqa kompyuterlarni ham shu hujumdan himoya qiladilar.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Endi siz zararli dasturlarning asosiy besh turini aniq farqlaysiz va kiber izquvarlar shubhali fayllarni asosiy tizimga xavf solmasdan qanday tekshirishini amalda ko‘rdingiz. Bu bilimlar sizga ham o‘z qurilmalaringizni to‘g‘ri himoya qilishda, ham kelajakda tahlilchi sifatida shubhali fayllar bilan xavfsiz ishlashda yordam beradi.

Eslab qolishingiz kerak bo‘lgan asosiy qoidalar:
- **Besh asosiy tur**: [[virus]] (halol faylga yopishadi), [[qurt-dastur|tarmoq qurti]] (zaiflik orqali o‘zi tarqaladi), [[troyan]] (foydali dastur niqobida kiradi), [[tovlamachi-dastur]] (fayllarni shifrlab pul so‘raydi), [[josus-dastur]] (jim ishlab parol va ma'lumot o‘g‘irlaydi).
- **Xavfsiz tahlil qoidasi**: shubhali faylni hech qachon asosiy kompyuterda ishga tushirmang. Avval [[statik-tahlil]] (`file`, `sha256sum`, `strings`), zarur bo‘lsa ajratilgan yopiq [[qumdon]] ishlatiladi.
- **SHA-256 ustunligi**: faylning noyob barmoq izi sifatida MD5 o‘rniga har doim 64 belgili SHA-256 xeshi asosiy standart hisoblanadi.
- **Ko‘p qatlamli himoya**: rasmiy manba, o‘z vaqtida yangilanish, antivirusni o‘chirmaslik va kompyuterdan uzilgan oflayn zaxira nusxa.

Keyingi yakuniy darsda esa barcha loglarni va topilgan buzilish belgilarini yagona vaqt chizig‘iga birlashtirib, butun hujum zanjirini tiklashni o‘rganasiz.

::compare
leftTitle: Tahdid turi
rightTitle: Eng asosiy himoya
rows:
  - label: Tarmoq qurti (Worm)
    left: Zaiflik orqali avtomatik tarqalish
    right: O‘z vaqtida tizim yangilanishi va firewall
    diff: true
  - label: Troyan (Trojan)
    left: Soxta bepul o‘yin yoki hujjat niqobi
    right: Faqat rasmiy do‘kon va kengaytmani tekshirish
    diff: true
  - label: Tovlamachi dastur
    left: Barcha fayllarni shifrlab bloklash
    right: Kompyuterdan uzilgan oflayn zaxira nusxa
    diff: true
::end

:::simpler
Har bir zararli dasturning o‘z zaif tomoni bor: qurt yangilanishdan, troyan hushyor ko‘zdan, tovlamachi dastur esa oflayn zaxira nusxadan qo‘rqadi.
:::

:::question
prompt: Quyidagi ta'riflardan qaysi biri «Troyan» va «Josus dastur» o‘rtasidagi farqni to‘g‘ri ifodalaydi?
options:
  - Troyan o‘zini foydali dastur qilib ko‘rsatib tizimga kirish usulini bildiradi, josus dastur esa tizimda jim ishlab parol va ma'lumotlarni yashirincha yig‘ib uzatadi
  - Troyan faqat kompyuter sichqonchasini buzadi, josus dastur esa faqat fayllarni shifrlab pul so‘raydi
  - Ikkalasi ham foydali tizim yangilanishlaridir
  - Troyan hech qachon foydalanuvchi harakatisiz ham kirmaydi va hech qanday zarar yetkazmaydi
answer: Troyan o‘zini foydali dastur qilib ko‘rsatib tizimga kirish usulini bildiradi, josus dastur esa tizimda jim ishlab parol va ma'lumotlarni yashirincha yig‘ib uzatadi
explanation: Fayllarni shifrlab pul talab qiladigan dastur tovlamachi dastur (ransomware) deyiladi. Troyan foydali narsa niqobida kirib keladi, josus dastur (spyware) esa orqa fonda bildirmasdan parol va yozishmalarni kuzatib yuboradi.
:::
