# Barcha Base64 JSON cookielarni ochib admin uid ni topish va uning yozuvini tiklash
grep '^Cookie:' sessiya_izlari.http | cut -d '=' -f 2 | cut -d ';' -f 1 | base64 -d | grep admin
grep 'X-Session-UID: u719 ' admin_panel.http | cut -d '|' -f 3 | tr -d ' ' | rev | base64 -d
