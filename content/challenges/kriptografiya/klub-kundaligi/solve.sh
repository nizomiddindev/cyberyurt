# Kundalikdagi MAXFIY satrini ROT13 va teskari tartibdan ochish
grep '^MAXFIY:' kundalik.txt | cut -d ' ' -f 2 | tr A-Za-z N-ZA-Mn-za-m | rev
