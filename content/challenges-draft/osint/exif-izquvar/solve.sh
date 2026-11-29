# Rasm turini tekshirib, EXIF izohidan yashirin matnni ochish
file sayohat.jpg
strings sayohat.jpg | grep '^UserComment:' | cut -d ' ' -f 2 | base64 -d
