# Har 10-qatorni ajratib, teskari vaqt tartibini tac bilan tiklash hamda hex+Base64 ochish
cat sensor_meta.txt | head -n 5
cat -n oqim.txt | grep '0\t' | tac | cut -d '|' -f 4 | tr -d '\n' | xxd -r -p | base64 -d
