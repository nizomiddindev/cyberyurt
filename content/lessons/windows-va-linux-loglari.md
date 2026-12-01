---
id: windows-va-linux-loglari
title: Windows va Linux loglari
pathId: kiber-izquvar
pathTitle: Kiber izquvar
pathOrder: 6
moduleId: dalillar
moduleTitle: Dalillarni o‘qish
moduleOrder: 1
lessonOrder: 3
prerequisites:
  - log-oqish
  - insidentga-javob
hasTerminal: true
---

## Senariy

Chorshanba kuni ertalab maktabning Linux serverida tunda noma'lum urinishlar bo‘lgani haqida ogohlantirish chiqdi. Tizim ma'muri loglar saqlanadigan standart yo‘lni ochib tekshirishni boshladi:

::scene path
path: /var/log/auth.log
notes:
  /: Ildiz katalog — Linux tizimidagi barcha fayllar shu yerdan boshlanadi
  var: O‘zgaruvchan tizim ma'lumotlari (jurnallar, keshlar) saqlanadigan papka
  log: Barcha tizim va xizmat jurnallari jamlanadigan asosiy katalog
  auth.log: Kirish, parol tekshiruvi va sudo harakatlari yoziladigan xavfsizlik jurnali
::end

Kiber izquvarning kundalik ishi — operatsion tizim qoldirgan yozuvlarni o‘qishdir. Linux serverlari matnli [[syslog]] fayllariga yozsa, Windows kompyuterlari raqamli [[voqea-identifikatori|Event ID]] kodlari bilan ishlaydi. Bu darsda ikkala tizimning odatiy log qatorlarini o‘qish va terminal buyruqlari bilan hujum izini ajratib olishni o‘rganasiz.

## Vazifa 1: Linux loglari qayerda turadi va syslog qatori qanday tuzilgan?

Linux operatsion tizimida deyarli barcha jurnallar `/var/log/` papkasida oddiy matn fayllari ko‘rinishida saqlanadi. Bu kiber izquvar uchun juda qulay, chunki ularni `cat`, `grep`, `cut`, `sort` kabi standart terminal buyruqlari bilan tezda tahlil qilish mumkin. Eng ko‘p tekshiriladigan Linux log fayllari:
- `/var/log/auth.log` (ba'zi tizimlarda `/var/log/secure`) — SSH kirishlari, noto‘g‘ri parollar va `sudo` orqali administrator huquqini olish urinishlari.
- `/var/log/syslog` (yoki `/var/log/messages`) — tizim xizmatlarining umumiy xabarlari va xatolari.
- `/var/log/nginx/access.log` (yoki apache) — veb-serverga kelgan barcha HTTP so‘rovlar.

Standart [[syslog]] qatori beshta qismdan iborat bo‘ladi:
`Nov 30 09:10:12 server1 sshd[1402]: Failed password for admin from 192.0.2.44`
1. **Vaqt belgisi**: `Nov 30 09:10:12` — voqea qachon sodir bo‘ldi.
2. **Xost nomi**: `server1` — qaysi kompyuterda bo‘ldi.
3. **Xizmat va jarayon ID**: `sshd[1402]` — qaysi dastur yozdi (SSH masofaviy kirish xizmati).
4. **Voqea matni**: `Failed password for admin` — nima bo‘ldi.
5. **Manba IP**: `192.0.2.44` — qaysi manzildan keldi.

Yangi boshlovchilar ko‘p qiladigan xato — `/var/log/` ichidagi faqat bitta faylga qarab «hujum yo‘q ekan» deb xulosa qilishdir. Veb-hujum `access.log` da ko‘rinadi, SSH [[brute-force]] esa `auth.log` da qayd etiladi; shuning uchun izquvar har doim hodisa turiga mos jurnalni tanlaydi.

::diagram tree
id: linux-logs
title: Linux /var/log/ asosiy jurnallari
description: Qaysi muammoni tekshirish uchun qaysi log faylini ochish kerakligini biling.
children:
  - id: auth-log
    title: /var/log/auth.log
    description: SSH kirish urinishlari, Failed/Accepted password va sudo buyruqlari.
  - id: syslog-file
    title: /var/log/syslog
    description: Tizim xizmatlarining ishga tushishi, to‘xtashi va umumiy ogohlantirishlari.
  - id: web-log
    title: /var/log/nginx/access.log
    description: Saytga kelgan IP manzillar, ochilgan sahifalar va HTTP javob kodlari.
::end

:::simpler
Linuxning `/var/log/` papkasi maktab qorovulining daftarchalar javoniga o‘xshaydi: eshikdan kirganlar bitta daftarda (`auth.log`), saytga kirganlar boshqa daftarda (`access.log`) yoziladi.
:::

:::question
prompt: Linux serverida SSH orqali noto‘g‘ri parol terish (brute-force) va `sudo` ishlatilishi odatda qaysi log faylida qayd etiladi?
options:
  - /home/ali/rasmlar.txt
  - /tmp/ekran.png
  - /var/log/auth.log
  - /etc/wallpaper.jpg
answer: /var/log/auth.log
explanation: Kirish, autentifikatsiya va administrator huquqlari (sudo) Linux tizimida `/var/log/auth.log` (yoki ba'zi Linux tizimlarida `/var/log/secure`) jurnalida saqlanadi.
:::

## Vazifa 2: Linux auth.log qatorlarini terminalda filtrlash

Haqiqiy Linux serverida `auth.log` fayli kuniga minglab qator bilan to‘lishi mumkin. Izquvar undan avval `Failed` (muvaffaqiyatsiz kirish) va `Accepted` (muvaffaqiyatli kirish) qatorlarini ajratib oladi.

Agar bitta IP manzildan bir necha soniya ichida o‘nlab `Failed` qatori kelib, ketidan aynan o‘sha IP dan `Accepted` qatori chiqsa — bu eng xavfli holat: hujumchi parolni topishga muvaffaq bo‘lgan. Agar faqat `Failed` qatorlari bo‘lib, `Accepted` boshqa ishonchli IP dan bo‘lsa, demak hujum to‘xtatilgan, lekin o‘sha hujumchi IP ni bloklash va parol siyosatini tekshirish kerak.

Keling, o‘ng tomondagi terminalda soddalashtirilgan `auth.log` faylini yaratib, `grep` yordamida xato kirish qatorlarini ajratib ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "Nov 30 09:10 sshd Failed 192.0.2.44" > auth.log
    note: birinchi xato kirish qatori yozildi
  - cmd: echo "Nov 30 09:11 sshd Failed 192.0.2.44" >> auth.log
    note: ikkinchi xato kirish qatori qo‘shildi
  - cmd: echo "Nov 30 09:12 sshd Accepted 192.0.2.10" >> auth.log
    note: qonuniy kirish qatori qo‘shildi
  - cmd: grep Failed auth.log
    out: |-
      Nov 30 09:10 sshd Failed 192.0.2.44
      Nov 30 09:11 sshd Failed 192.0.2.44
    note: faqat muvaffaqiyatsiz urinishlar ajratildi
::end

Boshlovchilarning odatiy xatosi — katta-kichik harfga e'tibor bermasdan `grep failed auth.log` deb yozishdir. Standart `grep` katta-kichik harflarni farqlaydi (`Failed` != `failed`), shuning uchun ishonchli qidirishda `-i` bayrog‘ini (`grep -i failed auth.log`) ishlatish foydali. Shuningdek, natijada chiqqan qatorlarni `-n` bayrog‘i bilan qator raqami bilan birga ko‘rsangiz, keyinchalik o‘sha qatorning atrofidagi voqealarni topish ancha osonlashadi. Himoyalanish uchun takroriy `Failed` urinishlar kelgan tashqi IP manzillarni bloklash va SSH da oddiy parol o‘rniga kalitli kirishdan foydalanish tavsiya etiladi. Endi amaliyotda buni o‘zingiz bajarib ko‘ring.

:::simpler
`grep Failed auth.log` minglab yozuvlar ichidan faqat «eshikni noto‘g‘ri kalit bilan ochishga urindi» degan qatorlarni bir zumda chiqarib beradi.
:::

:::terminal-task
instruction: Terminalda `echo "Nov 30 09:10 sshd Failed 192.0.2.44" > auth.log`, `echo "Nov 30 09:11 sshd Failed 192.0.2.44" >> auth.log` va `echo "Nov 30 09:12 sshd Accepted 192.0.2.10" >> auth.log` buyruqlari bilan log yarating, so‘ng `grep Failed auth.log` buyrug‘ini bajaring.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?[Ff]ailed['"]?\s+auth\.log$
checkFile: ~/auth.log
:::

## Vazifa 3: Windows Event Log va eng muhim Event ID kodlari

Windows operatsion tizimida hodisalar **Event Viewer** (Hodisalar ko‘ruvchisi) dasturida uchta asosiy bo‘limda saqlanadi: **Security** (Xavfsizlik), **System** (Tizim) va **Application** (Ilovalar). Kiber izquvarlar birinchi navbatda **Security** jurnalini tekshirishadi.

Windows loglarining o‘ziga xosligi — har bir hodisa turiga aniq raqamli [[voqea-identifikatori]] (Event ID) berilganidir. Butun dunyo xavfsizlik tahlilchilari beshta asosiy raqamni yoddan bilishadi:
- **4624** — Muvaffaqiyatli tizimga kirish (Account successfully logged on).
- **4625** — Muvaffaqiyatsiz kirish urinishi (Account failed to log on) — brute-force hujumida yuzlab marta takrorlanadi.
- **4672** — Administrator kabi maxsus huquqlar berilgan kirish (Special privileges assigned).
- **4688** — Yangi jarayon (dastur) ishga tushirildi (A new process has been created) — masalan, `cmd.exe` yoki noma'lum dastur.
- **4720** — Yangi foydalanuvchi hisobi yaratildi (A user account was created) — hujumchi o‘ziga yashirin zaxira hisob ochganda ko‘rinadi.

Yangi boshlovchilar ko‘p qiladigan xato — `4624` (kirish) yoki `4688` (jarayon) kodini ko‘rishi bilan «hujum bo‘libdi» deb vahimaga tushishdir. Oddiy foydalanuvchi ertalab ishga kelib kompyuterini yoqqanda ham `4624` va `4688` yoziladi. Uni xavfli qiladigan narsa — **kontekst**: tungi soat 03:00 da, o‘nlab `4625` dan keyin, begona IP dan kirish yoki g‘alati papkadan ishga tushgan dastur.

::compare
leftTitle: Windows Security Event ID
rightTitle: Nimani anglatadi?
rows:
  - label: "4624"
    left: Muvaffaqiyatli kirish
    right: Linuxdagi Accepted password ga o‘xshash
    diff: false
  - label: "4625"
    left: Xato kirish urinishi
    right: Linuxdagi Failed password ga o‘xshash
    diff: true
  - label: "4688"
    left: Yangi dastur ishga tushdi
    right: Qaysi .exe yoki buyruq bajarilganini ko‘rsatadi
    diff: true
  - label: "4720"
    left: Yangi hisob yaratildi
    right: Hujumchi yashirin hisob ochganda muhim belgi
    diff: true
::end

:::simpler
Windows Event ID raqamlari pochta indekslariga o‘xshaydi: uzun matnni o‘qib o‘tirmasdan, bitta `4625` raqamiga qarab «kimdir noto‘g‘ri parol teribdi» deb darhol bilasiz.
:::

:::question
prompt: Windows Security jurnalida bir necha daqiqa ichida yuzlab marta takrorlangan `4625` Event ID va undan keyin paydo bo‘lgan `4720` Event ID nimadan darak berishi mumkin?
options:
  - Kompyuter ekranining yorug‘ligi pasayib, keyin o‘z-o‘zidan yana oshganidan
  - Ko‘plab xato parollardan so‘ng yangi foydalanuvchi hisobi yaratilganidan
  - Tarmoqdagi printer qog‘ozi tugab qolib, keyin qayta qog‘oz solinganidan
  - Foydalanuvchi tizimdagi klaviatura tilini bir necha marta almashtirganidan
answer: Ko‘plab xato parollardan so‘ng yangi foydalanuvchi hisobi yaratilganidan
explanation: 4625 — muvaffaqiyatsiz kirish urinishi, 4720 esa yangi foydalanuvchi hisobi yaratilishini bildiradi. Bunday ketma-ketlik hujumchi parol topib kirgani va tizimda qolish uchun o‘ziga yangi hisob ochganini ko‘rsatishi mumkin.
:::

## Vazifa 4: Eksport qilingan Windows logini terminalda tahlil qilish

Amaliyotda tahlilchilar Windows Event Viewer dan jurnallarni CSV (vergul bilan ajratilgan matn) ko‘rinishida eksport qilib, Linux terminalida tez tahlil qilishadi. Sababi — `grep`, `cut`, `sort` va `uniq` yordamida minglab qatorni 2 soniyada saralash mumkin.

Keling, namuna sifatida `win_sec.csv` faylini yaratamiz. Undagi ustunlar: `vaqt,event_id,foydalanuvchi,manba_yoki_dastur`. Avval `4625` xato kirish qatorlarini topib, keyin 4-ustundagi IP manzilni ajratib olamiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: echo "09:10,4625,admin,192.0.2.44" > win_sec.csv
    note: 1-xato urinish (Event ID 4625)
  - cmd: echo "09:11,4625,admin,192.0.2.44" >> win_sec.csv
    note: 2-xato urinish
  - cmd: echo "09:12,4624,ali,192.0.2.10" >> win_sec.csv
    note: oddiy muvaffaqiyatli kirish (4624)
  - cmd: echo "09:13,4688,ali,cmd.exe" >> win_sec.csv
    note: yangi jarayon ishga tushdi (4688)
  - cmd: grep 4625 win_sec.csv
    out: |-
      09:10,4625,admin,192.0.2.44
      09:11,4625,admin,192.0.2.44
    note: faqat 4625 xato kirishlar ajratildi
::end

Bu yerda `grep 4625 win_sec.csv` orqali darhol `admin` hisobiga `192.0.2.44` manzilidan hujum bo‘layotganini ko‘rdik. `win_sec.csv` ning qolgan qatorlariga qarasangiz, soat `09:12` da `ali` foydalanuvchisi boshqa ishonchli manzildan (`192.0.2.10`) muvaffaqiyatli kirganini (`4624`) va `09:13` da `cmd.exe` ochganini (`4688`) ko‘rasiz. Ya'ni bitta faylning o‘zida ham hujum urinishi, ham oddiy foydalanuvchi harakati yonma-yon turibdi. Boshlovchilar e'tibor berishi kerak bo‘lgan narsa: agar `win_sec.csv` da boshqa ustunda ham `4625` soni (masalan, port raqami yoki jarayon ID) bo‘lishi mumkin bo‘lsa, aniqroq filtrlash uchun `,4625,` deb qidirish xato mosliklarni kamaytiradi. Himoyalanish uchun `admin` hisobida urinishlar chegarasini (account lockout) yoqish, murakkab parol qo‘yish va takroriy `4625` ogohlantirishlari kelganda masofaviy kirish portlarini cheklash zarur. Shuningdek, muhim serverlarda xavfsizlik jurnallari markaziy xavfsiz serverga nusxalanib borishi kerak.

:::simpler
Windows logini CSV ga chiqarib `grep` bilan qidirish — qalin daftardan faqat qizil belgi qo‘yilgan qatorlarni bir klikda ajratib olishga o‘xshaydi.
:::

:::terminal-task
instruction: Terminalda `echo "09:10,4625,admin,192.0.2.44" > win_sec.csv`, `echo "09:11,4625,admin,192.0.2.44" >> win_sec.csv`, `echo "09:12,4624,ali,192.0.2.10" >> win_sec.csv` va `echo "09:13,4688,ali,cmd.exe" >> win_sec.csv` buyruqlarini bajaring, so‘ng `grep 4625 win_sec.csv` buyrug‘ini ishga tushiring.
matchCommand: ^grep\s+(?:-[incv]+\s+)*['"]?,?4625,?['"]?\s+win_sec\.csv$
checkFile: ~/win_sec.csv
:::

## Vazifa 5: Quvur bilan hujumchi IP manzillarini ajratib olish

Yuzlab `4625` qatori chiqqanda, sizga hamma qatorlarni birma-bir o‘qish emas, balki **aynan qaysi noyob IP manzillar** hujum qilayotgani ro‘yxati kerak bo‘ladi. Buning uchun [[quvur]] (`|`) yordamida to‘rtta buyruqni birlashtiramiz:
1. `grep 4625 win_sec.csv` — faqat xato kirish qatorlarini ajratadi.
2. `cut -d , -f 4` — vergul bilan ajratilgan 4-ustunni (IP manzilni) kesib oladi.
3. `sort` — bir xil IP manzillarni yonma-yon tizadi.
4. `uniq` — takrorlarni olib tashlab, har bir hujumchi IP ni bir martadan chiqaradi.

Natijani terminalda ko‘ramiz:

::scene terminal
prompt: ali@yurt:~$
title: yurt
lines:
  - cmd: grep 4625 win_sec.csv | cut -d , -f 4 | sort | uniq
    out: 192.0.2.44
    note: barcha xato urinishlar bitta IP manzildan kelgani aniqlandi
::end

Bu bitta qatorli buyruq SOC tahlilchilarining eng sevimli vositasidir: xoh 5 qator bo‘lsin, xoh 50 000 qator — natija bir zumda toza ro‘yxat bo‘lib chiqadi. Agar har bir IP manzil necha marta xato kirish qilganini ham bilmoqchi bo‘lsangiz, `uniq` o‘rniga `uniq -c` yozasiz — u har bir IP yoniga uning takrorlanish sonini qo‘yib chiqaradi. Boshlovchilar tez-tez qiladigan xato — `cut` dan keyin `sort` ni tashlab, to‘g‘ridan-to‘g‘ri `uniq` yozishdir. Eslang: `uniq` faqat yonma-yon turgan bir xil qatorlarni birlashtiradi, shuning uchun `sort` doim undan oldin kelishi shart. Endi bu quvurni terminalda o‘zingiz ishga tushiring.

:::simpler
`grep | cut | sort | uniq` — bu to‘rt bosqichli elak: avval xatolarni ajratadi, keyin faqat IP ni kesib oladi, so‘ng bir xillarini yonma-yon qo‘yadi va oxirida har bir IP dan bitta qoldiradi.
:::

:::terminal-task
instruction: Terminalda `grep 4625 win_sec.csv | cut -d , -f 4 | sort | uniq` quvurini bajarib, xato kirishlar kelgan noyob IP manzilni ajratib oling.
matchCommand: (?:^|\|\s*)uniq(?:\s+-[cdui]+)?$
checkFile: ~/win_sec.csv
:::

## Vazifa 6: Oddiy shovqin va haqiqiy hujum izini farqlash

Haqiqiy kompyuter va server loglarida har kuni minglab «normal» yozuvlar bo‘ladi: foydalanuvchi bir marta parolida adashadi, yangilanish xizmati ishga tushadi, rejalashtirilgan zaxira nusxa olinadi. Bu oddiy faoliyat **fon shovqini (baseline noise)** deyiladi.

Izquvarning mahorati — normal holatni g‘ayritabiiy hodisadan ajratishdir. Buning uchun to‘rtta mezon ishlatiladi:
- **Chastota (soni)**: bir foydalanuvchi 2 marta parolda adashishi normal; 1 daqiqada 150 marta `Failed password` yoki `4625` chiqishi — [[brute-force]] hujumi.
- **Vaqt**: maktab xodimi kunduzi 10:00 da kirishi normal; o‘sha hisobga tungi soat 03:30 da xorijiy IP dan kirish — shubhali.
- **Ketma-ketlik**: ko‘p `4625` -> bitta `4624` -> darhol `4688` (`cmd.exe` yoki skript) -> `4720` (yangi hisob). Bu zanjir deyarli har doim haqiqiy buzilishni bildiradi.
- **Loglarning to‘satdan o‘chirilishi**: Windowsda `1102` (Audit log cleared) yoki Linuxda `auth.log` ning birdan bo‘shab qolishi hujumchi o‘z izini yashirishga uringanini ko‘rsatadi.

Yangi boshlovchilar ko‘pincha bitta xato qatorni ko‘rib vahima qilishadi yoki aksincha, log bo‘sh ekan deb xotirjam bo‘lishadi. Bo‘shab qolgan log fayli ham o‘ziga xos muhim [[buzilish-belgisi|buzilish belgisidir]].

::diagram flow
- Oddiy holat (baseline) qanday bo‘lishini biling
- Chastota va vaqtdagi keskin og‘ishlarni payqang
- Voqealar ketma-ketligini (4625 -> 4624 -> 4688 -> 4720) tekshiring
- Log o‘chirilgani (1102) yoki to‘xtaganini nazorat qiling
::end

:::simpler
Bir kishi kalitini bir marta adashtirib solsa — bu oddiy holat. Yarim tunda 100 ta kalit sinab ko‘rib, oxiri eshikni ochsa va kuzatuv kamerasini o‘chirsa — bu aniq hujum.
:::

:::question
prompt: Windows Security jurnalida `1102` (Audit log was cleared — xavfsizlik jurnali tozalandi) hodisasi kutilmaganda paydo bo‘lsa, bu izquvar uchun nimani anglatadi?
options:
  - Tizimda hech qanday xavf yo‘qligi va kompyuter to‘liq toza ekanini
  - Foydalanuvchi kompyuterga yangi o‘yin yoki grafik dastur o‘rnatganini
  - Tarmoq kartasi tezligi oshib, eski yozuvlar o‘z-o‘zidan siqilganini
  - Hujumchi o‘z izini yashirish uchun loglarni o‘chirgan bo‘lishi mumkinligini
answer: Hujumchi o‘z izini yashirish uchun loglarni o‘chirgan bo‘lishi mumkinligini
explanation: Xavfsizlik jurnalining kutilmaganda tozalanishi normal holat emas. Hujumchilar ko‘pincha tizimga kirgach o‘z izlarini yo‘qotish uchun loglarni o‘chirishadi, shuning uchun `1102` hodisasi jiddiy ogohlantirish sifatida tekshiriladi.
:::

## Vazifa 7: Kichik ish — Tungi server kirishini tekshirish

Quyidagi ikki logdan olingan parchalarni o‘qing va nima sodir bo‘lganini aniqlang:

**Linux (`/var/log/auth.log`):**
```text
Nov 30 02:14:01 maktab-srv sshd[901]: Failed password for root from 203.0.113.88
Nov 30 02:14:02 maktab-srv sshd[902]: Failed password for root from 203.0.113.88
Nov 30 02:14:03 maktab-srv sshd[903]: Failed password for admin from 203.0.113.88
Nov 30 02:14:05 maktab-srv sshd[904]: Accepted password for ustoz_test from 203.0.113.88
```

**Windows (`Security` jurnali, o‘sha tunda qo‘shni kompyuterda):**
```text
02:18:10, 4625, admin, 203.0.113.88
02:18:14, 4624, ustoz_test, 203.0.113.88
02:19:02, 4720, backup_hidden, ustoz_test tomonidan yaratildi
```

Dalillar aniq manzarani ochib beradi:
1. Tungi `02:14` da `203.0.113.88` IP manzilidan Linux serveriga ketma-ket `root` va `admin` parollari sinab ko‘rilgan (`Failed password`). Bu odatiy [[brute-force]] hujumidir.
2. `02:14:05` da o‘sha IP `ustoz_test` hisobiga kira olgan (`Accepted password`) — demak bu hisobning paroli juda zaif yoki oddiy so‘z bo‘lgan va ikki bosqichli himoya yoqilmagan.
3. To‘rt daqiqadan keyin (`02:18`) aynan shu IP Windows kompyuterida ham bir xil `ustoz_test` parolini ishlatib kirgan (`4624`) va bir daqiqadan so‘ng o‘zi uchun `backup_hidden` nomli yangi yashirin hisob yaratgan (`4720`).
4. Shuning uchun mudofaa chorasi to‘liq bo‘lishi shart: `203.0.113.88` ni bloklash, `ustoz_test` hisobini o‘chirish yoki parolini kuchaytirish, `backup_hidden` ruxsatsiz hisobini o‘chirish va ikkala mashinada boshqa o‘zgarishlar yo‘qligini tekshirish. Shuningdek, kelajakda bunday sinov (`test`) hisoblarini ishchi serverlarda ochiq qoldirmaslik va har bir hisob uchun alohida kuchli parol hamda 2FA qo‘llash zarur. Bu vaziyat bitta zaif parol ikkita alohida tizimni qanday xavfga qo‘yishini yaqqol ko‘rsatadi.

::steps
- title: 1. Hujumchi IP ni aniqladik
  body: Ikkala tizimda ham bitta manba — 203.0.113.88 qatnashgan.
- title: 2. Buzilgan hisobni topdik
  body: "ustoz_test hisobi zaif parol orqali ham Linux, ham Windowsda buzilgan."
- title: 3. Yashirin izni fosh etdik
  body: "Windowsda 4720 hodisasi bilan backup_hidden nomli ruxsatsiz hisob yaratilgan."
- title: 4. Darhol chora
  body: "203.0.113.88 ni bloklash, ustoz_test parolini almashtirish va backup_hidden hisobini o‘chirish."
::end

:::simpler
Bu kichik ishda Linux va Windows loglari bir-birini to‘ldirdi: hujumchi bitta zaif hisob orqali ikkala mashinaga kirgan va qayta kirish uchun o‘ziga yangi zaxira eshik (`backup_hidden`) ochib qo‘ygan.
:::

:::question
prompt: Yuqoridagi kichik ishda `ustoz_test` hisobining parolini almashtirishning o‘zi nima uchun yetarli emas?
options:
  - Hujumchi 4720 orqali `backup_hidden` nomli yangi hisob ochib qo‘ygan
  - Chunki Linux serverida `root` hisobining paroli ham o‘z-o‘zidan o‘chib ketgan
  - Chunki tungi soat 02:14 da maktab tarmog‘ida internet aloqasi butunlay uzilgan
  - Chunki Windowsdagi 4625 kodi eski parolni avtomatik qayta tiklab qo‘yadi
answer: Hujumchi 4720 orqali `backup_hidden` nomli yangi hisob ochib qo‘ygan
explanation: Faqat `ustoz_test` parolini o‘zgartirsangiz, hujumchi o‘zi yaratgan `backup_hidden` hisobi orqali tizimga bemalol qayta kirishi mumkin. Yo‘qotish (Eradication) bosqichida bu ruxsatsiz hisobni ham albatta o‘chirish kerak.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Siz endi ham Linux, ham Windows xavfsizlik jurnallarining asosiy tilini tushunasiz va terminalda ularni tezda saralay olasiz. Har qanday tizimda xavfsizlik hodisasi sodir bo‘lganda, birinchi o‘qiladigan hujjat aynan shu loglardir — ular tizim ichida kim, qachon va qanday harakat qilganini xolis yozib boradi.

Yodda saqlash kerak bo‘lgan asosiy nuqtalar:
- **Linux**: loglar `/var/log/` ichida oddiy matn shaklida saqlanadi; `auth.log` kirish urinishlari va `sudo` ni, `syslog` tizim xabarlarini, `access.log` esa veb so‘rovlarni yozadi.
- **Windows Event ID**: `4624` (kirish OK), `4625` (kirish xato), `4672` (maxsus huquqlar), `4688` (yangi jarayon), `4720` (yangi hisob yaratildi), `1102` (xavfsizlik jurnali tozalandi).
- **Quvur formulasi**: `grep` + `cut` + `sort` + `uniq` yordamida minglab qatordan hujumchi IP larni va xato urinishlarni bir necha soniyada ajratish mumkin.
- **Kontekst hal qiladi**: har bir qatorni alohida emas, vaqt, chastota va qo‘shni voqealar ketma-ketligi bilan birga baholang; bo‘shab qolgan log ham jiddiy signaldir.

Ushbu bilimlarni mustahkamlash uchun mashq bo‘limidagi log tahlili masalalarini ham yechib ko‘ring — ular sizga haqiqiy izquvarlik tezligini oshirishga yordam beradi.

::compare
leftTitle: Linux jurnallari
rightTitle: Windows Event Viewer
rows:
  - label: Format
    left: Oddiy matn fayllari (/var/log/)
    right: Tuzilgan hodisalar (Security, System, Application)
    diff: true
  - label: Xato kirish belgisi
    left: Failed password (auth.log)
    right: Event ID 4625 (Security)
    diff: true
  - label: Muvaffaqiyatli kirish
    left: Accepted password (auth.log)
    right: Event ID 4624 (Security)
    diff: true
::end

:::simpler
Linux loglari oddiy matnli kundalik, Windows loglari esa raqamli kodlar (4624, 4625, 4688, 4720) bilan belgilangan jadval. Ikkalasini o‘qiy olgan izquvar har qanday kompyuterda hujum izini topadi.
:::

:::question
prompt: Windows va Linux loglarini o‘qish bo‘yicha quyidagi juftliklardan qaysi biri to‘g‘ri mos keladi?
options:
  - "Linux Failed password = Windows 4720; Linux Accepted password = Windows 1102"
  - "Linux auth.log = rasmlar papkasi; Windows 4688 = parolni qayta tiklash"
  - "Linux Failed password = Windows 4625; Linux Accepted password = Windows 4624"
  - "Linux syslog = Windows antivirus litsenziyasi; Windows 4625 = dastur yangilash"
answer: "Linux Failed password = Windows 4625; Linux Accepted password = Windows 4624"
explanation: 4625 — muvaffaqiyatsiz kirish (`Failed password`), 4624 — muvaffaqiyatli kirish (`Accepted password`). 4720 yangi hisob yaratish, 4688 yangi jarayon ishga tushirish, 1102 esa jurnal tozalanganini bildiradi.
:::
