#!/bin/sh
# O‘quv markazi kutubxona terminali tekshiruv skripti
# Kiritilgan 24 belgili kalit ikki 12 belgili qismga bo‘linadi:
#   qism_1 = kalit[1..12]
#   qism_2 = kalit[13..24]

# 1-tekshiruv: qism_1 ni 16-lik (hex) ga o‘tkazib qism_a.conf dagi A_HEX bilan solishtirish
#   echo -n "$qism_1" | xxd -p  ==  A_HEX (qism_a.conf)

# 2-tekshiruv: qism_2 ni teskari o‘girib (rev) Base64 ga o‘tkazish va qism_b.conf dagi B_B64 bilan solishtirish
#   echo -n "$qism_2" | rev | base64  ==  B_B64 (qism_b.conf)

# Agar ikkala qism ham mos kelsa, kirish ruxsat etiladi:
#   natija = qism_1 + qism_2
