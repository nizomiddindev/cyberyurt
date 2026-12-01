# Ikkala qismni alohida ochib birlashtirish
grep '^A_HEX=' qism_a.conf | cut -d = -f 2 | xxd -r -p > p1.txt
grep '^B_B64=' qism_b.conf | cut -d = -f 2 | base64 -d | rev > p2.txt
cat p1.txt p2.txt
