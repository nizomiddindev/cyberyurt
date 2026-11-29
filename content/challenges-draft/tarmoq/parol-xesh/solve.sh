# MD5 xeshni nomzod parollar bilan solishtirib, mos sessiya tokenini ochish
grep '^TARGET_MD5=' auth_dump.txt
md5sum soz_1.txt soz_2.txt soz_3.txt soz_4.txt soz_5.txt soz_6.txt
grep '^toshkent2026:' sessiyalar.tsv | cut -d : -f 2 | rev | tr A-Za-z N-ZA-Mn-za-m
