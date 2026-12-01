# Noodatiy User-Agent ni chastota bo‘yicha aniqlab, X-Beat hex bo‘laklarini ochish
cut -d '|' -f 3 http_paketlar.txt | sort | uniq -c | sort -n | head -n 3
grep 'UA=UpdaterBot/0.1-dev' http_paketlar.txt | cut -d '|' -f 4 | cut -d '=' -f 2 | tr -d '\n' | xxd -r -p | rev
