# Buzilgan PNG sarlavhasini xxd va sed bilan tiklash
xxd rasm.png | sed '1s/0000 0000/8950 4e47/' | xxd -r > tuzatilgan.png
file tuzatilgan.png
strings tuzatilgan.png | grep '^COMMENT=' | cut -d = -f 2 | rev
