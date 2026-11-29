# O‘chirilgan kalit bo‘laklarini tartiblab, teskari va ROT13 ni bekor qilish
grep '^-OLD_PART_' tarix.log | sort | cut -d = -f 2 | tr -d '\n' | rev | tr A-Za-z N-ZA-Mn-za-m
