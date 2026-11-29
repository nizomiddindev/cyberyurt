# Satr raqamlarini tekshirib, sed bilan 5 ta satrni ajratish va shovqinni olib tashlash
nl jurnal.txt | head -n 3
sed -n -e '14p' -e '37p' -e '52p' -e '79p' -e '93p' jurnal.txt | sed 's/.*DATA=//' | sed 's/#NOISE#//g' | tr -d '\n' | rev
