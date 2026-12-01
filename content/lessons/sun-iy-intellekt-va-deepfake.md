---
id: sun-iy-intellekt-va-deepfake
title: Sun'iy intellekt va deepfake
pathId: raqamli-hayot
pathTitle: Raqamli hayot
pathOrder: 5
moduleId: aldovlar
moduleTitle: Aldov va sun'iy intellekt
moduleOrder: 1
lessonOrder: 1
prerequisites:
  - fishingni-tanish
hasTerminal: false
---

## Senariy

Kechqurun uyda dars qilib o‘tirganingizda oilaviy guruhga akangizning akkauntidan emas, notanish raqamdan shoshilinch ovozli xabar keldi. Ovoz xuddi akangiznikiga o‘xshaydi:

::scene chat
title: Noma'lum raqam
subtitle: Ovozli xabar · 0:18
time: "20:15"
messages:
  - from: Noma'lum raqam
    text: "Ovozli xabar: «Ukajon, telefonim sinib qoldi, boshqa raqamdan yozyapman. Hozir yo‘lda qolib ketdim, darhol mana bu kartaga 400 000 so‘m tashlab yubor, hech kimga aytma!»"
  - from: Siz
    me: true
    text: Ovoz akamnikiga juda o‘xshaydi, lekin ohangi bir tekis va g‘alati. Avval akamning o‘z raqamiga qo‘ng‘iroq qilib tekshiraman.
  - from: Siz
    me: true
    text: Akam bilan gaplashdim — u uyda, telefoni ham joyida ekan. Bu sun'iy intellekt bilan yasab olingan soxta ovoz.
::end

Ilgari yaqin odamingizning ovozini eshitsangiz yoki videoda yuzini ko‘rsangiz, bunga to‘liq ishonar edingiz. Bugun esa [[sun-iy-intellekt]] qisqa audio parchasidan ham odamning ovozini nusxalay oladi. Bu darsda soxta ovoz, video va matnlarni qanday tanishni hamda ularni xotirjam tekshirish usullarini o‘rganasiz.

## Vazifa 1: Sun'iy intellekt va deepfake qanday ishlaydi?

[[sun-iy-intellekt]] (AI) — bu minglab rasm, audio va matn namunalaridan qonuniyat o‘rganadigan dasturlar majmuidir. Bu texnologiya tarjima qilish, darsga yordam berish va rasm chizish kabi foydali ishlarda keng qo‘llaniladi. Biroq firibgarlar ham aynan shu vositalardan foydalanib, odamlarni chalg‘ituvchi soxta ovoz va videolar yaratishga urinishadi. Bunday qalbaki tasvir yoki audio [[deepfake]] deb ataladi.

Jarayon bosqichma-bosqich sodir bo‘ladi. Avval hujumchi ijtimoiy tarmoqdagi ochiq sahifalardan biror kishining qisqa videosi, ovozli xabari yoki bir nechta suratini yig‘adi. Keyin bu materiallarni maxsus dasturga kiritadi. Dastur insonning yuz tuzilishi, lab harakati va ovoz tembrini tahlil qilib, o‘sha odam aslida hech qachon aytmagan gapni gapirayotgandek yangi fayl yaratadi. Masalan, ochiq kanalga joylangan 20 soniyalik tabrik videosi firibgarga sizning ovozingizga o‘xshash namuna tayyorlash uchun yetarli bo‘lishi mumkin.

Yangi boshlovchilar ko‘p qiladigan xato — «agar ko‘zim bilan videoda ko‘rsam yoki qulog‘im bilan ovozini eshitsam, demak bu mutlaq haqiqat» deb o‘ylashdir. Hozirgi texnologiyalar sharoitida bu qoida endi yetarli emas. Himoyalanishning birinchi qadami — ochiq profillarda o‘zingiz va yaqinlaringizning ortiqcha video hamda ovozli yozuvlarini begonalarga ochiq qoldirmaslik va kutilmagan shoshilinch iltimoslarga darhol ishonmaslikdir.

::diagram flow
- Ochiq profildan video yoki ovoz namunasi olinadi
- Sun'iy intellekt yuz va ovoz xususiyatlarini o‘rganadi
- Yangi soxta matn yoki ssenariy kiritiladi
- Qalbaki audio yoki video (deepfake) yaratiladi
- Firibgar uni shoshilinch iltimos bilan yuboradi
::end

:::simpler
Deepfake — bu rassom sizning suratingizga qarab niqob yasab, boshqa odamga kiygizib qo‘yishiga o‘xshaydi. Uzoqdan qaraganda xuddi sizdek ko‘rinadi, lekin aslida gapirayotgan odam siz emassiz.
:::

:::question
prompt: Firibgar deepfake yoki ovoz klonini yaratish uchun dastlabki materialni ko‘pincha qayerdan oladi?
options:
  - Faqat telefonning SIM-kartasini jismonan chiqarib olish orqali
  - Kompyuter monitorining rang va yorug‘lik sozlamalaridan
  - Ochiq ijtimoiy tarmoq profillaridagi video, rasm va ovozli yozuvlardan
  - Internet provayderining tarmoq quvvati va elektr hisoblagichidan
answer: Ochiq ijtimoiy tarmoq profillaridagi video, rasm va ovozli yozuvlardan
explanation: SIM-kartani qo‘lga kiritish shart emas, monitor yorug‘ligi yoki elektr hisoblagichi esa ovoz va yuz ma'lumotlarini saqlamaydi. Hujumchilar ko‘pincha ochiq kanallar, storislar va profillarga joylangan oddiy video hamda audio yozuvlarni yig‘ib dasturga berishadi.
:::

## Vazifa 2: Ovoz klonlash va telefon orqali aldovlar

[[ovoz-klonlash]] — sun'iy intellekt yordamida biror kishining ovoz ohangini nusxalab, u aytmagan so‘zlarni o‘qitishdir. Bu usul ko‘pincha [[vishing]] hujumlarida ishlatiladi. Firibgar ota-onangiz, akangiz yoki sinfdoshingizning ovoziga o‘xshash qisqa ovozli xabar tayyorlaydi va uni noma'lum raqamdan yoki buzilgan akkauntdan yuboradi. Xabar odatda qisqa bo‘ladi, chunki uzun gapda dastur xatolari ko‘proq sezilib qoladi.

Soxta ovozni ajratish uchun bir nechta belgilarga diqqat qiling. Birinchidan, sintez qilingan ovozda nafas olish tovushlari tabiiy emas yoki umuman yo‘q bo‘ladi. Ikkinchidan, urg‘u va ohang ko‘pincha bir tekis, his-tuyg‘usiz chiqadi; ba'zi o‘zbekcha so‘zlar talaffuzi sal g‘alati eshitiladi. Uchinchidan, orqa fonda g‘alati shovqin qo‘yilgan bo‘lishi mumkin — firibgarlar sun'iy tovush kamchiliklarini yashirish uchun ataylab ko‘cha shovqini yoki yomon aloqa effektini qo‘shishadi. Masalan, «yo‘ldaman, aloqa yomon, tez pul tashla» degan xabar ataylab shunday yasaladi.

Ko‘pchilik yo‘l qo‘yadigan xato — ovozli xabar kelgan o‘sha chatning o‘zida «Bu rostdan ham sizmisiz?» deb savol berishdir. Agar raqam yoki akkaunt firibgar qo‘lida bo‘lsa, u albatta «Ha, menman, tezroq bo‘l» deb javob qaytaradi. To‘g‘ri himoya — suhbatni to‘xtatib, o‘sha yaqiningizning o‘zingiz bilgan eski telefon raqamiga alohida qo‘ng‘iroq qilishdir.

::compare
leftTitle: Haqiqiy yaqin odam ovozi
rightTitle: Klonlangan soxta ovoz
rows:
  - label: Talaffuz va nafas
    left: Tabiiy to‘xtalish, nafas va tanish ohang
    right: Bir tekis ohang, ayrim so‘zlarda g‘alati urg‘u
    diff: true
  - label: Suhbat davomiyligi
    left: Istalgan savolingizga erkin javob beradi
    right: Qisqa xabar yuboradi, jonli gaplashishdan qochadi
    diff: true
  - label: Talab mazmuni
    left: Odatiy muloqot, tekshirishga qarshi emas
    right: Zudlik bilan pul yoki kod so‘raydi, sir tutishni aytadi
    diff: true
  - label: Fon shovqini
    left: Tabiiy muhit tovushi
    right: Kamchilikni yashirish uchun sun'iy uzilish yoki shovqin
    diff: true
::end

:::simpler
Ovoz kloni xuddi yozib olingan magnitofon kabi: oldindan tayyorlangan qisqa gapni aytadi, lekin kutilmagan savolga jonli javob bera olmaydi. Shuning uchun o‘sha odamning haqiqiy raqamiga o‘zingiz qo‘ng‘iroq qiling.
:::

:::question
prompt: Noma'lum raqamdan do‘stingizning ovoziga juda o‘xshash ovozli xabar kelib, zudlik bilan pul so‘rasa, qaysi harakat eng xavfsiz?
options:
  - Do‘stingizning o‘zingizda saqlangan haqiqiy raqamiga qo‘ng‘iroq qilib tekshirish
  - O‘sha noma'lum raqamga javob yozib, «Bu rostdan senmisan?» deb so‘rash
  - Ovoz tanish bo‘lgani uchun so‘ralgan pulning yarmini o‘tkazib ko‘rish
  - Xabarni boshqa guruhlarga tarqatib, do‘stlaringizdan ovozni baholashni so‘rash
answer: Do‘stingizning o‘zingizda saqlangan haqiqiy raqamiga qo‘ng‘iroq qilib tekshirish
explanation: Noma'lum raqamga javob yozish foydasiz, chunki firibgar o‘zini do‘stingiz deb tasdiqlayveradi; yarim pul o‘tkazish ham firibgarga foyda keltiradi; xabarni tarqatish esa muammoni hal qilmaydi. Eng ishonchli yo‘l — do‘stingiz bilan avvaldan ma'lum bo‘lgan haqiqiy raqam orqali bog‘lanishdir.
:::

## Vazifa 3: Soxta video va rasmlardagi ko‘zga ko‘rinadigan belgilar

Video va suratlardagi [[deepfake]] hamda sun'iy intellekt yaratgan tasvirlar tobora sifatli bo‘lib bormoqda, ammo ularning aksariyatida baribir kichik texnik xatolar qoladi. Bu xatolarni topish uchun tasvirga umumiy emas, balki mayda tafsilotlarga e'tibor bilan qarash kerak.

Avvalo yuz atrofi va chegaralarini kuzating. Videoda odam boshini burganida yuz va bo‘yin o‘rtasidagi teri rangi o‘zgarishi, soch tolalari yoki ko‘zoynak gardishi xiralashib miltillashi mumkin. Lab harakatiga diqqat qiling: aytilayotgan so‘zlar bilan og‘iz harakati bir necha millisoniyaga mos tushmasligi yoki tishlar bir tekis oq chiziqdek ko‘rinishi ko‘p uchraydi. Suratlarda esa qo‘l barmoqlari soni noto‘g‘ri bo‘lishi, quloq sirg‘alari har xil chiqishi, kiyim naqshlari qiyshayishi va orqa fondagi yozuvlar o‘qib bo‘lmaydigan harflarga aylanib qolishi sun'iy yaratilganlik belgisidir.

Boshlovchilarning keng tarqalgan xatosi — faqat bitta belgiga tayanib xulosa chiqarishdir. Masalan, «ko‘zini pirpiratyapti, demak video haqiqiy» deb o‘ylash noto‘g‘ri, chunki zamonaviy dasturlar ko‘z pirpirashini allaqachon o‘rgangan. Xuddi shuningdek, yomon sifatli haqiqiy video ham biroz xira ko‘rinishi mumkin. Shuning uchun vizual belgilarni har doim manba tekshiruvi bilan birga qo‘llang: video qayerdan chiqdi, uni rasmiy kanal ham joylaganmi va undagi da'vo mantiqqa to‘g‘ri keladimi?

::diagram tree
id: deepfake-belgilari
title: Video va rasmdagi tekshiruv nuqtalari
description: Sun'iy tasvirni tekshirganda quyidagi uchta sohani alohida kuzating.
children:
  - id: yuz-va-lab
    title: Yuz, lab va yorug‘lik
    description: Lab harakati tovushga mos tushmasligi, yuz va bo‘yin rangidagi keskin farq, soyalarning noto‘g‘ri tomonga tushishi.
  - id: mayda-tafsilot
    title: Barmoqlar va aksessuarlar
    description: Qo‘l barmoqlari g‘alati bukilishi, ko‘zoynak chizig‘i uzilib qolishi, quloq shakli mos kelmasligi.
  - id: fon-yozuvlar
    title: Orqa fondagi matnlar
    description: Devor, kiyim yoki ko‘cha belgilaridagi harflar o‘qib bo‘lmaydigan ma'nosiz belgilarga aylanishi.
::end

:::simpler
Soxta rasm va video — bu shoshilinch chizilgan rasmga o‘xshaydi: uzoqdan chiroyli ko‘rinadi, lekin yaqindan qarasangiz barmoqlar, ko‘zoynak cheti va orqadagi yozuvlar g‘alati chiqib qolgan bo‘ladi.
:::

:::question
prompt: Sun'iy intellekt yaratgan surat yoki deepfake videoni tekshirayotganda qaysi yondashuv eng to‘g‘ri?
options:
  - Videodagi odam ko‘zini pirpiratayotgan bo‘lsa, uni darhol haqiqiy deb hisoblash
  - Faqat videoning davomiyligi bir daqiqadan uzunligiga qarab baho berish
  - Surat chiroyli va tiniq bo‘lsa, uni hech qachon sun'iy emas deb qabul qilish
  - Lab harakati, yorug‘lik, fondagi yozuvlar va video manbasini birgalikda tekshirish
answer: Lab harakati, yorug‘lik, fondagi yozuvlar va video manbasini birgalikda tekshirish
explanation: Zamonaviy dasturlar ko‘z pirpirashini, uzun videolarni ham, juda tiniq suratlarni ham yarata oladi. Shuning uchun faqat bitta belgiga emas, bir nechta vizual tafsilot va ishonchli manba tekshiruviga birgalikda tayanish kerak.
:::

## Vazifa 4: Sun'iy intellekt yozgan fishing xabarlari

Ilgari [[fishing]] xabarlarini imlo xatolari va g‘alati tarjimalaridan tezda tanib olish oson edi. Endi esa firibgarlar matn yozish uchun [[sun-iy-intellekt]] vositalaridan foydalanishmoqda. Natijada soxta elektron xatlar va chat xabarlari benuqson grammatika, muloyim ohang va sizning yoshingizga mos uslubda yozilgan bo‘lishi mumkin.

Masalan, hujumchi avval sizning ochiq sahifangizdan qaysi to‘garakka borishingizni ko‘rib oladi. Keyin dasturga «maktab robototexnika to‘garagi nomidan tanlov uchun ro‘yxatdan o‘tish haqida chiroyli o‘zbekcha xat yoz» deb topshiriq beradi. Chiqqan matn hech qanday xatosiz, rasmiy va ishonarli ko‘rinadi, oxiriga esa soxta [[url|havola]] qo‘shib qo‘yiladi. Bunday matn odamni hushyorlikdan chiqaradi.

Yangi boshlovchilar qiladigan xato — «matn juda chiroyli va xatosiz yozilgan ekan, demak bu rasmiy tashkilotdan» deb ishonib qolishdir. Eslab qoling: imlo xatolari yo‘qligi endi xavfsizlik kafolati emas. Himoyalanish uchun matnning chiroyliligiga emas, balki uchta o‘zgarmas texnik va mantiqiy dalilga qarang: xabar qaysi [[domen|domendan]] kelgan, sizdan nimani talab qilyapti (parol, kod, to‘lov, fayl ochish) va siz bu xabarni rostdan ham kutganmidingiz?

::compare
leftTitle: Eski turdagi fishing
rightTitle: Sun'iy intellekt yordamidagi fishing
rows:
  - label: Til va imlo
    left: Ko‘p imlo va tarjima xatolari bor
    right: Toza, ravon va muloyim tilda yozilgan
    diff: true
  - label: Shaxsiylashtirish
    left: Hammaga bir xil «Hurmatli mijoz» matni
    right: Qiziqishingiz yoki to‘garagingiz nomini tilga olishi mumkin
    diff: true
  - label: Asl maqsad
    left: Havola bosdirish, parol yoki pul olish
    right: Aynan o‘sha maqsad — parol, kod yoki pul olish
    diff: false
  - label: Qanday fosh etiladi
    left: Xatolar va g‘alati manzil orqali
    right: Domen manzili, so‘ralayotgan narsa va qayta aloqa orqali
    diff: true
::end

:::simpler
Firibgar chiroyli kostyum kiyib, xatosiz gapirsa ham uning maqsadi o‘zgarmaydi. Xatning chiroyli tiliga emas, manziliga va sizdan nima so‘rayotganiga qarang.
:::

:::question
prompt: Nima uchun bugungi kunda faqat «imlo xatolari yo‘q» degan belgi bilan xabarni xavfsiz deb bo‘lmaydi?
options:
  - Chunki haqiqiy bank va maktablar har doim ataylab xato bilan yozadi
  - Chunki sun'iy intellekt firibgarlarga xatosiz va tabiiy matn tuzib bera oladi
  - Chunki brauzer barcha xabarlardagi imlo xatolarini avtomatik o‘chirib tashlaydi
  - Chunki o‘zbek tilida fishing xabarlari umuman yozilmaydi
answer: Chunki sun'iy intellekt firibgarlarga xatosiz va tabiiy matn tuzib bera oladi
explanation: Rasmiy tashkilotlar ataylab xato yozmaydi, brauzer ham kiruvchi xatlarni tahrirlamaydi, fishing esa har qanday tilda uchrashi mumkin. Sun'iy intellekt vositalari ravon matn yaratgani uchun endi domen va talab mazmunini tekshirish hal qiluvchi ahamiyatga ega.
:::

## Vazifa 5: Qayta aloqa tekshiruvi va oilaviy maxfiy so‘z

Sun'iy intellekt ovozni ham, yuzni ham, matnni ham ishonarli qilib yarata olsa, eng ishonchli himoya nima? Javob juda oddiy va texnologiyaga bog‘liq emas: [[qayta-aloqa-tekshiruvi]] (out-of-band verification) va oldindan kelishilgan oilaviy maxfiy so‘z.

Qayta aloqa tekshiruvi quyidagicha ishlaydi: agar sizga chat, SMS yoki notanish raqamdan shoshilinch pul, kod yoki maxfiy ma'lumot so‘rab murojaat qilinsa, siz o‘sha aloqa kanalini darhol yopasiz. Keyin o‘sha odam yoki tashkilot bilan avvaldan o‘zingiz bilgan, ishonchli boshqa yo‘l orqali bog‘lanasiz. Masalan, messenjerda amakingiz pul so‘rasa, o‘sha chatda emas, oddiy uyali aloqa orqali uning kontaktlar ro‘yxatingizdagi raqamiga qo‘ng‘iroq qilasiz.

Oilaviy maxfiy so‘z esa kutilmagan ovozli qo‘ng‘iroqlarda ham yordam beradi. Ota-onangiz va aka-ukalaringiz bilan oldindan faqat oilangiz biladigan, internetda hech qayerda yozilmagan oddiy bir so‘z yoki savol-javob kelishib oling (masalan, «Sariq choynak» yoki «Buvimizning eski mushugining laqabi nima edi?»). Agar kimdir yaqiningiz ovozi bilan shoshilinch yordam so‘rasa, xotirjam shu savolni bering. [[ovoz-klonlash]] dasturi ham, firibgar ham bu javobni bila olmaydi.

Ko‘p uchraydigan xato — maxfiy so‘zni oilaviy chatda yozib saqlab qo‘yishdir. Agar biror a'zoning akkaunti buzilsa, firibgar chat tarixidan o‘sha so‘zni o‘qib olishi mumkin. Shuning uchun maxfiy so‘zni yuzma-yuz gaplashib kelishing va chatlarda yozmang.

::steps
- title: 1. Besh soniya to‘xtang
  body: Shoshilinch pul, kod yoki yordam so‘ralganda vahimaga tushmang va darhol bajarmang.
- title: 2. Boshqa kanaldan bog‘laning
  body: O‘sha odamning o‘zingizda saqlangan haqiqiy raqamiga qo‘ng‘iroq qiling yoki ota-onangizdan so‘rang.
- title: 3. Maxfiy savol bering
  body: Faqat ikkingiz yoki oilangiz biladigan, chatda yozilmagan savol bilan shaxsini tasdiqlang.
- title: 4. Shubhani tasdiqlasangiz bloklang
  body: Agar soxta ekani aniqlansa, raqamni bloklang va yaqinlaringizni ogohlantiring.
::end

:::simpler
Oilaviy maxfiy so‘z — bu qorong‘ida eshik taqillaganda faqat uydagilar biladigan parolni so‘rashga o‘xshaydi. Ovoz qanchalik o‘xshamasin, parolni bilmagan begona ichkariga kira olmaydi.
:::

:::question
prompt: Oilaviy maxfiy so‘z tanlash va saqlashda qaysi qoida eng muhim?
options:
  - Uni barcha qarindoshlar ko‘rishi uchun ochiq ijtimoiy tarmoq profiliga yozib qo‘yish
  - Uni o‘zingizning tug‘ilgan sanangiz yoki maktabingiz raqami bilan bir xil qilish
  - Oila a'zolari bilan yuzma-yuz kelishib olish va messenjer chatlarida yozmaslik
  - Uni xavfsizlik uchun faqat bank xodimlariga oldindan aytib qo‘yish
answer: Oila a'zolari bilan yuzma-yuz kelishib olish va messenjer chatlarida yozmaslik
explanation: Ochiq profilga yozish yoki tug‘ilgan sanani tanlash so‘zni firibgarlarga oson topiladigan qiladi, bank xodimlariga esa oilaviy parolingiz kerak emas. Yuzma-yuz kelishib, chatlarda yozmaslik akkaunt buzilganda ham sirni saqlaydi.
:::

## Vazifa 6: Jonli video qo‘ng‘iroqda va ijtimoiy tarmoqda o‘zingizni himoyalash

Ba'zi ilg‘or [[deepfake]] vositalari hatto real vaqtda, ya'ni jonli video qo‘ng‘iroq paytida ham yuzni almashtira oladi. Hozircha bunday usullar mukammal emas: yuzni to‘g‘ridan-to‘g‘ri kameraga qaratib turganda ishonarli ko‘rinsa-da, keskin harakatlarda filtr uzilib qoladi. Agar video qo‘ng‘iroqda suhbatdosh shubhali tuyulsa, unga oddiy va tabiiy iltimos qiling — masalan, yuzining oldidan qo‘lini sekin o‘tkazishini yoki yon tomonga burilib qarashini so‘rang. Ko‘plab real-vaqt filtrlari bunday paytda yuz shaklini yo‘qotadi yoki xiralashadi.

Shu bilan birga, o‘zingiz ham kelajakda deepfake qurboniga aylanmaslik uchun [[raqamli-iz|raqamli izingizni]] boshqarishingiz zarur. Ochiq kanallarga tiniq yuzingiz va uzoq gapirgan ovozingiz aks etgan videolarni begonalarga ochiq holda joylamaslik, profil sozlamalarini faqat do‘stlar ko‘radigan qilib qo‘yish xavfni ancha kamaytiradi. Shuningdek, noma'lum «yuzni qaritadigan» yoki «qaysi qahramonga o‘xshaysan» degan shubhali saytlarga o‘z suratingizni yuklamang — bu rasm qayerga ketishi va qanday ishlatilishi noma'lum.

Yana bir keng tarqalgan xato — notanish raqamdan kelgan qo‘ng‘iroqda suhbatdosh «Salom, eshityapsizmi?» deganda shoshilib uzoq gapirish yoki o‘zi haqida ma'lumot berishdir. Agar raqam notanish bo‘lsa, kimligini va maqsadini aniq so‘rang; shubhali bo‘lsa, shunchaki qo‘ng‘iroqni tugating.

::scene monitor
title: Oila xavfsizlik tekshiruvi
time: "20:25"
metric: Tekshirilmagan ochiq media fayllar
from: 1
to: 12
alert: "Eslatma: 12 ta ochiq video va ovozli yozuv hammaga ko‘rinmoqda"
action: Profil faqat kontaktlar uchun yopildi va oilaviy maxfiy so‘z kelishildi
result: Begonalar ovoz va video namunasi yig‘ishi qiyinlashdi.
::end

:::simpler
O‘zingizning video va ovozingizni begonalarga ochiq qoldirmaslik — uyingiz kalitini darvoza oldida tashlab ketmaslikka o‘xshaydi. Qancha kam namuna ochiq tursa, nusxa yasash shuncha qiyin bo‘ladi.
:::

:::question
prompt: O‘zingizni kelajakda deepfake va ovoz klonlashdan himoyalash uchun qaysi odat eng foydali?
options:
  - Profilni yopiq qilib, yuzingiz va ovozingiz aks etgan videolarni ochiq qoldirmaslik
  - Har qanday noma'lum ko‘ngilochar saytga o‘z suratingizni yuklab sinab ko‘rish
  - Telefon kamerasini doimiy yopishtirib, hech qachon rasm va videoga tushmaslik
  - Barcha do‘stlaringiz bilan faqat ovozli xabarlar orqali pul oldi-berdisini kelishish
answer: Profilni yopiq qilib, yuzingiz va ovozingiz aks etgan videolarni ochiq qoldirmaslik
explanation: Noma'lum saytlarga surat yuklash xavfni oshiradi, faqat ovozli xabarda pul kelishish ham xavfli, kamerani butunlay ishlatmaslik esa keraksiz chora. Eng amaliy himoya — profil maxfiyligini sozlab, ochiq namunalar hajmini kamaytirishdir.
:::

## Vazifa 7: Kichik ish — «Shoshilinch olimpiada granti» videosi

Quyidagi vaziyatni diqqat bilan o‘qing va barcha dalillarni birlashtirib qaror chiqaring.

Kechqurun sinfingiz chatiga yangi qo‘shilgan noma'lum akkaunt 25 soniyalik video yubordi. Videoda maktabingiz direktorining yuzi va ovoziga juda o‘xshash inson quyidagilarni aytmoqda: «Aziz o‘quvchilar, bugun kechki soat 22:00 gacha 10 nafar o‘quvchiga bepul noutbuk beriladigan maxsus loyiha ochildi. Tezda `maktab-grant-yut.example` saytiga kirib, elektron kundalik parolingiz va ota-onangiz kartasini tasdiqlang!»

Siz videoni sekinlashtirib ko‘rdingiz va uchta narsani payqadingiz:
1. Direktorning lab harakati ba'zi so‘zlarda ovozdan biroz orqada qolyapti, bo‘ynidagi soya esa g‘alati miltillayapti.
2. Videoda maktab rasmiy sayti emas, balki begona `maktab-grant-yut.example` domeni aytilmoqda va elektron kundalik paroli hamda bank kartasi so‘ralmoqda.
3. Maktabning rasmiy kanalida bunday e'lon yo‘q, vaqt esa ataylab «bugun 22:00 gacha» deb cheklangan.

::scene chat
title: 10-A sinf chati
subtitle: 31 a'zo
time: "21:10"
messages:
  - from: Noma'lum profil
    text: "Direktorimizning shoshilinch murojaati! 22:00 gacha ulgurib qoling: maktab-grant-yut.example"
  - from: Sardor
    text: Voy, bu rostdan ham direktorimizning ovozi-ku! Hozir kiritaman...
  - from: Siz
    me: true
    text: Shoshma, Sardor. Lab harakati mos emas, domen begona va karta so‘ralyapti. Bu deepfake tuzoq.
::end

Bu yerda [[deepfake]], [[ijtimoiy-muhandislik]] (shoshirish va rahbar obro‘sidan foydalanish) hamda [[fishing]] birgalikda qo‘llanilgan. Bunday paytda sizning to‘g‘ri harakatingiz — havolani bosmaslik, sinfdoshlarni xotirjam ogohlantirish va sinf rahbari bilan rasmiy telefon orqali bog‘lanib tekshirishdir. Shuningdek, guruh adminiga soxta videoni o‘chirishni va noma'lum profilni chiqarib yuborishni aytish kerak.

:::simpler
Bu kichik ishda uchta qizil chiroq birga yondi: g‘alati video sifati, begona sayt manzili va parol-karta so‘rash. Bitta ishonchli qoida ishlaydi — rasmiy rahbar hech qachon karta va parol so‘ramaydi.
:::

:::question
prompt: Yuqoridagi kichik ishda videoning soxta ekanini isbotlaydigan eng kuchli dalillar majmui qaysi?
options:
  - Video kechqurun soat to‘qqizda yuborilgani va davomiyligi 25 soniya ekani
  - Videoni yuborgan akkaunt sinfdoshlarga «Aziz o‘quvchilar» deb murojaat qilgani
  - Sinfdoshingiz Sardor videodagi ovozni eshitib, unga tezda ishonib qolgani
  - Lab harakati mos kelmasligi, begona domen va parol hamda karta talab qilinishi
answer: Lab harakati mos kelmasligi, begona domen va parol hamda karta talab qilinishi
explanation: Kechqurun yuborilishi, 25 soniya davomiyligi yoki rasmiy murojaat shakli o‘z-o‘zidan firibgarlik dalili emas. Haqiqiy hal qiluvchi dalillar — deepfake vizual xatosi, begona domen va maktab hech qachon talab qilmaydigan parol hamda karta ma'lumotlarining so‘ralishidir.
:::

## Vazifa 8: Xulosa va o‘z-o‘zini tekshirish

Ushbu darsda siz [[sun-iy-intellekt]] davrida raqamli ishonchni qanday boshqarishni o‘rgandingiz. Endi ovozli xabar, video yoki xatosiz yozilgan matn ko‘rganingizda darhol xulosa chiqarmasdan, faktlar va kanallarni tekshirishni bilasiz. Eng muhimi, sun'iy intellekt vositalari kundan-kunga rivojlanib borayotgani uchun faqat ko‘z yoki quloqqa emas, aniq tekshiruv odatlariga tayanish zarur.

Kundalik hayotda eslab qolishingiz kerak bo‘lgan beshta asosiy qoida:
- **Ko‘rgan va eshitgan narsangizni tekshiring**: [[deepfake]] va [[ovoz-klonlash]] yaqinlaringizning yuzini ham, ovozini ham o‘xshata oladi.
- **Tafsilotlarga qarang**: videoda lab harakati, yorug‘lik, bo‘yin chegarasi, qo‘l barmoqlari va orqa fondagi yozuvlarni kuzating.
- **Chiroyli matnga aldanmang**: sun'iy intellekt xatosiz fishing matni yoza oladi, shuning uchun har doim domenga va so‘ralayotgan ma'lumotga qarang.
- **Qayta aloqa qiling**: shoshilinch pul, kod yoki parol so‘ralsa, [[qayta-aloqa-tekshiruvi]] o‘tkazing va oilaviy maxfiy so‘zdan foydalaning.
- **Raqamli izni kamaytiring**: ochiq profillarda o‘zingiz va oilangizning video hamda ovoz namunalarini begonalarga ochiq qoldirmang.

Bu qoidalarni bugun oilangiz bilan ham bo‘lishing: besh daqiqalik suhbat va bitta umumiy maxfiy so‘z butun oilangizni kelajakdagi ovozli firibgarliklardan ishonchli himoya qiladi.

::steps
- title: 1. Tekshirish odati
  body: Har qanday shoshilinch ovozli yoki video murojaatda avval to‘xtang.
- title: 2. Boshqa kanal
  body: Haqiqiy telefon raqami yoki rasmiy sahifa orqali tasdiqlang.
- title: 3. Oilaviy himoya
  body: Ota-onangiz va yaqinlaringiz bilan maxfiy so‘z kelishib oling.
::end

:::simpler
Sun'iy intellekt davridagi oltin qoida: ovoz va video endi hujjat emas. Pul, parol yoki kod so‘ralsa, har doim boshqa ishonchli kanaldan qayta so‘rab aniqlashtiring.
:::

:::question
prompt: Quyidagi vaziyatlardan qaysi birida qayta aloqa tekshiruvi va oilaviy maxfiy so‘z sizni to‘g‘ridan-to‘g‘ri himoya qiladi?
options:
  - Kompyuteringizning qattiq diskida bo‘sh joy tugab qolganda
  - Noma'lum raqamdan yaqiningiz ovozi bilan shoshilinch pul o‘tkazish so‘ralganda
  - Brauzeringizda yangi versiya yangilanishi chiqqanda
  - Kutubxonadan olgan kitobingizni topshirish kuni kelganda
answer: Noma'lum raqamdan yaqiningiz ovozi bilan shoshilinch pul o‘tkazish so‘ralganda
explanation: Disk to‘lishi, brauzer yangilanishi yoki kutubxona muddati ovoz klonlash bilan bog‘liq emas. Aynan yaqin odam ovozi bilan kelgan shoshilinch pul so‘rovida haqiqiy raqamga qayta qo‘ng‘iroq qilish va oilaviy maxfiy so‘zni so‘rash firibgarlikni darhol fosh etadi.
:::
