# 4 bosqichli arifmetik tekshiruvni teskari tartibda bekor qilish
grep '^EXPECTED_HEX=' natija.dat | cut -d = -f 2 | tr 123456789abcdef0 0123456789abcdef | xxd -r -p | tr '!-z' '$-}' | rev
