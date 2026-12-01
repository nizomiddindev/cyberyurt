# Birinchi baytdan topilgan 0x55 kaliti bilan har bir hex raqamini XOR qilib ochish
grep '^XOR_HEX=' hisobot.log | cut -d = -f 2 | tr 0123456789abcdef 54761032dcfe98ba | xxd -r -p
