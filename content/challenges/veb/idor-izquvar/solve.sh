# ACTOR != TARGET bo‘lgan 200 javobli IDOR yozuvini topib, export_blob ni ochish
grep 'ACTOR=1042' api_audit.log | grep 'STATUS=200' | grep -v 'TARGET=1042'
grep '"r-073"' javoblar.json | cut -d '"' -f 14 | base64 -d | tr J-ZA-Ij-za-i A-Za-z
