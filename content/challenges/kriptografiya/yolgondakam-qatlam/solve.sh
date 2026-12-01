# 1) Base32 yorlig‘ini 5-bit -> 4-bit hex -> ASCII ga ochish
cat kalit.b32 | sed -E 's/(.)/\1\n/g' | sed -e 's/^B$/00001/' -e 's/^E$/00100/' -e 's/^F$/00101/' -e 's/^P$/01111/' -e 's/^X$/10111/' -e 's/^2$/11010/' -e 's/^5$/11101/' | tr -d '\n' | sed -E 's/([01]{4})/\1\n/g' | sed -e 's/^0000$/0/' -e 's/^0001$/1/' -e 's/^0010$/2/' -e 's/^0011$/3/' -e 's/^0100$/4/' -e 's/^0101$/5/' -e 's/^0110$/6/' -e 's/^0111$/7/' -e 's/^1000$/8/' -e 's/^1001$/9/' -e 's/^1010$/a/' -e 's/^1011$/b/' -e 's/^1100$/c/' -e 's/^1101$/d/' -e 's/^1110$/e/' -e 's/^1111$/f/' | tr -d '\n' | xxd -r -p
# 2) Topilgan 'yurt7' yorliqli paketning 4 qatlamini teskari tartibda ochish
grep '^TAG=yurt7;' paketlar.log | cut -d = -f 3 | base64 -d | xxd -r -p | rev | tr A-Za-z N-ZA-Mn-za-m
