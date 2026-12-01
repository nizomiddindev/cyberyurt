# Rasmiy domendan farqli soxta (rnaktab) havolani topib Base64 parametrini ochish
grep -v 'kundalik-maktab.example' havolalar.txt | cut -d '=' -f 2- | base64 -d
