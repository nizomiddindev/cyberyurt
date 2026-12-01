# Koordinatalarni Base64 dan ochish va hikoya.txt dan 4 ta so‘zni yig‘ish
grep '^KOORD=' xat.txt | cut -d = -f 2 | base64 -d
cat boshi.b64 | base64 -d > natija.txt
sed -n '4p' hikoya.txt | cut -d ' ' -f 3 | tr -d '\n' >> natija.txt
echo -n '_' >> natija.txt
sed -n '11p' hikoya.txt | cut -d ' ' -f 5 | tr -d '\n' >> natija.txt
echo -n '_' >> natija.txt
sed -n '17p' hikoya.txt | cut -d ' ' -f 2 | tr -d '\n' >> natija.txt
echo -n '_' >> natija.txt
sed -n '23p' hikoya.txt | cut -d ' ' -f 4 | tr -d '\n' >> natija.txt
cat oxiri.b64 | base64 -d >> natija.txt
cat natija.txt
