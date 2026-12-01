# 12 ta fayldan PNG bo‘lmaganini file bilan aniqlab, TAG qiymatini ochish
file ikon_01.png ikon_02.png ikon_03.png ikon_04.png ikon_05.png ikon_06.png ikon_07.png ikon_08.png ikon_09.png ikon_10.png ikon_11.png ikon_12.png | grep -v PNG
strings ikon_09.png | grep '^TAG=' | cut -d = -f 2 | base64 -d | rev
