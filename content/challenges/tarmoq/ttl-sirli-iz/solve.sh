# Nostandart TTL ni aniqlash, takrorlarni tozalab seq bo‘yicha tartiblash va Atbash+hex ochish
cut -d '|' -f 3 icmp_capture.txt | sort | uniq -c
grep 'ttl=199' icmp_capture.txt | cut -d '|' -f 4 | sort -u | cut -d '=' -f 3 | tr -d '\n' | xxd -r -p | tr A-Za-z ZYXWVUTSRQPONMLKJIHGFEDCBAzyxwvutsrqponmlkjihgfedcba
