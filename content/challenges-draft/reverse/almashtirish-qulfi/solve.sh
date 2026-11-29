# tekshir.c algoritmini teskari tartibda (+5 va katta-kichik harf) bekor qilish
cat tekshir.c
strings kalit_bin | grep '^KUTILGAN=' | cut -d = -f 2 | tr F-ZA-Ef-za-e A-Za-z | tr A-Za-z a-zA-Z
