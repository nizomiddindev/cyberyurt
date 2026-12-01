# 48 belgili hex satrini 3 blokga ajratib, har blokning XOR niqobini bekor qilish
grep '^KUTILGAN=' qulf.py | cut -d '"' -f 2 | cut -c 1-16 | tr 0123456789abcdef 23016745ab89efcd > q1.hex
grep '^KUTILGAN=' qulf.py | cut -d '"' -f 2 | cut -c 17-32 | tr 0123456789abcdef 32107654ba98fedc > q2.hex
grep '^KUTILGAN=' qulf.py | cut -d '"' -f 2 | cut -c 33-48 | tr 0123456789abcdef 54761032dcfe98ba > q3.hex
cat q1.hex q2.hex q3.hex | tr -d '\n' | xxd -r -p
