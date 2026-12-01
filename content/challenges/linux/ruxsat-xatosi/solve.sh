# Hamma uchun ochiq (-rwxrwxrwx) skriptni topish va audit yozuvini ochish
grep '^-rwxrwxrwx' ruxsatlar.txt
grep 'FILE=zaxira_yukla.sh ' audit_kodlar.txt | cut -d '=' -f 5- | base64 -d
