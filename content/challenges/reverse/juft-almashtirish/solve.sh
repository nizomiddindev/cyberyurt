# Juft almashtirish va teskari o‘girishni teskari tartibda bekor qilish
grep '^TARGET=' sozlama.dat | cut -d = -f 2 | sed -E 's/(.)(.)/\2\1/g' | rev
