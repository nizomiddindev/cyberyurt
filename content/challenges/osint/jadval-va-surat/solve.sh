# Jadval vaqti, surat joylashuvi va kamera kesishmasidan 3 ta KOD bo‘lagini ochish
grep 'Robotlar poygasi' jadval.txt
grep 'TIME=14:30' surat_qaydlar.txt | grep 'sharqiy_kirish'
cat jadval.txt surat_qaydlar.txt pavilyonlar.tsv | grep 'Robotlar poygasi|CAM-407' | sed 's/.*KOD://' | tr -d '\n' | base64 -d | tr A-Za-z N-ZA-Mn-za-m
