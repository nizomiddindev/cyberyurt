# Ikki qatorli panjarani juft-toq birlashtirish va teskari o‘girishni bekor qilish
grep '^RAIL' panjara.txt | cut -d = -f 2 | tr '\n' ':' | sed -E 's/^(...)(...)(...)(...):(...)(...)(...)(...):$/\1:\5\n\2:\6\n\3:\7\n\4:\8/' | sed -E 's/^(.)(.)(.):(.)(.)(.)$/\1\4\2\5\3\6/' | tr -d '\n' | rev
