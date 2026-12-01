# 230 Login successful olgan FTP oqimini topib, FTP-DATA Base64 kalitini ochish
grep '230 Login' paketlar.txt
grep 'Stream 14' paketlar.txt | grep 'FTP-DATA' | cut -d '|' -f 5 | tr -d ' ' | base64 -d
