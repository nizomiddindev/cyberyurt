# Faqat STATUS=OK kirishlarni sanab tartiblash va 6 ta ROT13 bo‘lakni ochish
grep 'STATUS=OK' sessiyalar.log | cut -d ' ' -f 3 | sort | uniq -c | sort -nr
cat kod_kamola.txt kod_zafar.txt kod_anvar.txt kod_gulnora.txt kod_rustam.txt kod_bobur.txt | grep '^KOD=' | cut -d '=' -f 2 | tr -d '\n' | tr A-Za-z N-ZA-Mn-za-m
