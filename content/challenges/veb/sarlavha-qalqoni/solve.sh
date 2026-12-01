# Eski va yangi HTTP sarlavhalarini solishtirib, begona CSP domenining bo‘laklarini ochish
diff eski_javob.http yangi_javob.http
grep 'cdn-stat77.example' csp_hisobot.log | cut -d '|' -f 3 | tr -d ' ' | sort | cut -d ':' -f 2 | tr -d '\n' | tr A-Za-z N-ZA-Mn-za-m
