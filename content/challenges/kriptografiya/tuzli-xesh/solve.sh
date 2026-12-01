# Tuzli SHA-256 ni tekshirib, topilgan parolga mos yozuvni hex va Base64 dan ochish
cat hash.txt
echo -n "yurt26:kitob_siri" | sha256sum
grep '^kitob_siri:' kalitlar.tsv | cut -d : -f 2 | xxd -r -p | base64 -d
