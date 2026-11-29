# robots.txt dan yashirin yo‘lni ko‘rib, zaxira javob sarlavhasini dekodlash
cat robots.txt
grep '^X-Backup-Token:' zaxira_javob.http | cut -d ' ' -f 2 | base64 -d
