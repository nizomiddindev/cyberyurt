# Animated lesson scenes (`::scene`)

Scenes *show* the story instead of only telling it. They are written in the lesson
Markdown (no image files), play one step ("beat") at a time when they scroll into view,
and have play/pause/replay. With "reduce motion" the final state is shown at once.
Put a scene in `## Senariy` (every lesson should open with one) or inside any task.

All text is plain Uzbek (use ‘ U+2018 in o‘/g‘). Wrong fields stop the build with a clear
message (`npm run validate:lessons`).

## chat — group chat, messages arrive one by one
```
::scene chat
title: 9-B sinf
subtitle: 28 a'zo          # optional
time: "21:40"              # optional, first message time; +1 min per message
messages:
  - from: Noma'lum akkaunt
    text: Ertangi imtihon javoblari!
    file: javoblar.pdf.exe # optional attachment
    size: 2,4 MB           # optional
  - from: Siz
    me: true               # the student's own message (right side)
    text: Ochmang! Oxiri .exe
    mark: .exe             # highlight this text in the latest file name (red)
::end
```

## file — "scan" a file name: what it looks like vs what it really is
```
::scene file
name: vazifa.pdf.exe
looks: PDF hujjat
really: Ishga tushadigan dastur
note: Tizim faqat eng oxirgi nuqtadan keyingi qismga ishonadi.   # optional
::end
```

## path — walk folders one by one and build the path
```
::scene path
path: /home/ali/dars.txt
notes:                     # optional caption per part
  /: Ildiz papka
  home: Foydalanuvchilar uylari
  ali: Alining uy papkasi
  dars.txt: Biz qidirgan fayl
::end
```

## terminal — commands type themselves, output appears, a note explains
```
::scene terminal
prompt: ali@yurt:~$
title: yurt                # optional window title
lines:
  - cmd: whoami
    out: ali
    note: '"men kimman?"'  # optional; quote notes that start with a quote
  - cmd: cat sayt.conf
    out: |-
      qator 1
      qator 2
  - prompt: ali@uy:~$      # optional per-line prompt (e.g. before ssh)
    cmd: ssh ali@server
::end
```

## monitor — security dashboard during an attack (5 beats)
calm night -> the number races up and the chart spikes -> red alert -> blocked -> safe.
```
::scene monitor
title: Bank xavfsizlik markazi
time: "03:00"
metric: Noto‘g‘ri parol urinishlari
from: 14
to: 10000
alert: "Ogohlantirish: 1 daqiqada 10 000 urinish"
action: IP manzil bloklandi
result: Hujum 5 daqiqada to‘xtatildi.
::end
```

Code: parsing/validation `src/lib/lessons/scenes.ts`, drawing `src/components/ui/scenes/`,
tests `src/lib/lessons/scenes.test.ts`.
