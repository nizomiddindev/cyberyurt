# Shubhali domen so‘rovlarini vaqt bo‘yicha tartiblab, q= hex bo‘laklarini ochish
grep 'iz-uzat.example' tarix.log | sort | cut -d = -f 3 | cut -d '|' -f 1 | tr -d '\n' | xxd -r -p
