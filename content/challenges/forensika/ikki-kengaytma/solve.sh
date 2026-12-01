# Fayl turini tekshirish va JPEG EOI dan keyingi yashirin Base64 satrini ochish
file bayram.pdf.jpg
strings bayram.pdf.jpg | grep '^APPEND_B64=' | cut -d = -f 2 | base64 -d
