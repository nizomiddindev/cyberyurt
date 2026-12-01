# Sog‘lom bo‘laklarni ajratish, TARTIB bo‘yicha terish, hex va ROT13 dan ochish
grep -r '^PARC:' . | grep 'HOLAT=OK' | cut -d : -f 3 | sort | cut -d = -f 4 | tr -d '\n' | xxd -r -p | tr A-Za-z N-ZA-Mn-za-m
