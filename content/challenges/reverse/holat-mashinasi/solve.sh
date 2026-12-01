# S0 -> S2 -> S4 -> S1 -> OK yo‘li bo‘ylab 4 bo‘lakni tiklash va '-' ni '_' ga qaytarish
grep '^s0=' holatlar.dat | cut -d = -f 2 | base64 -d > f0.txt
grep '^s2=' holatlar.dat | cut -d = -f 2 | rev | tr A-Za-z N-ZA-Mn-za-m | tr -d '\n' > f1.txt
grep '^s4=' holatlar.dat | cut -d = -f 2 | xxd -r -p > f2.txt
grep '^s1=' holatlar.dat | cut -d = -f 2 | tr A-Za-z ZYXWVUTSRQPONMLKJIHGFEDCBAzyxwvutsrqponmlkjihgfedcba | tr -d '\n' > f3.txt
cat f0.txt f1.txt f2.txt f3.txt | tr - _
