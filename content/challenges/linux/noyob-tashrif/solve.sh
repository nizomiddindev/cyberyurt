# Eng kam uchragan IP manzilni sanab topish va uning tokenini ochish
cut -d ' ' -f 2 kirish.log | sort | uniq -c | sort -n | head -n 1
grep '192.0.2.99' kirish.log | cut -d '=' -f 3 | xxd -r -p
