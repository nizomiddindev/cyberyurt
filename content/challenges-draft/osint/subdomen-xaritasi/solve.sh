# WHOIS va sertifikat jurnalini bog‘lab, subdomen Atbash tokenini ochish
grep '^Tech-ID:' whois.txt
grep 'ADM-409' cert_log.txt
grep '^staging-409\.darslik\.example' subdomenlar.txt | cut -d '|' -f 3 | tr A-Za-z ZYXWVUTSRQPONMLKJIHGFEDCBAzyxwvutsrqponmlkjihgfedcba
