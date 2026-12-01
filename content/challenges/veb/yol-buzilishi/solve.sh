# 200 javobli %2e%2e%2f yo‘l buzilishi so‘rovlarini topib, javob bo‘laklarini ochish
grep '%2e%2e%2f' veb_kirish.log | grep ' 200 '
grep 'req-412|req-419|req-425|req-431|req-444|req-458' javob_tanasi.log | sort | cut -d '|' -f 3 | tr -d ' \n' | xxd -r -p | rev
